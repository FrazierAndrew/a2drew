// Floodplain water simulation. Deterministic, integer-only, and shared by the
// server (the authoritative game) and the browser (which recomputes the final
// from the recorded builds and the revealed weather to draw the water).
//
// Each fixed tick:
//   1. upstream inflow enters at the inlet tiles, and local rain falls on
//      every tile;
//   2. gates read their sensing tile and open (at or above threshold) or
//      close (below);
//   3. water moves between neighbouring tiles by surface height and edge
//      barriers, in SUBSTEPS fixed passes. Each pass computes every transfer
//      from the same starting state, caps each tile's total outflow at the
//      water it has, and only then applies them (fixed edge order);
//   4. pumps run in a fixed order;
//   5. outlet tiles drain through their rating curve. This is the only place
//      water leaves the map.
// Elevations and depths are millimetres; one tile is one unit of area, so a
// volume is "mm on one tile". Nothing here reads a clock: sim time is ticks.

import { TOWN, N, NE, edgeTiles } from "./town.js";

export const HYDRO = Object.freeze({
  tickMinutes: 15, // sim minutes per tick; scores count these
  substeps: 32, // flow passes per tick
  relaxNum: 1, // each pass moves this fraction of the equalising transfer
  relaxDen: 4,
  fullDepth: 100, // water shallower than this over the crest flows proportionally slower
  outletK: 6000, // outlet rating: drains min(depth, depth² / outletK) per tile per tick
  doorstepAbove: 150, // houses flood when water stands more than this deep on the lot
});

const EA = new Int32Array(NE);
const EB = new Int32Array(NE);
for (let e = 0; e < NE; e++) {
  const [a, b] = edgeTiles(e);
  EA[e] = a;
  EB[e] = b;
}
export { EA, EB };

const HOUSE_TILES = TOWN.houses.map((h) => h.at);

// The river-water tracer is kept in 1/256 mm so rounding in thousands of
// small transfers doesn't wear it away. It is bookkeeping only: it never
// changes where water goes.
export const TRACE = 256;

export class World {
  // spec: { z, levee, gates: [{id, edge, sense, threshold}], pumps: [{id, intake, outlet, rate}] }
  constructor(spec = {}, params = HYDRO) {
    this.p = params;
    this.z = Int32Array.from(spec.z ?? TOWN.z);
    this.lev = Int32Array.from(spec.levee ?? TOWN.existingLevee);
    this.gates = (spec.gates ?? []).map((g) => ({ ...g, open: false, changed: false }));
    this.pumps = (spec.pumps ?? []).map((p) => ({ ...p, moved: 0 }));
    this.gateOnEdge = new Int32Array(NE).fill(-1);
    this.gates.forEach((g, k) => {
      this.gateOnEdge[g.edge] = k;
    });
    this.w = new Int32Array(N);
    this.rv = new Float64Array(N); // river-origin part of each tile's water, in 1/TRACE mm
    this.tick = 0;
    this.drained = 0;
    this.added = 0;
    // scratch
    this._S = new Int32Array(N);
    this._out = new Int32Array(N);
    this._w0 = new Int32Array(N);
    this._rv0 = new Float64Array(N);
    this._q = new Int32Array(NE);
    // per-tick records
    this.flux = new Int32Array(NE); // net water across each edge this tick (+ means EA -> EB)
    this.fluxR = new Int32Array(NE); // the river-water part of it (mm)
    this.overtop = new Int32Array(NE); // water that crossed a closed levee edge this tick
  }

  reset(water = null, river = null) {
    this.w.fill(0);
    this.rv.fill(0);
    if (water) this.w.set(water);
    if (river) this.rv.set(river);
    for (const g of this.gates) {
      g.open = false;
      g.changed = false;
    }
    this.tick = 0;
    this.drained = 0;
    this.added = 0;
  }

  total() {
    let s = 0;
    for (let i = 0; i < N; i++) s += this.w[i];
    return s;
  }

  level(i) {
    return this.z[i] + this.w[i];
  }

  barrierAt(e) {
    const bar = this.lev[e];
    if (bar && this.gateOnEdge[e] >= 0 && this.gates[this.gateOnEdge[e]].open) return 0;
    return bar;
  }

