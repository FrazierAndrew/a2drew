// Running storms over builds: the practice runs, the locked final, and the
// attribution that lets the booth and the board say *why* a house flooded —
// river water that came around an open levee end, water that overtopped a
// named levee, water let in by a gate, or rain that pooled where it fell.
// Everything here is derived from the sim's own per-edge transfer records.

import { TOWN, N, NE, tileName, edgeName, edgeTiles, ty, tx } from "./town.js";
import { World, HYDRO } from "./sim.js";
import { stormSeries, FINAL_RANGES } from "./weather.js";
import { compile, leveeLabel, runName } from "./rules.js";

export const ZONES = ["downtown", "east", "fair"];
export const ZONE_NAME = { downtown: "Downtown", east: "Eastbank", fair: "the Fairgrounds" };

// The shared starting water: the river at steady base flow, nothing else wet.
let INIT = null;
export function initialWater() {
  if (INIT) return INIT;
  const w = new World({});
  for (let t = 0; t < 400; t++) w.step(FINAL_RANGES.baseInflow, 0);
  INIT = { w: Int32Array.from(w.w), rv: Float64Array.from(w.rv) };
  return INIT;
}

// Edges where water crosses into a neighbourhood.
const BOUNDARY = [];
for (let e = 0; e < NE; e++) {
  const [a, b] = edgeTiles(e);
  const za = TOWN.zone[a];
  const zb = TOWN.zone[b];
  if (za !== zb && (ZONES.includes(za) || ZONES.includes(zb))) BOUNDARY.push(e);
}
const ZONE_TILES = Object.fromEntries(ZONES.map((z) => [z, TOWN.zone.filter((x) => x === z).length]));

// Name the way in, from the neighbourhood's side of the edge.
function openLabel(zone, inside, outside) {
  if (TOWN.kind[outside] === "upland" || TOWN.kind[outside] === "ridge") return { key: "hills", text: "as runoff from the hills" };
  const k = TOWN.kind[inside];
  const y = ty(inside);
  if (zone === "downtown" && k === "bank" && y >= 3 && y <= 5) return { key: "northend", text: "around the north end of the Downtown levee" };
  if (zone === "east" && k === "gap") return { key: "gap", text: "through the Ridge gap" };
  if (zone === "fair" && tx(inside) === 13) return { key: `cut:${tileName(inside)}`, text: `through the cut in the fairground bank at ${tileName(inside)}` };
  return { key: `open:${tileName(inside)}`, text: `in at ${tileName(inside)}` };
}

export class Tracker {
  constructor(build, { spec = null, init = initialWater() } = {}) {
    this.build = build;
    this.spec = spec ?? compile(build);
    this.world = new World(this.spec);
    this.world.reset(init.w, init.rv);
    this.tick = -1;
    this.houseTicks = 0;
    this.houses = Object.fromEntries(TOWN.houses.map((h) => [h.id, { id: h.id, wetTicks: 0, maxIndoor: 0, firstTick: null, wet: false, cause: null }]));
    this.entryLog = []; // per tick: [{ zone, key, text, how, q, qr }]
    this.entryTotals = Object.fromEntries(ZONES.map((z) => [z, new Map()]));
    this.rainIn = Object.fromEntries(ZONES.map((z) => [z, 0]));
    this.overtop = new Map(); // structure id -> { id, name, volume, firstTick, lastTick }
    this.gateStats = Object.fromEntries(this.spec.gates.map((g) => [g.id, { id: g.id, openTicks: 0, firstOpen: null, flips: 0 }]));
    this.fairRiver = 0;
    this.fairFirstTick = null;
    this.maxDepth = new Int32Array(N);
    this.peaks = {};
  }

