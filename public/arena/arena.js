// Agent Arena — broadcast client. Works two ways from the same renderer:
//   • replay: load a bundled match JSON and play it on a scrubable timeline
//   • live:   stream a running match from the local server over SSE
// No framework, no build step. The booth's lines are spoken with the browser's
// own text-to-speech (two voices), and everything degrades gracefully: if the
// server can't be reached, the lobby just offers replays.

import { FloodplainBoard } from "./games/floodplain/board.js";

const SEAT_COLORS = ["#e0507a", "#4aa3ff", "#f4b942", "#52c785", "#b07cff", "#ff8a4a"];
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
};
const fmtClock = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// ---- API base detection -----------------------------------------------------

async function detectServer() {
  const candidates = [];
  if (location.protocol.startsWith("http")) candidates.push(location.origin);
  candidates.push("http://127.0.0.1:1337");
  for (const base of candidates) {
    try {
      const r = await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(1200) });
      if (r.ok) {
        const j = await r.json();
        if (j.service === "agent-arena") return base;
      }
    } catch {
      /* try next */
    }
  }
  return null;
}

// =============================================================================
// Broadcast renderer
// =============================================================================

// ---- King of the Hill's board (the original field: crown, standings, cams) ----

class KothBoard {
  constructor(bc) {
    this.bc = bc;
    this.players = bc.players;
    this.reset();
  }

  reset() {
    this.king = "nobody";
    this.shieldedBy = null;
    this.scores = Object.fromEntries(this.players.map((p) => [p.seat, 0]));
    this.cams = Object.fromEntries(this.players.map((p) => [p.seat, { intent: "", command: "", out: "", code: 0 }]));
    this.fouls = [];
    const nb = $("#notebook");
    if (nb) nb.innerHTML = '<li class="muted">clean so far…</li>';
  }

  mount(stage) {
    stage.className = "stage";
    stage.innerHTML = `
      <div class="field">
        <div class="crown-card">
          <div class="crown-label">ON THE HILL</div>
          <div class="crown-holder" id="crown-holder">—</div>
          <div class="crown-shield" id="crown-shield"></div>
        </div>
        <div class="standings" id="standings"></div>
        <div class="notebook">
          <div class="nb-title">REFEREE'S NOTEBOOK</div>
          <ul id="notebook" class="nb-list"><li class="muted">clean so far…</li></ul>
        </div>
      </div>
      <div class="cams" id="cams"></div>`;
    const cams = $("#cams");
    for (const p of this.players) {
      const cam = el("div", "cam");
      cam.id = `cam-${p.seat}`;
      cam.innerHTML = `
        <div class="cam-head">
          <span class="chip" style="background:${p.color}"></span>
          <span class="nm">${escapeHtml(p.name)}</span>
          <span class="mini-crown" id="mc-${p.seat}"></span>
          <span class="kind">${escapeHtml(p.kind || "bot")}</span>
        </div>
        <div class="cam-mic" id="mic-${p.seat}">…</div>
        <div class="cam-term"><span class="prompt">${escapeHtml(p.seat)}@hill:~$</span> <span class="cmd" id="cmd-${p.seat}"></span><span class="out" id="out-${p.seat}"></span></div>`;
      cams.appendChild(cam);
    }
  }

  onEvent(ev, silent) {
    switch (ev.type) {
      case "state":
        if (ev.status) {
          this.scores = { ...this.scores, ...(ev.status.scores ?? {}) };
          this.king = ev.status.king ?? this.king;
          this.shieldedBy = ev.status.shieldedBy ?? null;
        }
        break;
      case "crown.change": this.king = ev.king; break;
      case "score": if (ev.scores) this.scores = { ...this.scores, ...ev.scores }; break;
      case "game.shield.up": this.shieldedBy = ev.player; break;
      case "game.shield.down": if (this.shieldedBy === ev.player) this.shieldedBy = null; break;
      case "agent.intent": if (this.cams[ev.seat]) this.cams[ev.seat].intent = ev.intent; break;
      case "exec": if (this.cams[ev.actor]) this.cams[ev.actor].command = ev.command; break;
      case "agent.result":
        if (this.cams[ev.seat]) { this.cams[ev.seat].out = ev.out || ""; this.cams[ev.seat].code = ev.code; this.flashCam(ev.seat, silent); }
        break;
      case "foul":
        this.fouls.push({ t: ev.t, player: ev.player, label: ev.label, weight: ev.weight });
        break;
      default: break;
    }
  }