  step(inflow, rain) {
    const { w, rv, z } = this;
    // 1. inflow and rain
    const inl = TOWN.inlets;
    const k = inl.length;
    const each = Math.floor(inflow / k);
    const rem = inflow - each * k;
    for (let j = 0; j < k; j++) {
      const add = each + (j < rem ? 1 : 0);
      w[inl[j]] += add;
      rv[inl[j]] += add * TRACE;
    }
    if (rain > 0) for (let i = 0; i < N; i++) w[i] += rain;
    this.added += inflow + rain * N;

    // 2. gates
    for (const g of this.gates) {
      const open = z[g.sense] + w[g.sense] >= g.threshold;
      g.changed = open !== g.open;
      g.open = open;
    }

    // 3. flow
    this.flux.fill(0);
    this.fluxR.fill(0);
    this.overtop.fill(0);
    for (let s = 0; s < this.p.substeps; s++) this.relax();

    // 4. pumps
    for (const p of this.pumps) {
      const have = w[p.intake];
      const m = Math.min(p.rate, have);
      const mr = have > 0 ? Math.floor((m * rv[p.intake]) / have) : 0; // in 1/TRACE mm
      w[p.intake] -= m;
      rv[p.intake] -= mr;
      w[p.outlet] += m;
      rv[p.outlet] += mr;
      p.moved = m;
    }

    // 5. outlets
    let drained = 0;
    for (const o of TOWN.outlets) {
      const d = w[o];
      if (d <= 0) continue;
      const out = Math.min(d, Math.floor((d * d) / this.p.outletK) + 1);
      const outR = Math.floor((out * rv[o]) / d);
      w[o] -= out;
      rv[o] -= outR;
      drained += out;
    }
    this.drained += drained;
    this.lastDrained = drained;
    for (let i = 0; i < N; i++) if (rv[i] > w[i] * TRACE) rv[i] = w[i] * TRACE;
    this.tick++;
    return this;
  }

  relax() {
    const { w, rv, z, lev, gateOnEdge, gates } = this;
    const S = this._S;
    const out = this._out;
    const q = this._q;
    const w0 = this._w0;
    const rv0 = this._rv0;
    const RN = this.p.relaxNum;
    const RD = this.p.relaxDen;
    const D0 = this.p.fullDepth;
    for (let i = 0; i < N; i++) {
      S[i] = z[i] + w[i];
      out[i] = 0;
    }
    w0.set(w);
    rv0.set(rv);
    // pass 1: every desired transfer, from the same starting state
    for (let e = 0; e < NE; e++) {
      const a = EA[e];
      const b = EB[e];
      const Sa = S[a];
      const Sb = S[b];
      if (Sa === Sb) {
        q[e] = 0;
        continue;
      }
      let bar = lev[e];
      if (bar && gateOnEdge[e] >= 0 && gates[gateOnEdge[e]].open) bar = 0;
      const za = z[a];
      const zb = z[b];
      const crest = (za > zb ? za : zb) + bar;
      const hi = Sa > Sb ? Sa : Sb;
      const lo = Sa > Sb ? Sb : Sa;
      if (hi <= crest) {
        q[e] = 0;
        continue;
      }
      const lim = crest > lo ? crest : lo;
      const head = hi - lim;
      const eq = (hi - lo) >> 1;
      const want = head < eq ? head : eq;
      const over = hi - crest; // depth of the flowing water above the crest
      const mv = Math.floor((want * RN * (over < D0 ? over : D0)) / (RD * D0));
      if (mv <= 0) {
        q[e] = 0;
        continue;
      }
      if (Sa > Sb) {
        q[e] = mv;
        out[a] += mv;
      } else {
        q[e] = -mv;
        out[b] += mv;
      }
    }
    // pass 2: cap each source at the water it has, then apply in edge order
    for (let e = 0; e < NE; e++) {
      let m = q[e];
      if (!m) continue;
      let src;
      let dst;
      if (m > 0) {
        src = EA[e];
        dst = EB[e];
      } else {
        src = EB[e];
        dst = EA[e];
        m = -m;
      }
      const have = w0[src];
      if (out[src] > have) m = Math.floor((m * have) / out[src]);
      if (m <= 0) continue;
      const mr = have > 0 ? Math.floor((m * rv0[src]) / have) : 0;
      w[src] -= m;
      w[dst] += m;
      rv[src] -= mr;
      rv[dst] += mr;
      const sign = src === EA[e] ? 1 : -1;
      this.flux[e] += sign * m;
      this.fluxR[e] += sign * Math.round(mr / TRACE);
      if (lev[e] && !(gateOnEdge[e] >= 0 && gates[gateOnEdge[e]].open)) this.overtop[e] += m;
    }
    for (let i = 0; i < N; i++) {
      if (rv[i] < 0) rv[i] = 0;
      else if (rv[i] > w[i] * TRACE) rv[i] = w[i] * TRACE;
    }
  }

  // Share of a tile's water that came down the river, 0-100.
  riverPct(i) {
    return this.w[i] > 0 ? Math.round((100 * this.rv[i]) / (this.w[i] * TRACE)) : 0;
  }

  // Houses with water above the doorstep right now, and how deep indoors.
  wetHouses() {
    const out = [];
    for (const h of TOWN.houses) {
      const indoor = this.z[h.at] + this.w[h.at] - h.doorstep;
      if (indoor > 0) out.push({ id: h.id, indoor });
    }
    return out;
  }
}

export { HOUSE_TILES };