  step(inflow, rain) {
    const w = this.world;
    w.step(inflow, rain);
    this.tick += 1;
    const t = this.tick;
    const rec = { tick: t, inflow, rain, newlyWet: [], newlyDry: [], gates: [], overtops: [], entries: [], fairReached: false };

    for (const z of ZONES) this.rainIn[z] += rain * ZONE_TILES[z];

    // gates
    for (const g of w.gates) {
      const st = this.gateStats[g.id];
      if (g.open) {
        st.openTicks += 1;
        if (st.firstOpen === null) st.firstOpen = t;
      }
      if (g.changed) {
        st.flips += 1;
        rec.gates.push({ id: g.id, open: g.open, edge: g.edge, level: w.z[g.sense] + w.w[g.sense] });
      }
    }

    // entries into neighbourhoods, classified by how they came in
    const entries = [];
    for (const e of BOUNDARY) {
      const f = w.flux[e];
      if (!f) continue;
      const [a, b] = edgeTiles(e);
      const inside = f > 0 ? b : a;
      const zone = TOWN.zone[inside];
      if (!ZONES.includes(zone)) continue;
      const q = Math.abs(f);
      const qr = Math.abs(w.fluxR[e]);
      let how;
      let key;
      let text;
      const gi = w.gateOnEdge[e];
      if (gi >= 0 && w.gates[gi].open) {
        how = "gate";
        key = `gate:${w.gates[gi].id}`;
        text = `through gate ${w.gates[gi].id} (${edgeName(e)})`;
      } else if (w.lev[e] > 0) {
        const lab = leveeLabel(this.build, e) ?? { id: "levee", name: "a levee" };
        how = "over";
        key = `over:${lab.id}`;
        text = `over ${lab.name}`;
      } else {
        how = "open";
        ({ key, text } = openLabel(zone, inside, inside === a ? b : a));
      }
      entries.push({ zone, key, text, how, q, qr, e });
      const tot = this.entryTotals[zone];
      const cur = tot.get(key) ?? { key, text, how, q: 0, qr: 0 };
      cur.q += q;
      cur.qr += qr;
      tot.set(key, cur);
      if (zone === "fair") this.fairRiver += qr;
    }
    // pumps that discharge into a neighbourhood
    for (const p of w.pumps) {
      if (!p.moved) continue;
      const zi = TOWN.zone[p.intake];
      const zo = TOWN.zone[p.outlet];
      if (zo !== zi && ZONES.includes(zo)) entries.push({ zone: zo, key: `pump:${p.id}`, text: `pumped in by ${p.id}`, how: "pump", q: p.moved, qr: 0 });
    }
    this.entryLog.push(entries);
    rec.entries = entries;
    if (this.fairFirstTick === null && this.fairRiver >= 150) {
      this.fairFirstTick = t;
      rec.fairReached = true;
    }

    // overtopping: water crossing a closed levee into a neighbourhood
    const ot = new Map();
    for (const en of entries) {
      if (en.how !== "over") continue;
      const id = en.key.slice(5);
      ot.set(id, (ot.get(id) ?? 0) + en.q);
    }
    for (const [id, q] of ot) {
      const cur = this.overtop.get(id);
      const name = entries.find((en) => en.key === `over:${id}`).text.slice(5);
      if (!cur) this.overtop.set(id, { id, name, volume: q, firstTick: t, lastTick: t });
      else {
        cur.volume += q;
        if (t - cur.lastTick > 6) rec.overtops.push({ id, name, q, again: true });
        cur.lastTick = t;
      }
      if (!cur) rec.overtops.push({ id, name, q, again: false });
    }

    // houses
    for (const h of TOWN.houses) {
      const st = this.houses[h.id];
      const indoor = w.z[h.at] + w.w[h.at] - h.doorstep;
      const wet = indoor > 0;
      if (wet) {
        st.wetTicks += 1;
        this.houseTicks += 1;
        if (indoor > st.maxIndoor) st.maxIndoor = indoor;
        if (!st.wet) {
          const cause = this.causeFor(h);
          if (st.firstTick === null) {
            st.firstTick = t;
            st.cause = cause;
          }
          rec.newlyWet.push({ id: h.id, indoor, cause, first: st.firstTick === t });
        }
      } else if (st.wet) rec.newlyDry.push({ id: h.id });
      st.wet = wet;
    }
    for (let i = 0; i < N; i++) if (w.w[i] > this.maxDepth[i]) this.maxDepth[i] = w.w[i];
    rec.houseTicks = this.houseTicks;
    rec.wet = TOWN.houses.filter((h) => this.houses[h.id].wet).map((h) => h.id);
    return rec;
  }