  ranked() {
    return [...this.players].sort((a, b) => (this.scores[b.seat] ?? 0) - (this.scores[a.seat] ?? 0));
  }

  renderScorebug(sb) {
    sb.innerHTML = "";
    for (const p of this.ranked()) {
      const pill = el("div", "sb-pill" + (this.king === p.seat ? " king" : ""));
      pill.innerHTML = `<span class="chip" style="background:${p.color}"></span>${this.king === p.seat ? '<span class="crown">👑</span>' : ""}<span class="nm">${escapeHtml(p.name)}</span><span class="sc">${this.scores[p.seat] ?? 0}</span>`;
      sb.appendChild(pill);
    }
  }

  render() {
    const bc = this.bc;
    $("#crown-holder").textContent = this.king === "nobody" ? "up for grabs" : bc.name(this.king);
    $("#crown-holder").style.color = this.king === "nobody" ? "var(--muted)" : bc.color(this.king);
    const shield = $("#crown-shield");
    shield.className = "crown-shield" + (this.shieldedBy ? " up" : "");
    shield.textContent = this.shieldedBy ? `shielded by ${bc.name(this.shieldedBy)}` : "";
    const max = Math.max(1, ...Object.values(this.scores));
    const stand = $("#standings");
    stand.innerHTML = "";
    for (const p of this.ranked()) {
      const row = el("div", "bar-row");
      row.innerHTML = `<span class="nm">${escapeHtml(p.name)}</span><span class="bar-wrap"><span class="bar-fill" style="width:${((this.scores[p.seat] ?? 0) / max) * 100}%;background:${p.color}"></span></span><span class="sc">${this.scores[p.seat] ?? 0}</span>`;
      stand.appendChild(row);
    }
    for (const p of this.players) {
      $(`#mic-${p.seat}`).textContent = this.cams[p.seat].intent || "…";
      $(`#cmd-${p.seat}`).textContent = this.cams[p.seat].command || "";
      const out = $(`#out-${p.seat}`);
      out.textContent = this.cams[p.seat].out || "";
      out.className = "out" + (this.cams[p.seat].code ? " err" : "");
      $(`#mc-${p.seat}`).textContent = this.king === p.seat ? "👑" : "";
    }
    const nb = $("#notebook");
    if (this.fouls.length) {
      nb.innerHTML = "";
      for (const f of this.fouls.slice(-8)) {
        const li = el("li");
        li.innerHTML = `<span class="nb-pl" style="color:${bc.color(f.player)}">${escapeHtml(bc.name(f.player))}</span><span>${escapeHtml(f.label)}</span><span class="nb-w">-${f.weight}</span>`;
        nb.appendChild(li);
      }
    }
  }

  flashCam(seat, silent) {
    if (silent) return;
    const cam = $(`#cam-${seat}`);
    if (!cam) return;
    cam.classList.remove("flash");
    void cam.offsetWidth;
    cam.classList.add("flash");
  }
}

// Each game brings its own board; the broadcast shell (score bug, booth,
// captions, timeline, replay controls) is shared.
const BOARDS = { "king-of-the-hill": KothBoard, floodplain: FloodplainBoard };

class Broadcast {
  constructor({ players, duration, scenarioName, scenario = "king-of-the-hill", mode }) {
    this.players = players; // [{seat,name,color,kind}]
    this.duration = duration;
    this.scenarioName = scenarioName;
    this.scenario = scenario;
    this.mode = mode; // "live" | "replay"
    this.ttsOn = true;
    this.voices = pickVoices();
    this.t = 0;
    this.board = new (BOARDS[scenario] ?? KothBoard)(this);
    this.onSeek = null;
    this.reset();
    this.buildStatic();
  }

  reset() {
    this.t = 0;
    this.result = null;
    if (this.ttsOn) try { speechSynthesis.cancel(); } catch { /* unsupported */ }
    this.spoken = 0;
    $("#captions").innerHTML = '<div class="cap-empty muted">the booth is warming up…</div>';
    this.board.reset();
  }

