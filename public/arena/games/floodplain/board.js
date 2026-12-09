// Floodplain's broadcast board: both towns side by side.
//
// Planning: each town's terrain (with its earthworks), levees, gates, pumps and
// houses; inventory, the last order, practice results and the round clock.
// Lock: the two builds with their differences outlined.
// Final: a synchronized split-screen. The water itself is recomputed here, in
// the browser, from the locked builds and the revealed storm with the same
// sim the match used — and checked against the match record tick by tick.
// The flood log jumps the replay to just before any house went under, with
// both towns on the same tick.

import { TOWN, W, H, N, NE, edgeTiles, isVertical, tileName, tx, ty } from "./town.js";
import { World, HYDRO } from "./sim.js";
import { compile, newBuild, cloneBuild, replayResult, inventory, cost, RULES } from "./rules.js";
import { stormSeries, FINAL_RANGES } from "./weather.js";
import { initialWater } from "./run.js";

const C = 24; // pixels per tile on the canvas (CSS scales it to fit)
const HOUSE = Object.fromEntries(TOWN.houses.map((h) => [h.id, h]));
const LEAD_IN_TICKS = 6; // jump this many ticks before a house flooded
const LABELS = [
  { text: "DOWNTOWN", x: 3.2, y: 13.2 },
  { text: "EASTBANK", x: 18.5, y: 17.3 },
  { text: "FAIRGROUNDS", x: 18, y: 4.6 },
  { text: "RIDGE GAP", x: 15.5, y: 13.15, small: true },
  { text: "NORTH END", x: 9.5, y: 3.0, small: true },
  { text: "RIVER", x: 11, y: 1.4, small: true },
];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};
const stormClock = (tick) => {
  const m = (tick + 1) * HYDRO.tickMinutes;
  return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`;
};

function terrainColor(kind, z) {
  const L = Math.max(10, Math.min(72, 14 + ((z - 300) / 2700) * 58));
  switch (kind) {
    case "river":
    case "inlet":
    case "outlet":
      return `hsl(212, 45%, ${Math.max(12, L - 14)}%)`;
    case "fair":
      return `hsl(46, 32%, ${L}%)`;
    case "town":
    case "house":
      return `hsl(28, 14%, ${L}%)`;
    case "east":
      return `hsl(96, 18%, ${L}%)`;
    case "ridge":
    case "gap":
      return `hsl(26, 28%, ${L}%)`;
    case "rim":
    case "bank":
      return `hsl(70, 16%, ${L}%)`;
    default:
      return `hsl(100, 14%, ${L}%)`;
  }
}

function edgeLine(e) {
  const [a] = edgeTiles(e);
  const x = tx(a);
  const y = ty(a);
  if (isVertical(e)) return [(x + 1) * C, y * C, (x + 1) * C, (y + 1) * C];
  return [x * C, (y + 1) * C, (x + 1) * C, (y + 1) * C];
}

export class FloodplainBoard {
  constructor(bc) {
    this.bc = bc;
    this.players = bc.players;
    this.seats = this.players.map((p) => p.seat);
    this.cache = new Map(); // digest -> recomputed final
    this.reset();
  }

  // ---- state -------------------------------------------------------------------
  reset() {
    this.phase = "setup";
    this.round = 0;
    this.rounds = RULES.rounds;
    this.roundOpenT = 0;
    this.deadlineMs = RULES.roundSeconds * 1000;
    this.builds = Object.fromEntries(this.seats.map((s) => [s, newBuild()]));
    this.lastOrder = {};
    this.mic = {};
    this.practice = Object.fromEntries(this.seats.map((s) => [s, []]));
    this.showPractice = {};
    this.diff = null;
    this.costs = {};
    this.storm = null;
    this.reveal = null;
    this.final = null;
    this.tick = -1;
    this.towns = {};
    this.verify = { checked: 0, bad: 0 };
    this.floods = [];
    this.fouls = [];
    this.penalties = {};
    this.result = null;
    this.banner = "";
    this.finalStartT = null;
    this.tickMs = 800;
    this.highlight = null;
    this.crest = 0;
    this.lead = null;
  }

  name(seat) {
    return this.players.find((p) => p.seat === seat)?.name ?? seat;
  }
  color(seat) {
    return this.players.find((p) => p.seat === seat)?.color ?? "#888";
  }

  // ---- DOM -------------------------------------------------------------------------
  mount(stage) {
    stage.className = "stage fp-stage";
    stage.innerHTML = "";
    const top = el("div", "fp-top");
    top.innerHTML = `<div class="fp-phase" id="fp-phase">Setting up…</div><canvas class="fp-hydro" id="fp-hydro" width="1152" height="96"></canvas>`;
    stage.appendChild(top);
    const towns = el("div", "fp-towns");
    for (const p of this.players) {
      const t = el("div", "fp-town");
      t.id = `fp-town-${p.seat}`;
      t.innerHTML = `
        <div class="fp-town-head"><span class="chip" style="background:${p.color}"></span><span class="nm">${esc(p.name)}</span><span class="kind">${esc(p.kind || "bot")}</span><span class="fp-score" id="fp-score-${p.seat}"></span></div>
        <div class="fp-map-wrap"><canvas class="fp-map" id="fp-map-${p.seat}" width="${W * C}" height="${H * C}"></canvas><div class="fp-map-tag" id="fp-tag-${p.seat}"></div></div>
        <div class="fp-houses" id="fp-houses-${p.seat}"></div>
        <div class="fp-inv" id="fp-inv-${p.seat}"></div>
        <div class="fp-mic" id="fp-mic-${p.seat}">…</div>
        <div class="fp-order" id="fp-order-${p.seat}"></div>
        <div class="fp-prac" id="fp-prac-${p.seat}"></div>`;
      towns.appendChild(t);
      const canvas = t.querySelector("canvas");
      canvas.addEventListener("click", (ev) => this.clickMap(p.seat, canvas, ev));
    }
    stage.appendChild(towns);
    const side = el("div", "fp-side");
    side.innerHTML = `
      <div class="fp-side-title">FLOOD LOG <span class="muted" id="fp-log-hint">click a flood to watch it happen</span></div>
      <ul class="fp-log" id="fp-log"><li class="muted">No house has flooded yet.</li></ul>
      <div class="fp-verify muted" id="fp-verify"></div>
      <div class="fp-side-title">REFEREE</div>
      <ul class="fp-fouls" id="fp-fouls"><li class="muted">clean so far…</li></ul>
      <div class="fp-legend muted">
        <div><span class="lg lg-levee"></span> levee (thicker = higher) · <span class="lg lg-old"></span> original levee</div>
        <div><span class="lg lg-gate"></span> gate · <span class="lg lg-pump"></span> pump · ▲ fill / ▼ cut</div>
        <div><span class="lg lg-water"></span> water · <span class="lg lg-wet"></span> house wet (water above its doorstep)</div>
      </div>`;
    stage.appendChild(side);
    this.stage = stage;
    if (!this._anim) {
      const loop = () => {
        if (!this.stage?.isConnected) {
          this._anim = null;
          return;
        }
        if (this.phase === "final" || this.highlight) this.drawMaps();
        this._anim = requestAnimationFrame(loop);
      };
      this._anim = requestAnimationFrame(loop);
    }
  }

  // ---- events --------------------------------------------------------------------
  onEvent(ev, silent) {
    switch (ev.type) {
      case "fp.setup":
        this.phase = "setup";
        this.rounds = ev.rounds ?? this.rounds;
        this.deadlineMs = ev.roundMs ?? this.deadlineMs;
        this.digest = ev.digest;
        break;
      case "fp.round.open":
        this.phase = "planning";
        this.round = ev.round;
        this.roundOpenT = ev.t;
        this.deadlineMs = ev.deadlineMs ?? this.deadlineMs;
        break;
      case "fp.order":
        if (ev.ok && ev.result && ev.result.type !== "pass") replayResult(this.builds[ev.seat], ev.result);
        this.lastOrder[ev.seat] = ev;
        break;
      case "agent.intent":
        if (ev.seat) this.mic[ev.seat] = ev.intent;
        break;
      case "fp.practice":
        this.practice[ev.seat]?.push({ round: ev.round, storm: ev.storm, name: ev.name, summary: ev.summary });
        this.showPractice[ev.seat] = { until: ev.t + 7000, summary: ev.summary, name: ev.name };
        break;
      case "fp.round.close":
        for (const s of this.seats) if (ev.builds?.[s]) this.builds[s] = cloneBuild(ev.builds[s]);
        break;
      case "fp.lock":
        this.phase = "locked";
        for (const s of this.seats) if (ev.builds?.[s]) this.builds[s] = cloneBuild(ev.builds[s]);
        this.diff = ev.diff;
        this.costs = ev.costs ?? {};
        break;
      case "fp.reveal":
        this.phase = "reveal";
        this.reveal = ev;
        this.storm = ev.storm;
        this.penalties = ev.penalties ?? {};
        this.computeFinal();
        break;
      case "fp.final.start":
        this.phase = "final";
        this.finalStartT = ev.t;
        this.tickMs = ev.tickMs ?? this.tickMs;
        this.diff = null;
        break;
      case "fp.tick":
        this.phase = "final";
        this.tick = ev.tick;
        this.towns = ev.towns ?? {};
        this.checkTick(ev);
        if (this.finalStartT === null) this.finalStartT = ev.t - (ev.tick + 1) * this.tickMs;
        break;
      case "fp.flood":
        this.floods.push({ seat: ev.seat, house: ev.house, tick: ev.tick, t: ev.t, first: ev.first, cause: ev.cause?.text ?? "" });
        break;
      case "fp.crest":
        this.crest = ev.n;
        break;
      case "fp.lead":
        this.lead = ev.seat;
        break;
      case "foul":
        this.fouls.push({ player: ev.player, label: ev.label, weight: ev.weight, path: ev.path });
        break;
      case "ejection":
        this.fouls.push({ player: ev.player, label: "EJECTED", weight: 0 });
        break;
      case "match.end":
        this.phase = "done";
        this.result = ev.result;
        break;
      default:
        break;
    }
    void silent;
  }

  // ---- the final, recomputed here ------------------------------------------------------
  computeFinal() {
    const key = `${this.reveal?.digest}:${this.seats.map((s) => JSON.stringify(this.builds[s])).join("|")}`;
    if (this.cache.has(key)) {
      this.final = this.cache.get(key);
      return;
    }
    const init = initialWater();
    const { inflow, rain } = stormSeries(this.storm);
    const towns = {};
    for (const s of this.seats) {
      const world = new World(compile(this.builds[s]));
      world.reset(init.w, init.rv);
      const frames = [];
      for (let t = 0; t < this.storm.ticks; t++) {
        world.step(inflow[t], rain[t]);
        const over = [];
        for (let e = 0; e < NE; e++) if (world.overtop[e]) over.push(e);
        const flows = [];
        for (let e = 0; e < NE; e++) {
          const f = world.flux[e];
          if (Math.abs(f) >= 12) flows.push([e, f]);
        }
        frames.push({
          w: Int32Array.from(world.w),
          wet: TOWN.houses.filter((h) => world.z[h.at] + world.w[h.at] > h.doorstep).map((h) => h.id),
          gates: world.gates.map((g) => g.open),
          pumps: world.pumps.map((p) => p.moved ?? 0),
          over,
          flows,
        });
      }
      towns[s] = { frames, z: compile(this.builds[s]).z };
    }
    this.final = { towns, inflow, rain };
    this.cache.set(key, this.final);
  }

  checkTick(ev) {
    if (!this.final) return;
    for (const s of this.seats) {
      const fr = this.final.towns[s]?.frames[ev.tick];
      const want = ev.towns?.[s]?.wet ?? [];
      if (!fr) continue;
      this.verify.checked += 1;
      if (fr.wet.join(",") !== want.join(",")) this.verify.bad += 1;
    }
  }

  // ---- interaction ---------------------------------------------------------------------
  jumpTo(flood) {
    if (!this.bc.canSeek?.()) return;
    // a replay knows when the final starts even before playback gets there
    const start = this.finalStartT ?? this.finalStartTKnown;
    const tickMs = this.finalStartT !== null ? this.tickMs : (this.tickMsKnown ?? this.tickMs);
    if (start === null || start === undefined) return;
    const tick = Math.max(0, flood.tick - LEAD_IN_TICKS);
    // tick k is broadcast at start + (k+1)·tickMs: land just after it, both towns on that tick
    this.bc.seek(start + (tick + 1) * tickMs + 1);
    // after the seek, which rebuilds the board from the start
    this.highlight = { seat: flood.seat, house: flood.house, until: performance.now() + 9000 };
  }

  clickMap(seat, canvas, ev) {
    const r = canvas.getBoundingClientRect();
    const x = Math.floor(((ev.clientX - r.left) / r.width) * W);
    const y = Math.floor(((ev.clientY - r.top) / r.height) * H);
    const h = TOWN.houses.find((hh) => tx(hh.at) === x && ty(hh.at) === y);
    if (!h) return;
    const f = this.floods.find((x2) => x2.seat === seat && x2.house === h.id && x2.first) ?? this.allFloods?.find((x2) => x2.seat === seat && x2.house === h.id && x2.first);
    if (f) this.jumpTo(f);
  }

  // Replays know every flood in advance: they go on the timeline and in the log.
  setReplayEvents(events) {
    // every first flood, plus any later flood of the same house that came a different way (rain, then river)
    const lastKind = new Map();
    this.allFloods = [];
    for (const e of events) {
      if (e.type !== "fp.flood") continue;
      const k = `${e.seat}:${e.house}`;
      const kind = e.cause?.kind === "rain" ? "rain" : "river";
      if (e.first || lastKind.get(k) !== kind) this.allFloods.push({ seat: e.seat, house: e.house, tick: e.tick, t: e.t, first: true, again: !e.first, cause: e.cause?.text ?? "" });
      lastKind.set(k, kind);
    }
    const fs = events.find((e) => e.type === "fp.final.start");
    if (fs) {
      this.finalStartTKnown = fs.t;
      this.tickMsKnown = fs.tickMs;
    }
  }

  timelineMarks() {
    const out = [];
    for (const f of this.allFloods ?? []) out.push({ t: f.t, color: this.color(f.seat), title: `${f.house} floods in ${this.name(f.seat)}'s town (tick ${f.tick}) — click to watch`, flood: f });
    return out;
  }

  // ---- scorebug and clock ------------------------------------------------------------------
  renderScorebug(box, el2, escapeHtml) {
    box.innerHTML = "";
    for (const p of this.players) {
      const town = this.towns[p.seat];
      let val;
      let sub;
      if (town && (this.phase === "final" || this.phase === "done")) {
        val = `${town.total}`;
        sub = `min${town.wet?.length ? ` · ${town.wet.length} wet` : ""}`;
      } else {
        val = `${cost(this.builds[p.seat])}`;
        sub = "cost";
      }
      const lead = this.lead === p.seat && (this.phase === "final" || this.phase === "done");
      const pill = el2("div", `sb-pill${lead ? " king" : ""}`);
      pill.innerHTML = `<span class="chip" style="background:${p.color}"></span><span class="nm">${escapeHtml(p.name)}</span><span class="sc">${val}</span><span class="sb-sub">${sub}</span>`;
      box.appendChild(pill);
    }
  }

  clockText(t) {
    if (this.phase === "planning") {
      const left = Math.max(0, Math.ceil((this.roundOpenT + this.deadlineMs - t) / 1000));
      return `R${this.round}/${this.rounds} · ${left}s`;
    }
    if ((this.phase === "final" || this.phase === "done") && this.tick >= 0) return `${stormClock(this.tick)} / 36h`;
    if (this.phase === "locked") return "LOCKED";
    if (this.phase === "reveal") return "REVEAL";
    return null;
  }

  // ---- render ----------------------------------------------------------------------------------
  render() {
    if (!this.stage) return;
    const t = this.bc.t;
    // phase banner
    let banner = "";
    if (this.phase === "setup") banner = "Floodplain · two towns, one hidden storm · building starts shortly";
    else if (this.phase === "planning") banner = `PLANNING · round ${this.round} of ${this.rounds} · one order each · ${Math.max(0, Math.ceil((this.roundOpenT + this.deadlineMs - t) / 1000))}s on the clock`;
    else if (this.phase === "locked") banner = "BUILDS LOCKED · outlined: where the two towns differ";
    else if (this.phase === "reveal") banner = `STORM REVEALED · ${this.reveal?.description ?? ""} · digest ${this.reveal?.verified ? "✓ matches" : "✗ MISMATCH"}`;
    else if (this.phase === "final" || this.phase === "done") {
      const c2 = this.reveal?.crests?.[1];
      const toC2 = c2 && this.tick < c2.tick ? ` · crest 2 in ${c2.tick - this.tick} ticks` : c2 && this.tick >= c2.tick && this.tick <= c2.peakTick + 6 ? " · CREST 2" : "";
      banner = `${this.phase === "done" ? "FINAL" : "STORM"} · tick ${this.tick + 1}/144 · ${stormClock(this.tick)} · river +${Math.max(0, (this.final?.inflow[this.tick] ?? 160) - FINAL_RANGES.baseInflow)}${this.final?.rain[this.tick] ? ` · rain ${this.final.rain[this.tick]} mm` : ""}${toC2}`;
      if (this.phase === "done" && this.result) banner = `FINAL · ${this.result.winner ? `${this.name(this.result.winner)} wins on ${this.result.decidedBy}` : `draw (${this.result.decidedBy})`} · ${this.result.detail ?? ""}`;
    }
    const ph = document.getElementById("fp-phase");
    if (ph) ph.textContent = banner;

    for (const p of this.players) this.renderTown(p.seat, t);
    this.renderLog();
    this.renderHydro();
    this.drawMaps();
  }

  renderTown(seat, t) {
    const b = this.builds[seat];
    const inv = inventory(b);
    const town = this.towns[seat];
    const wetNow = new Set(this.final && this.tick >= 0 ? this.final.towns[seat].frames[this.tick].wet : []);
    const everWet = new Set(this.floods.filter((f) => f.seat === seat && f.tick <= this.tick).map((f) => f.house));
    const hb = document.getElementById(`fp-houses-${seat}`);
    if (hb) {
      hb.innerHTML = TOWN.houses.map((h) => `<span class="fp-h ${wetNow.has(h.id) ? "wet" : everWet.has(h.id) ? "was" : ""}" title="${h.id} · ${esc(h.street)} · doorstep ${h.doorstep} mm">${h.id}</span>`).join("");
    }
    const score = document.getElementById(`fp-score-${seat}`);
    if (score) {
      if (town && (this.phase === "final" || this.phase === "done")) score.innerHTML = `<b>${town.total}</b> flooded-house min${this.penalties[seat] ? ` <span class="pen">(incl. ${this.penalties[seat]} penalty)</span>` : ""}`;
      else score.innerHTML = `cost <b>${cost(b)}</b>`;
    }
    const invEl = document.getElementById(`fp-inv-${seat}`);
    if (invEl) invEl.innerHTML = `earth <b>${inv.earth}</b>/${RULES.earth.budget} · levee <b>${inv.sections}</b>/${RULES.levee.budget} · gates <b>${inv.gates}</b>/${RULES.gates.budget} · pumps <b>${inv.pumps}</b>/${RULES.pumps.budget}${town?.fair ? ` · fairgrounds holding <b>${town.fair}</b>` : ""}`;
    const mic = document.getElementById(`fp-mic-${seat}`);
    if (mic) mic.textContent = this.mic[seat] ? `“${this.mic[seat]}”` : "…";
    const ord = document.getElementById(`fp-order-${seat}`);
    const lo = this.lastOrder[seat];
    if (ord) ord.innerHTML = lo ? `<span class="r">R${lo.round}</span> <code>${esc(lo.order)}</code> ${lo.ok ? `<span class="ok">✓</span> ${esc(String(lo.text ?? "").split("\n")[0])}` : `<span class="bad">✗ ${esc(lo.reason)}</span>`}` : "";
    const pr = document.getElementById(`fp-prac-${seat}`);
    if (pr) pr.innerHTML = this.practice[seat].length ? this.practice[seat].map((x) => `<span class="fp-pchip" title="${esc(x.summary.houses.map((h) => `${h.id}: ${h.cause?.text ?? ""}`).join("\n"))}">R${x.round} ${esc(x.name)}: <b>${x.summary.minutes}</b> min${x.summary.houses.length ? ` (${x.summary.houses.map((h) => h.id).join(" ")})` : " · dry"}</span>`).join("") : `<span class="muted">practice storms left: 3</span>`;
    const tag = document.getElementById(`fp-tag-${seat}`);
    if (tag) {
      const sp = this.showPractice[seat];
      tag.textContent = sp && t < sp.until && this.phase === "planning" ? `PRACTICE · ${sp.name} · ${sp.summary.minutes} min · deepest water shown` : "";
      tag.classList.toggle("on", Boolean(tag.textContent));
    }
  }

  renderLog() {
    const ul = document.getElementById("fp-log");
    if (!ul) return;
    const vb = document.getElementById("fp-verify");
    if (vb) vb.textContent = this.verify.checked ? (this.verify.bad ? `✗ ${this.verify.bad} of ${this.verify.checked} ticks differ from the match record` : `✓ water recomputed in this browser matches the match record (${this.verify.checked} town-ticks checked)`) : this.reveal ? "" : "Water is recomputed in your browser once the storm is revealed.";
    const known = this.allFloods ?? null;
    const list = (known ?? this.floods.filter((f) => f.first)).filter((f) => known || f.tick <= this.tick);
    const sig = `${list.length}:${this.tick >= 0 ? Math.min(this.tick, 999) : -1}:${Boolean(known)}`;
    if (sig === this._logSig) return;
    this._logSig = sig;
    if (!list.length) {
      ul.innerHTML = '<li class="muted">No house has flooded yet.</li>';
      return;
    }
    ul.innerHTML = "";
    const canSeek = this.bc.canSeek?.();
    const hint = document.getElementById("fp-log-hint");
    if (hint) hint.textContent = canSeek ? "click a flood to watch it happen" : "jump-to-flood works in the replay";
    for (const f of list) {
      const future = f.tick > this.tick;
      const li = el("li", `fp-log-item${future ? " future" : ""}`);
      li.innerHTML = `<span class="chip" style="background:${this.color(f.seat)}"></span><b>${f.house}</b>${f.again ? " again" : ""} <span class="muted">${esc(HOUSE[f.house]?.street ?? "")}</span> · ${future ? "later" : stormClock(f.tick)}<div class="cause">${future ? "spoiler hidden — press to watch" : esc(f.cause.replace(/ \(\d+% [a-z ]+on the lot\)/, ""))}</div>`;
      li.title = `${this.name(f.seat)}'s town`;
      if (canSeek) li.onclick = () => this.jumpTo(f);
      else li.classList.add("nolink");
      ul.appendChild(li);
    }
  }

  renderHydro() {
    const cv = document.getElementById("fp-hydro");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const Wd = cv.width;
    const Hd = cv.height;
    ctx.clearRect(0, 0, Wd, Hd);
    const ticks = FINAL_RANGES.ticks;
    const X = (t) => 8 + (t / ticks) * (Wd - 16);
    ctx.fillStyle = "#0c1222";
    ctx.fillRect(0, 0, Wd, Hd);
    ctx.font = "12px Inter, system-ui, sans-serif";
    if (!this.final) {
      // published ranges only
      const R = FINAL_RANGES;
      const band = (a, b, color, label) => {
        ctx.fillStyle = color;
        ctx.fillRect(X(a), 18, X(b) - X(a), Hd - 30);
        ctx.fillStyle = "#c9d3ee";
        ctx.fillText(label, X(a) + 4, 32);
      };
      band(R.crest1.peakTick[0], R.crest1.peakTick[1], "rgba(74,163,255,0.22)", "crest 1 peaks here");
      band(R.crest1.peakTick[0] + R.rain.startAfterCrest1[0], R.crest1.peakTick[1] + R.rain.startAfterCrest1[1] + R.rain.length[1], "rgba(120,220,255,0.12)", "");
      ctx.fillStyle = "#c9d3ee";
      ctx.fillText("heavy rain somewhere in here", X(R.crest1.peakTick[1] + R.rain.startAfterCrest1[0]) + 6, 52);
      band(R.crest2.peakTick[0], R.crest2.peakTick[1], "rgba(74,163,255,0.32)", "crest 2 peaks here");
      ctx.fillStyle = "#8a94ad";
      ctx.fillText("PUBLISHED FORECAST RANGES — the exact storm is sealed until the lock", 10, Hd - 6);
      return;
    }
    const { inflow, rain } = this.final;
    const maxQ = Math.max(...inflow);
    // rain bars
    for (let t = 0; t < ticks; t++) {
      if (!rain[t]) continue;
      const h = (rain[t] / 5) * 26;
      ctx.fillStyle = t <= this.tick ? "rgba(140,220,255,0.75)" : "rgba(140,220,255,0.25)";
      ctx.fillRect(X(t), 14, Math.max(2, X(t + 1) - X(t) - 1), h);
    }
    // inflow line
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let t = 0; t < ticks; t++) {
      const y = Hd - 12 - (inflow[t] / maxQ) * (Hd - 34);
      if (t === 0) ctx.moveTo(X(t), y);
      else ctx.lineTo(X(t), y);
    }
    ctx.strokeStyle = "#4aa3ff";
    ctx.stroke();
    // floods
    for (const f of this.allFloods ?? this.floods.filter((x) => x.first)) {
      if (!this.allFloods && f.tick > this.tick) continue;
      ctx.fillStyle = this.color(f.seat);
      ctx.fillRect(X(f.tick) - 1, Hd - 10, 3, 8);
    }
    // crest labels
    ctx.fillStyle = "#c9d3ee";
    for (const c of this.reveal?.crests ?? []) ctx.fillText(`crest ${c.crest}`, X(c.peakTick) - 18, Hd - 14 - (inflow[c.peakTick] / maxQ) * (Hd - 34) - 4);
    // playhead
    if (this.tick >= 0) {
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(X(this.tick + 1), 0, Wd - X(this.tick + 1), Hd);
      ctx.fillStyle = "#ffcf4a";
      ctx.fillRect(X(this.tick + 1) - 1, 0, 2, Hd);
    }
    ctx.fillStyle = "#8a94ad";
    ctx.fillText("river inflow (line) · rain (bars) · house floods (ticks, by town)", 10, Hd - 2);
  }

  // ---- maps -----------------------------------------------------------------------------------
  drawMaps() {
    for (const p of this.players) {
      const cv = document.getElementById(`fp-map-${p.seat}`);
      if (cv) this.drawTown(cv.getContext("2d"), p.seat);
    }
  }

  drawTown(ctx, seat) {
    const b = this.builds[seat];
    const spec = compile(b);
    const z = spec.z;
    const fin = this.final && this.tick >= 0 && (this.phase === "final" || this.phase === "done") ? this.final.towns[seat]?.frames[Math.min(this.tick, this.final.towns[seat].frames.length - 1)] : null;
    const water = fin ? fin.w : initialWater().w;
    const now = performance.now();
    const color = this.color(seat);

    // terrain + water
    for (let i = 0; i < N; i++) {
      const x = tx(i) * C;
      const y = ty(i) * C;
      ctx.fillStyle = terrainColor(TOWN.kind[i], z[i]);
      ctx.fillRect(x, y, C, C);
      const d = water[i];
      if (d > 4) {
        const a = Math.min(0.92, 0.22 + d / 700);
        ctx.fillStyle = `rgba(48, 128, 230, ${a})`;
        ctx.fillRect(x, y, C, C);
      }
      const dz = b.dz[i] ?? 0;
      if (dz) {
        ctx.fillStyle = dz > 0 ? "rgba(255,230,160,0.9)" : "rgba(30,18,6,0.85)";
        ctx.font = "bold 11px Inter, system-ui, sans-serif";
        ctx.fillText(dz > 0 ? "▲" : "▼", x + 2, y + 11);
        ctx.font = "9px Inter, system-ui, sans-serif";
        ctx.fillText(`${dz > 0 ? "+" : ""}${dz * RULES.earth.stepMm}`, x + 1, y + C - 3);
      }
    }
    // practice overlay: the deepest water the practice storm reached
    const sp = this.showPractice[seat];
    if (sp && this.phase === "planning" && this.bc.t < sp.until) {
      for (const [i, depth] of sp.summary.peakMap ?? []) {
        ctx.fillStyle = `rgba(255, 140, 60, ${Math.min(0.7, 0.2 + depth / 900)})`;
        ctx.fillRect(tx(i) * C, ty(i) * C, C, C);
      }
    }
    // grid
    ctx.strokeStyle = "rgba(0,0,0,0.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= W; x++) {
      ctx.moveTo(x * C + 0.5, 0);
      ctx.lineTo(x * C + 0.5, H * C);
    }
    for (let y = 0; y <= H; y++) {
      ctx.moveTo(0, y * C + 0.5);
      ctx.lineTo(W * C, y * C + 0.5);
    }
    ctx.stroke();

    // moving water: arrows along each edge carrying real flow, drifting with the current
    if (fin) {
      const phase = (now / 700) % 1;
      for (const [e, f] of fin.flows) {
        const [a, bb] = edgeTiles(e);
        if (TOWN.kind[a] === "river" && TOWN.kind[bb] === "river") continue;
        const from = f > 0 ? a : bb;
        const to = f > 0 ? bb : a;
        const fx = tx(from) * C + C / 2;
        const fy = ty(from) * C + C / 2;
        const dx = (tx(to) - tx(from)) * C;
        const dy = (ty(to) - ty(from)) * C;
        const k = 0.25 + phase * 0.5;
        const px = fx + dx * k;
        const py = fy + dy * k;
        const mag = Math.min(1, Math.abs(f) / 300);
        ctx.strokeStyle = `rgba(200, 235, 255, ${0.35 + mag * 0.6})`;
        ctx.lineWidth = 1.5 + mag * 2;
        ctx.beginPath();
        ctx.moveTo(px - dx * 0.18, py - dy * 0.18);
        ctx.lineTo(px + dx * 0.12, py + dy * 0.12);
        ctx.stroke();
      }
    }

    // levees: the original Downtown levee, then built sections (thicker = higher)
    const overNow = new Set(fin?.over ?? []);
    for (let e = 0; e < NE; e++) {
      const old = TOWN.existingLevee[e];
      const built = b.levee[e] ?? 0;
      if (!old && !built) continue;
      const [x1, y1, x2, y2] = edgeLine(e);
      if (overNow.has(e)) {
        ctx.strokeStyle = "rgba(255,255,255,0.95)";
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.lineCap = "round";
      if (old) {
        ctx.strokeStyle = "#9aa3b5";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      if (built) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2 + built * 2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.lineCap = "butt";
    }
    // gates
    b.gates.forEach((g, gi) => {
      const [x1, y1, x2, y2] = edgeLine(g.edge);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const open = fin ? fin.gates[gi] : false;
      ctx.fillStyle = open ? "#52c785" : "#ffffff";
      ctx.strokeStyle = "#0a0c12";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(mx - 6, my - 6, 12, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0a0c12";
      ctx.font = "bold 9px Inter, system-ui, sans-serif";
      ctx.fillText(open ? "↔" : g.id, mx - 5, my + 3);
    });
    // pumps
    b.pumps.forEach((p, pi) => {
      const ix = tx(p.intake) * C + C / 2;
      const iy = ty(p.intake) * C + C / 2;
      const ox = tx(p.outlet) * C + C / 2;
      const oy = ty(p.outlet) * C + C / 2;
      const running = fin ? fin.pumps[pi] > 0 : false;
      ctx.strokeStyle = running ? "#ffd166" : "rgba(255,209,102,0.6)";
      ctx.lineWidth = 2;
      ctx.setLineDash(running ? [5, 4] : [2, 4]);
      ctx.lineDashOffset = running ? -((now / 60) % 9) : 0;
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(ox, oy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.arc(ix, iy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0a0c12";
      ctx.font = "bold 8px Inter, system-ui, sans-serif";
      ctx.fillText(p.id, ix - 5, iy + 3);
    });
    // houses
    const wetNow = new Set(fin?.wet ?? []);
    for (const h of TOWN.houses) {
      const cx = tx(h.at) * C + C / 2;
      const cy = ty(h.at) * C + C / 2 + 2;
      const wet = wetNow.has(h.id);
      ctx.fillStyle = wet ? "#ff3b5c" : "#f4f1ea";
      ctx.strokeStyle = "#0a0c12";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 1);
      ctx.lineTo(cx, cy - 8);
      ctx.lineTo(cx + 7, cy - 1);
      ctx.lineTo(cx + 7, cy + 7);
      ctx.lineTo(cx - 7, cy + 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = wet ? "#fff" : "#0a0c12";
      ctx.font = "bold 8px Inter, system-ui, sans-serif";
      ctx.fillText(h.id, cx - 5, cy + 5);
      if (this.highlight && this.highlight.seat === seat && this.highlight.house === h.id) {
        if (now > this.highlight.until) this.highlight = null;
        else {
          const r = 13 + 4 * Math.sin(now / 160);
          ctx.strokeStyle = "#ffcf4a";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(cx, cy - 1, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    // where the two builds differ (lock)
    if (this.phase === "locked" && this.diff) {
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "#ffcf4a";
      ctx.lineWidth = 2;
      for (const t of this.diff.tiles) ctx.strokeRect(tx(t) * C + 1.5, ty(t) * C + 1.5, C - 3, C - 3);
      for (const e of this.diff.edges) {
        const [x1, y1, x2, y2] = edgeLine(e);
        ctx.strokeRect(Math.min(x1, x2) - 5, Math.min(y1, y2) - 5, Math.abs(x2 - x1) + 10, Math.abs(y2 - y1) + 10);
      }
      ctx.setLineDash([]);
    }
    // labels
    for (const L of LABELS) {
      ctx.font = `${L.small ? "bold 11px" : "bold 15px"} Inter, system-ui, sans-serif`;
      const w = ctx.measureText(L.text).width;
      ctx.fillStyle = "rgba(10,12,18,0.55)";
      ctx.fillRect(L.x * C - w / 2 - 4, L.y * C - (L.small ? 11 : 14), w + 8, L.small ? 15 : 19);
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fillText(L.text, L.x * C - w / 2, L.y * C);
    }
  }
}

export { tileName };