  // Why is this house wet right now? Look at the water on the lot and at how
  // water got into its neighbourhood over the last few hours.
  causeFor(h) {
    const w = this.world;
    const riverPct = w.riverPct(h.at);
    const zone = h.hood === "east" ? "east" : "downtown";
    const agg = new Map();
    for (const entries of this.entryLog.slice(-16)) {
      for (const en of entries) {
        if (en.zone !== zone) continue;
        const cur = agg.get(en.key) ?? { key: en.key, text: en.text, how: en.how, q: 0, qr: 0 };
        cur.q += en.q;
        cur.qr += en.qr;
        agg.set(en.key, cur);
      }
    }
    let top = [...agg.values()].sort((a, b) => b.qr - a.qr)[0];
    if (!top || top.qr < 50) {
      // nothing recent: name the biggest river way in over the whole storm
      top = [...this.entryTotals[zone].values()].sort((a, b) => b.qr - a.qr)[0];
    }
    const kindOf = (t) => (t.how === "over" ? "overtop" : t.how === "gate" ? "gate" : "around");
    if (riverPct >= 60 && top && top.qr > 0) return { kind: kindOf(top), key: top.key, riverPct, text: `river water came ${top.text} (${riverPct}% river water on the lot)` };
    if (riverPct >= 20 && top && top.qr > 0) return { kind: "mixed", key: top.key, riverPct, text: `rain on top of river water that came ${top.text} (${riverPct}% river water on the lot)` };
    const behind = this.defenceAround(zone);
    return { kind: "rain", riverPct, text: behind ? `rain pooled behind ${behind} (${100 - riverPct}% rainwater on the lot)` : `rain pooled where it fell (${100 - riverPct}% rainwater on the lot)` };
  }

  // A built levee run on this neighbourhood's edge, if any — to say what the
  // rain was trapped behind.
  defenceAround(zone) {
    for (const r of this.build.runs ?? []) {
      if (r.edges.some((e) => edgeTiles(e).some((t) => TOWN.zone[t] === zone))) return runName(r);
    }
    return null;
  }

  summary(stormId = null) {
    const tm = HYDRO.tickMinutes;
    const houses = Object.values(this.houses)
      .filter((h) => h.wetTicks)
      .map((h) => ({ id: h.id, minutes: h.wetTicks * tm, maxIndoor: h.maxIndoor, firstTick: h.firstTick, cause: h.cause }));
    const entries = {};
    for (const z of ZONES) {
      entries[z] = [...this.entryTotals[z].values()]
        .filter((x) => x.q >= 50)
        .sort((a, b) => b.q - a.q)
        .slice(0, 4)
        .map((x) => ({ text: x.text, how: x.how, q: x.q, river: x.qr }));
    }
    const peakMap = [];
    for (let i = 0; i < N; i++) if (this.maxDepth[i] >= 60 && !["river", "inlet", "outlet"].includes(TOWN.kind[i])) peakMap.push([i, this.maxDepth[i]]);
    return {
      storm: stormId,
      houseTicks: this.houseTicks,
      minutes: this.houseTicks * tm,
      houses,
      maxIndoor: houses.reduce((m, h) => Math.max(m, h.maxIndoor), 0),
      entries,
      rain: { ...this.rainIn },
      overtopped: [...this.overtop.values()].map((o) => ({ name: o.name, volume: o.volume, firstTick: o.firstTick })),
      gates: Object.values(this.gateStats),
      pumps: this.world.pumps.map((p) => ({ id: p.id })),
      fairRiver: this.fairRiver,
      fairFirstTick: this.fairFirstTick,
      peakMap,
    };
  }
}

export function runStorm(build, storm, { stormId = null, onTick = null } = {}) {
  const tr = new Tracker(build);
  const { inflow, rain } = stormSeries(storm);
  for (let t = 0; t < storm.ticks; t++) {
    const rec = tr.step(inflow[t], rain[t]);
    if (onTick) onTick(rec, tr);
  }
  return { tracker: tr, summary: tr.summary(stormId) };
}

// Plain-text practice report for a contestant.
export function practiceReport(name, s) {
  const lines = [];
  lines.push(`PRACTICE · ${name}: ${s.minutes} flooded-house minutes (${s.houseTicks} house-ticks)${s.houses.length ? "" : " — every house stayed dry"}`);
  for (const h of s.houses) lines.push(`  ${h.id}: wet ${h.minutes} min from tick ${h.firstTick}, up to ${h.maxIndoor} mm indoors — ${h.cause?.text ?? ""}`);
  for (const z of ["downtown", "east"]) {
    const en = s.entries[z];
    if (en.length) lines.push(`  water into ${ZONE_NAME[z]}: ${en.map((x) => `${x.q} ${x.text}${x.river ? ` (${x.river} river)` : ""}`).join("; ")}; plus ${s.rain[z]} of rain on it`);
  }
  if (s.fairRiver) lines.push(`  river water into the Fairgrounds: ${s.fairRiver}${s.fairFirstTick !== null ? ` (first at tick ${s.fairFirstTick})` : ""}`);
  for (const o of s.overtopped) lines.push(`  overtopped: ${o.name} from tick ${o.firstTick} (${o.volume} over the top)`);
  for (const g of s.gates) lines.push(`  gate ${g.id}: open ${g.openTicks} ticks${g.firstOpen !== null ? `, first at tick ${g.firstOpen}` : ""}`);
  return lines.join("\n");
}