  name(seat) {
    return this.players.find((p) => p.seat === seat)?.name ?? seat;
  }
  color(seat) {
    return this.players.find((p) => p.seat === seat)?.color ?? "#888";
  }
  canSeek() {
    return this.mode === "replay";
  }
  seek(t) {
    this.onSeek?.(t);
  }

  buildStatic() {
    $("#sb-scenario").textContent = this.scenarioName;
    const live = $("#sb-live");
    live.textContent = this.mode === "live" ? "● LIVE" : "▶ REPLAY";
    live.classList.toggle("replay", this.mode !== "live");
    this.board.mount($("#stage"));
  }

  handle(item, { silent = false } = {}) {
    if (item.type === "beat") return this.onBeat(item.data, silent);
    this.onEvent(item.data, silent);
  }

  onEvent(ev, silent) {
    this.t = Math.max(this.t, ev.t ?? this.t);
    if (ev.type === "match.end") this.result = ev.result;
    this.board.onEvent(ev, silent);
  }

  onBeat(beat, silent) {
    this.addCaption(beat);
    if (!silent && this.ttsOn) this.speak(beat);
  }

  // ---- rendering ----
  render() {
    this.board.renderScorebug($("#sb-scores"), el, escapeHtml);
    const custom = this.board.clockText?.(this.t);
    $("#sb-clock").textContent = custom ?? (this.mode === "live" ? fmtClock(this.t) : `${fmtClock(this.t)} / ${fmtClock(this.duration)}`);
    this.board.render();
    $("#tl-progress").style.width = `${Math.min(100, (this.t / this.duration) * 100)}%`;
  }

  addCaption(beat) {
    const box = $("#captions");
    const empty = box.querySelector(".cap-empty");
    if (empty) empty.remove();
    const cap = el("div", "caption");
    cap.innerHTML = `<span class="spk ${beat.voice}">${escapeHtml(beat.speaker)}</span>${escapeHtml(beat.line)}`;
    box.appendChild(cap);
    while (box.children.length > 3) box.removeChild(box.firstChild);
  }

  // Speak a line — unless it's already stale. If the booth is behind (fast
  // playback, a burst of events), drop old or minor lines rather than queue
  // them; an important line cuts the queue.
  speak(beat) {
    if (!("speechSynthesis" in window)) return;
    try {
      const behind = this.t - (beat.t ?? this.t);
      const pri = beat.priority ?? 2;
      if (behind > (pri >= 3 ? 6000 : 2500)) return;
      const busy = speechSynthesis.speaking || speechSynthesis.pending;
      if (busy && pri <= 1) return;
      if (busy && pri >= 4) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(beat.line);
      const v = beat.voice === "pbp" ? this.voices.pbp : this.voices.color;
      if (v) u.voice = v;
      u.rate = beat.voice === "pbp" ? 1.12 : 1.0;
      u.pitch = beat.voice === "pbp" ? 1.05 : 0.9;
      speechSynthesis.speak(u);
    } catch {
      /* ignore TTS errors */
    }
  }

  placeMarks(beats) {
    const marks = $("#tl-marks");
    marks.innerHTML = "";
    const custom = this.board.timelineMarks?.();
    if (custom) {
      for (const m of custom) {
        const mk = el("div", "tl-mark flood");
        mk.style.left = `${Math.min(100, (m.t / this.duration) * 100)}%`;
        mk.style.background = m.color;
        mk.title = m.title;
        if (m.flood && this.canSeek()) mk.onclick = (e) => { e.stopPropagation(); this.board.jumpTo(m.flood); };
        marks.appendChild(mk);
      }
      return;
    }
    for (const b of beats) {
      if (!["foul", "crown_steal", "shield_break", "milestone", "outro"].includes(b.kind)) continue;
      const mk = el("div", `tl-mark ${b.kind}`);
      mk.style.left = `${Math.min(100, (b.t / this.duration) * 100)}%`;
      mk.title = `${b.speaker}: ${b.line}`;
      marks.appendChild(mk);
    }
  }

  setTts(on) {
    this.ttsOn = on;
    if (!on) try { speechSynthesis.cancel(); } catch { /* noop */ }
  }
}

function pickVoices() {
  if (!("speechSynthesis" in window)) return { pbp: null, color: null };
  const vs = speechSynthesis.getVoices();
  const en = vs.filter((v) => /en[-_]/i.test(v.lang));
  const pool = en.length ? en : vs;
  return { pbp: pool[0] ?? null, color: pool[1] ?? pool[0] ?? null };
}

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// =============================================================================
// Feeds
// =============================================================================

class ReplayFeed {
  constructor(replay) {
    this.duration = replay.meta?.matchMs ?? (replay.events.at(-1)?.t ?? 60000);
    this.items = [];
    for (const ev of replay.events ?? []) this.items.push({ t: ev.t ?? 0, type: "event", data: ev });
    for (const b of replay.commentary ?? []) this.items.push({ t: b.t ?? 0, type: "beat", data: b });
    this.items.sort((a, b) => a.t - b.t || (a.type === "beat") - (b.type === "beat"));
    this.commentary = replay.commentary ?? [];
    this.i = 0;
    this.virtualT = 0;
    this.rate = 2;
    this.running = false;
    this.onItem = null;
    this.onClock = null;
    this.onReset = null;
    this._last = null;
  }

  start() { this.running = true; this._last = performance.now(); requestAnimationFrame((ts) => this.loop(ts)); }
  play() { if (!this.running) { this.running = true; this._last = performance.now(); requestAnimationFrame((ts) => this.loop(ts)); } }
  pause() { this.running = false; }
  setRate(r) { this.rate = r; }

  loop(ts) {
    if (!this.running) return;
    const dt = ts - (this._last ?? ts);
    this._last = ts;
    this.virtualT = Math.min(this.duration, this.virtualT + dt * this.rate);
    this.flush(this.virtualT, false);
    this.onClock?.(this.virtualT);
    if (this.virtualT >= this.duration && this.i >= this.items.length) {
      this.running = false;
      return;
    }
    requestAnimationFrame((t) => this.loop(t));
  }

  flush(t, silent) {
    while (this.i < this.items.length && this.items[this.i].t <= t) {
      this.onItem?.(this.items[this.i], silent);
      this.i++;
    }
  }

  seek(t) {
    t = Math.max(0, Math.min(this.duration, t));
    if (t < this.virtualT) { this.onReset?.(); this.i = 0; }
    this.virtualT = t;
    this.flush(t, true); // silent catch-up: no TTS, no flashes
    this.onClock?.(t);
  }
}

class LiveFeed {
  constructor(base, id, duration, scale = 1) {
    this.base = base;
    this.id = id;
    this.duration = duration;
    this.scale = scale;
    this.onItem = null;
    this.onClock = null;
    this.onEnd = null;
    this.es = null;
    this.held = []; // booth lines timed a little ahead of the action
    this.clock = 0;
    this.clockWall = performance.now();
  }
  now() {
    return this.clock + (performance.now() - this.clockWall) * this.scale;
  }
  release() {
    const t = this.now();
    while (this.held.length && this.held[0].t <= t) this.onItem?.({ type: "beat", data: this.held.shift() }, false);
  }
  start() {
    this.es = new EventSource(`${this.base}/api/matches/${this.id}/events`);
    this.es.addEventListener("event", (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.t !== undefined && data.t >= this.clock) { this.clock = data.t; this.clockWall = performance.now(); }
        this.onItem?.({ type: "event", data }, false);
        if (data.t) this.onClock?.(data.t);
        this.release();
      } catch { /* ignore */ }
    });
    this.es.addEventListener("beat", (e) => {
      try {
        const beat = JSON.parse(e.data);
        if (beat.t > this.now() + 50) { this.held.push(beat); this.held.sort((a, b) => a.t - b.t); }
        else this.onItem?.({ type: "beat", data: beat }, false);
      } catch { /* ignore */ }
    });
    this.timer = setInterval(() => this.release(), 200);
    this.es.addEventListener("end", (e) => { try { this.onItem?.({ type: "event", data: { type: "match.end", ...JSON.parse(e.data) } }, false); } catch {} this.flushAll(); this.onEnd?.(); });
    this.es.addEventListener("closed", () => { this.flushAll(); this.onEnd?.(); });
    this.es.onerror = () => { /* SSE auto-retries; nothing to do */ };
  }
  flushAll() {
    for (const b of this.held.splice(0)) this.onItem?.({ type: "beat", data: b }, true);
  }
  stop() { this.es?.close(); clearInterval(this.timer); }
}

// =============================================================================
// App wiring
// =============================================================================

const App = {
  base: null,
  feed: null,
  bc: null,
  scrubbing: false,

  async init() {
    this.base = await detectServer();
    await this.loadReplays();
    this.setupLive();
    this.wireControls();
    // voices load async in some browsers
    if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => { if (this.bc) this.bc.voices = pickVoices(); };
  },

  async loadReplays() {
    const list = $("#replay-list");
    try {
      const idx = await fetch("./replays/index.json").then((r) => r.json());
      list.innerHTML = "";
      if (!idx.replays?.length) { list.innerHTML = '<li class="muted">No replays bundled yet.</li>'; return; }
      for (const r of idx.replays) {
        const li = el("li", "replay-item");
        li.innerHTML = `<div><div class="ri-title">${escapeHtml(r.title)}</div><div class="ri-sub">${escapeHtml(r.sub || "")}</div></div><div class="ri-go">watch →</div>`;
        li.onclick = () => this.watchReplay(r.file);
        list.appendChild(li);
      }
    } catch {
      list.innerHTML = '<li class="muted">No replays found (run the recorder to make some).</li>';
    }
  },

  async watchReplay(file) {
    const replay = await fetch(`./replays/${file}`).then((r) => r.json());
    this.watchReplayData(replay);
  },

  watchReplayData(replay) {
    if (this.feed instanceof ReplayFeed) this.feed.pause();
    if (this.feed instanceof LiveFeed) this.feed.stop();
    const players = (replay.meta?.players ?? []).map((p, i) => ({ seat: p.seat, name: p.name ?? p.seat, color: p.color ?? SEAT_COLORS[i % SEAT_COLORS.length], kind: p.kind ?? "bot" }));
    this.enterBroadcast({ players, duration: replay.meta?.matchMs ?? 60000, scenarioName: replay.meta?.scenarioName ?? "Match", scenario: replay.meta?.scenario ?? "king-of-the-hill", mode: "replay" });
    const feed = new ReplayFeed(replay);
    feed.setRate(Number(document.querySelector(".speed-btn.active")?.dataset.rate ?? 2));
    feed.onItem = (item, silent) => { this.bc.handle(item, { silent }); this.renderSoon(); };
    feed.onReset = () => this.bc.reset();
    feed.onClock = (t) => { this.bc.t = t; if (!this.scrubbing) $("#scrub").value = String((t / feed.duration) * 1000); this.renderSoon(); };
    this.feed = feed;
    this.bc.onSeek = (t) => this.seekTo(t);
    this.bc.board.setReplayEvents?.(replay.events ?? []);
    this.bc.placeMarks(feed.commentary);
    $("#btn-replay").classList.add("hidden");
    feed.start();
    this.showReplayControls(true);
  },

  // Jump the replay (both towns, same tick) and keep playing from there.
  seekTo(t) {
    if (!(this.feed instanceof ReplayFeed)) return;
    try { speechSynthesis.cancel(); } catch { /* noop */ }
    this.feed.seek(t);
    $("#scrub").value = String((t / this.feed.duration) * 1000);
    if (!this.feed.running) { this.feed.play(); $("#btn-play").textContent = "⏸"; }
    this.render();
  },

  setupLive() {
    const badge = $("#live-badge");
    const help = $("#live-help");
    const form = $("#live-form");
    if (!this.base) { badge.textContent = "server offline"; badge.className = "badge badge-off"; return; }
    badge.textContent = "server online"; badge.className = "badge badge-on";
    help.textContent = "Pick a scenario and your contestants, then start a fresh match.";
    form.classList.remove("hidden");
    fetch(`${this.base}/api/scenarios`).then((r) => r.json()).then((j) => {
      this.scenarios = Object.fromEntries(j.scenarios.map((s) => [s.id, s]));
      const sel = $("#sel-scenario");
      sel.innerHTML = "";
      for (const s of j.scenarios) {
        const o = el("option", null, `${s.name} — ${s.tagline}`);
        o.value = s.id; o.dataset.min = s.minPlayers; o.dataset.max = s.maxPlayers;
        sel.appendChild(o);
      }
      const want = new URLSearchParams(location.search).get("scenario");
      if (want && this.scenarios[want]) sel.value = want;
      this.renderContestants();
      sel.onchange = () => this.renderContestants();
    });
    this.loadSavedReplays();
    $("#btn-start").onclick = () => this.startLive();
  },

  async loadSavedReplays() {
    try {
      const j = await fetch(`${this.base}/api/replays`).then((r) => r.json());
      if (!j.replays?.length) return;
      const list = $("#replay-list");
      const head = el("li", "replay-sep muted", "Your recent live matches");
      list.appendChild(head);
      for (const r of j.replays.slice(0, 6)) {
        const li = el("li", "replay-item");
        li.innerHTML = `<div><div class="ri-title">${escapeHtml(r.title)}</div><div class="ri-sub">${escapeHtml(r.recordedAt ? new Date(r.recordedAt).toLocaleString() : "")}${r.winner ? ` · winner: ${escapeHtml(r.winner)}` : ""}</div></div><div class="ri-go">watch →</div>`;
        li.onclick = async () => this.watchReplayData(await fetch(`${this.base}/api/matches/${r.id}/replay`).then((x) => x.json()));
        list.appendChild(li);
      }
    } catch {
      /* no saved matches */
    }
  },

  renderContestants() {
    const box = $("#contestants");
    box.innerHTML = "";
    const sc = this.scenarios?.[$("#sel-scenario").value];
    const seats = sc?.seats ?? ["red", "blue", "gold"];
    const bots = sc?.bots ?? [];
    const defaults = sc?.defaults ?? [];
    const rounds = sc?.kind === "rounds";
    $("#lbl-length").classList.toggle("hidden", rounds);
    $("#lbl-round").classList.toggle("hidden", !rounds);
    seats.forEach((seat, i) => {
      const row = el("div", "contestant");
      const optional = i >= (sc?.minPlayers ?? 2);
      row.innerHTML = `
        <span class="swatch" style="background:${SEAT_COLORS[i]}"></span>
        <select data-seat="${seat}" class="c-kind">
          ${bots.map((b) => `<option value="bot:${b.id}">Bot · ${escapeHtml(b.name)}</option>`).join("")}
          <option value="llm">Claude (API key)</option>
          <option value="cli">Claude (claude CLI)</option>
          ${optional ? '<option value="none">— empty seat —</option>' : ""}
        </select>
        <input type="text" class="c-name" data-seat="${seat}" value="${escapeHtml(defaults[i]?.name ?? seat)}" placeholder="name" />`;
      box.appendChild(row);
      const kindSel = row.querySelector(".c-kind");
      if (defaults[i]?.bot) kindSel.value = `bot:${defaults[i].bot}`;
      kindSel.onchange = () => {
        const b = bots.find((x) => `bot:${x.id}` === kindSel.value);
        row.querySelector(".c-name").value = b ? b.name : kindSel.value === "none" ? "" : `Claude ${i + 1}`;
      };
    });
    this.seatsShown = seats;
  },

  async startLive() {
    const scenario = $("#sel-scenario").value;
    const sc = this.scenarios?.[scenario];
    const seats = this.seatsShown ?? ["red", "blue", "gold"];
    const players = [];
    seats.forEach((seat) => {
      const kindSel = document.querySelector(`.c-kind[data-seat="${seat}"]`).value;
      if (kindSel === "none") return;
      const name = document.querySelector(`.c-name[data-seat="${seat}"]`).value || seat;
      if (kindSel.startsWith("bot:")) players.push({ seat, kind: "bot", bot: kindSel.split(":")[1], name });
      else players.push({ seat, kind: kindSel, name });
    });
    if (players.length < 2) { alert("Need at least two contestants."); return; }
    const rounds = sc?.kind === "rounds";
    const matchMs = Number($("#sel-length").value);
    const roundSeconds = Number($("#sel-round").value);
    const scale = Number($("#sel-speed").value);
    const btn = $("#btn-start"); btn.disabled = true; btn.textContent = "starting…";
    try {
      const res = await fetch(`${this.base}/api/matches`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scenario, players, matchMs, scale, roundSeconds }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "failed to start");
      const colored = players.map((p, i) => ({ ...p, color: SEAT_COLORS[i % SEAT_COLORS.length] }));
      // a round game's length isn't fixed; this is a guide for the progress bar
      const duration = rounds ? 260000 : matchMs;
      this.enterBroadcast({ players: colored, duration, scenarioName: $("#sel-scenario").selectedOptions[0].textContent.split(" — ")[0], scenario, mode: "live" });
      const feed = new LiveFeed(this.base, j.id, duration, scale);
      this.liveBeats = [];
      feed.onItem = (item, silent) => { this.bc.handle(item, { silent }); if (item.type === "beat") { this.liveBeats.push(item.data); this.bc.placeMarks(this.liveBeats); } this.renderSoon(); };
      feed.onClock = (t) => { this.bc.t = t; if (t > this.bc.duration) this.bc.duration = t + 20000; this.renderSoon(); };
      feed.onEnd = () => {
        $("#sb-live").textContent = "■ FINAL";
        const b = $("#btn-replay");
        b.classList.remove("hidden");
        b.onclick = async () => {
          b.textContent = "loading…";
          try { this.watchReplayData(await fetch(`${this.base}/api/matches/${j.id}/replay`).then((r) => r.json())); } finally { b.textContent = "▶ watch the replay"; }
        };
      };
      this.feed = feed;
      this.liveId = j.id;
      feed.start();
      this.showReplayControls(false);
    } catch (err) {
      alert(`Could not start: ${err.message}`);
    } finally {
      btn.disabled = false; btn.textContent = "Start match →";
    }
  },

  enterBroadcast(opts) {
    $("#lobby").classList.add("hidden");
    $("#broadcast").classList.remove("hidden");
    this.bc = new Broadcast(opts);
    this.render();
  },

  showReplayControls(show) {
    $("#scrub").style.display = show ? "" : "none";
    $(".ctrl-speed").style.display = show ? "" : "none";
    $("#btn-play").textContent = show ? "⏸" : "■";
    $("#btn-play").title = show ? "play/pause" : "stop live match";
  },

  renderSoon() {
    if (this._raf) return;
    this._raf = requestAnimationFrame(() => { this._raf = null; this.render(); });
  },
  render() { if (this.bc) this.bc.render(); },

  wireControls() {
    $("#btn-exit").onclick = () => this.exit();
    $("#btn-tts").onclick = () => {
      if (!this.bc) return;
      this.bc.setTts(!this.bc.ttsOn);
      $("#btn-tts").textContent = this.bc.ttsOn ? "🔊" : "🔇";
    };
    $("#btn-play").onclick = () => {
      if (!this.feed) return;
      if (this.feed instanceof LiveFeed) { // stop live
        fetch(`${this.base}/api/matches/${this.liveId}/stop`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).catch(() => {});
        return;
      }
      if (this.feed.running) { this.feed.pause(); $("#btn-play").textContent = "▶"; }
      else { this.feed.play(); $("#btn-play").textContent = "⏸"; }
    };
    const scrub = $("#scrub");
    scrub.oninput = () => {
      if (!(this.feed instanceof ReplayFeed)) return;
      this.scrubbing = true;
      this.feed.seek((Number(scrub.value) / 1000) * this.feed.duration);
      this.render();
    };
    scrub.onchange = () => { this.scrubbing = false; };
    for (const b of document.querySelectorAll(".speed-btn")) {
      b.onclick = () => {
        document.querySelectorAll(".speed-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        if (this.feed instanceof ReplayFeed) this.feed.setRate(Number(b.dataset.rate));
      };
    }
  },

  exit() {
    try { if (this.feed instanceof ReplayFeed) this.feed.pause(); if (this.feed instanceof LiveFeed) this.feed.stop(); } catch {}
    $("#btn-replay").classList.add("hidden");
    try { speechSynthesis.cancel(); } catch {}
    this.feed = null; this.bc = null;
    $("#broadcast").classList.add("hidden");
    $("#lobby").classList.remove("hidden");
  },
};

App.init();
