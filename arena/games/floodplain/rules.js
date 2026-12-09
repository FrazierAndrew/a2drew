// Floodplain rules: the one authoritative validator for every adapter (bots,
// the Claude SDK, the Claude CLI, file-based orders, background jobs). An
// order is parsed, checked against the seat's build in full, and only then
// applied, so an invalid batch changes nothing and says exactly why.
//
// Shared with the browser, which re-applies the recorded orders to draw each
// build and to recompute the final.

import { TOWN, N, NE, tileName, parseTile, parseEdge, edgeName, edgeTiles, edgeVertices, chebyshev, nearestPlace, tx, ty } from "./town.js";
import { HYDRO } from "./sim.js";
import { PRACTICE } from "./weather.js";

export const RULES = Object.freeze({
  rounds: 12,
  roundSeconds: 40,
  earth: { budget: 40, perAction: 8, stepMm: 100, maxChangeMm: 1000, minZ: 300, maxZ: 3000 },
  levee: { budget: 16, perAction: 6, sectionMm: 300, maxEdgeMm: 900 },
  gates: { budget: 2, minThreshold: 0, maxThreshold: 4000 },
  pumps: { budget: 2, rate: 200, reach: 3 },
  costs: { earth: 1, section: 1, gate: 4, pump: 6 },
  fouls: { penaltyMinutesPerPoint: 15, ejectAfter: 3 },
  tickMinutes: HYDRO.tickMinutes,
});

export const ORDER_WORDS = ["earth", "levee", "gate", "pump", "remove", "retune", "practice", "pass"];

// ---- build state ---------------------------------------------------------------

export function newBuild() {
  return {
    dz: {}, // tile -> net change in earth steps (100 mm each)
    earthSpent: 0,
    levee: {}, // edge -> built sections
    runs: [], // [{ id: "L1", edges: [edge, ...] }] in build order
    gates: [], // [{ id: "G1", edge, sense, threshold }]
    pumps: [], // [{ id: "P1", intake, outlet }]
    practiced: [], // storm ids already run
    next: { L: 1, G: 1, P: 1 },
  };
}

export function cloneBuild(b) {
  return JSON.parse(JSON.stringify(b));
}

export function zOf(b, i) {
  return TOWN.z[i] + (b.dz[i] ?? 0) * RULES.earth.stepMm;
}

export function leveeMm(b, e) {
  return TOWN.existingLevee[e] + (b.levee[e] ?? 0) * RULES.levee.sectionMm;
}

export function sectionsUsed(b) {
  return Object.values(b.levee).reduce((s, n) => s + n, 0);
}

export function inventory(b) {
  return {
    earth: RULES.earth.budget - b.earthSpent,
    sections: RULES.levee.budget - sectionsUsed(b),
    gates: RULES.gates.budget - b.gates.length,
    pumps: RULES.pumps.budget - b.pumps.length,
  };
}

// Construction cost, the dry-town tiebreak: 1 credit per earthwork unit spent
// or levee section deployed, 4 per gate, 6 per pump.
export function cost(b) {
  const c = RULES.costs;
  return b.earthSpent * c.earth + sectionsUsed(b) * c.section + b.gates.length * c.gate + b.pumps.length * c.pump;
}

// The sim's view of a build.
export function compile(b) {
  const z = Int32Array.from(TOWN.z);
  for (const [k, d] of Object.entries(b.dz)) z[Number(k)] += d * RULES.earth.stepMm;
  const levee = Int32Array.from(TOWN.existingLevee);
  for (const [k, n] of Object.entries(b.levee)) levee[Number(k)] += n * RULES.levee.sectionMm;
  return {
    z,
    levee,
    gates: b.gates.map((g) => ({ id: g.id, edge: g.edge, sense: g.sense, threshold: g.threshold })),
    pumps: b.pumps.map((p) => ({ id: p.id, intake: p.intake, outlet: p.outlet, rate: RULES.pumps.rate })),
  };
}

// ---- names, for orders and for the booth ------------------------------------------

const RIVERISH = new Set(["river", "inlet", "outlet"]);

function edgeSpan(edges) {
  const names = [...new Set(edges)].map((e) => tileName(edgeTiles(e)[0]));
  names.sort((a, b) => (a.length - b.length) || a.localeCompare(b));
  const cols = new Set(names.map((n) => n[0]));
  if (names.length === 1) return names[0];
  if (cols.size === 1) {
    const rows = names.map((n) => Number(n.slice(1))).sort((a, b) => a - b);
    return `${names[0][0]}${rows[0]}–${names[0][0]}${rows.at(-1)}`;
  }
  return `${names[0]}–${names.at(-1)}`;
}

// A friendly name for a built levee run, from where it stands.
export function runName(run) {
  const mid = edgeTiles(run.edges[Math.floor(run.edges.length / 2)])[0];
  const place = nearestPlace(mid, (p) => ["northend", "gap", "fairbank", "levee", "mill", "market", "hill", "eastbank", "bend"].includes(p.id));
  const span = edgeSpan(run.edges);
  const label = {
    northend: "north-end levee",
    gap: "gap levee",
    fairbank: "fairground-bank levee",
    levee: "Downtown levee extension",
    bend: "bend levee",
    mill: "Mill Row levee",
    market: "Market Street levee",
    hill: "Hill Street levee",
    eastbank: "Eastbank levee",
  }[place?.id] ?? "levee";
  return `the ${label} (${span})`;
}

// Which structure holds back water on an edge: the newest built run on it,
// else the original Downtown levee.
export function leveeLabel(b, e) {
  for (let k = b.runs.length - 1; k >= 0; k--) if (b.runs[k].edges.includes(e)) return { id: b.runs[k].id, name: runName(b.runs[k]) };
  if (TOWN.existingLevee[e] > 0) return { id: "DL", name: "the Downtown levee" };
  return null;
}

export function structureList(b) {
  const out = [];
  for (const r of b.runs) out.push(`${r.id}: ${r.edges.length} levee section${r.edges.length === 1 ? "" : "s"} on ${[...new Set(r.edges)].map(edgeName).join(" ")} — ${runName(r)}`);
  for (const g of b.gates) out.push(`${g.id}: gate in ${edgeName(g.edge)}, senses ${tileName(g.sense)}, opens at ${g.threshold} mm`);
  for (const p of b.pumps) out.push(`${p.id}: pump ${tileName(p.intake)} -> ${tileName(p.outlet)} (${RULES.pumps.rate} per tick)`);
  return out;
}

// ---- parsing ------------------------------------------------------------------------

const fail = (reason) => ({ ok: false, reason });

function tileArg(s, what) {
  const t = parseTile(s);
  if (t === null) return { error: `${what}: '${s ?? ""}' is not a tile — use a column A-X and a row 1-18, like K5` };
  return { t };
}

function edgeArg(s, what) {
  const e = parseEdge(s);
  if (e === null) return { error: `${what}: '${s ?? ""}' is not an edge — name a tile and a side, like J5:E (N, E, S or W; not the map border)` };
  return { e };
}

function intArg(s, what, lo, hi) {
  if (!/^-?\d+$/.test(String(s ?? ""))) return { error: `${what}: '${s ?? ""}' must be a whole number${lo !== undefined ? ` from ${lo} to ${hi}` : ""}` };
  const n = Number(s);
  if (lo !== undefined && (n < lo || n > hi)) return { error: `${what}: ${n} must be from ${lo} to ${hi}` };
  return { n };
}

// Turn one order line into a normalised action, or a reason it can't be one.
export function parseOrder(text) {
  const words = String(text ?? "")
    .replace(/#.*/, "")
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);
  if (!words.length) return fail("empty order — try 'pass' or see 'rules'");
  const verb = words[0].toLowerCase();
  const args = words.slice(1);
  switch (verb) {
    case "pass":
      return { ok: true, action: { type: "pass" } };
    case "earth": {
      if (!args.length || args.length % 3 !== 0) return fail("earth: give moves as FROM TO COUNT triples, e.g. 'earth N3 A1 4 O3 B1 3'");
      const moves = [];
      for (let k = 0; k < args.length; k += 3) {
        const f = tileArg(args[k], "earth");
        if (f.error) return fail(f.error);
        const t = tileArg(args[k + 1], "earth");
        if (t.error) return fail(t.error);
        const c = intArg(args[k + 2], "earth count", 1, RULES.earth.perAction);
        if (c.error) return fail(c.error);
        moves.push({ from: f.t, to: t.t, n: c.n });
      }
      return { ok: true, action: { type: "earth", moves } };
    }
    case "levee": {
      if (!args.length) return fail("levee: name 1 to 6 edges, e.g. 'levee J4:E J5:E J6:E' (repeat an edge to stack a second section)");
      const edges = [];
      for (const a of args) {
        const e = edgeArg(a, "levee");
        if (e.error) return fail(e.error);
        edges.push(e.e);
      }
      return { ok: true, action: { type: "levee", edges } };
    }
    case "gate": {
      if (args.length !== 3) return fail("gate: use 'gate EDGE SENSE_TILE THRESHOLD_MM', e.g. 'gate M3:E M3 1650'");
      const e = edgeArg(args[0], "gate");
      if (e.error) return fail(e.error);
      const s = tileArg(args[1], "gate sensing tile");
      if (s.error) return fail(s.error);
      const th = intArg(args[2], "gate threshold", RULES.gates.minThreshold, RULES.gates.maxThreshold);
      if (th.error) return fail(th.error);
      return { ok: true, action: { type: "gate", edge: e.e, sense: s.t, threshold: th.n } };
    }
    case "pump": {
      if (args.length !== 2) return fail("pump: use 'pump INTAKE OUTLET', e.g. 'pump I5 K5'");
      const a = tileArg(args[0], "pump intake");
      if (a.error) return fail(a.error);
      const o = tileArg(args[1], "pump outlet");
      if (o.error) return fail(o.error);
      return { ok: true, action: { type: "pump", intake: a.t, outlet: o.t } };
    }
    case "remove": {
      if (args.length !== 1 || !/^[LGP]\d+$/i.test(args[0])) return fail("remove: name one structure, e.g. 'remove L2', 'remove G1' or 'remove P1'");
      return { ok: true, action: { type: "remove", id: args[0].toUpperCase() } };
    }
    case "retune": {
      const id = (args[0] ?? "").toUpperCase();
      if (/^G\d+$/.test(id)) {
        if (args.length < 2 || args.length > 3) return fail("retune: use 'retune G1 THRESHOLD_MM [SENSE_TILE]'");
        const th = intArg(args[1], "gate threshold", RULES.gates.minThreshold, RULES.gates.maxThreshold);
        if (th.error) return fail(th.error);
        let sense = null;
        if (args[2]) {
          const s = tileArg(args[2], "gate sensing tile");
          if (s.error) return fail(s.error);
          sense = s.t;
        }
        return { ok: true, action: { type: "retune", id, threshold: th.n, sense } };
      }
      if (/^P\d+$/.test(id)) {
        if (args.length !== 3) return fail("retune: use 'retune P1 INTAKE OUTLET'");
        const a = tileArg(args[1], "pump intake");
        if (a.error) return fail(a.error);
        const o = tileArg(args[2], "pump outlet");
        if (o.error) return fail(o.error);
        return { ok: true, action: { type: "retune", id, intake: a.t, outlet: o.t } };
      }
      return fail("retune: name a gate or pump, e.g. 'retune G1 1700' or 'retune P1 I5 K5'");
    }
    case "practice": {
      const id = (args[0] ?? "").toLowerCase();
      if (!PRACTICE[id]) return fail(`practice: unknown storm '${args[0] ?? ""}' — choose ${Object.keys(PRACTICE).join(", ")}`);
      return { ok: true, action: { type: "practice", storm: id } };
    }
    default:
      return fail(`unknown order '${words[0]}' — orders are: ${ORDER_WORDS.join(", ")}`);
  }
}

// ---- validation + application ------------------------------------------------------

function tileProblem(i) {
  const k = TOWN.kind[i];
  if (k === "river") return "is river channel";
  if (k === "inlet") return "is the river inlet";
  if (k === "outlet") return "is the river outlet";
  if (k === "house") return "is a house lot";
  return null;
}

function leveeEdgeProblem(e) {
  const [a, b] = edgeTiles(e);
  const ka = TOWN.kind[a];
  const kb = TOWN.kind[b];
  if (ka === "inlet" || kb === "inlet" || ka === "outlet" || kb === "outlet") return "touches the river inlet or outlet, which can't be changed";
  if (RIVERISH.has(ka) && RIVERISH.has(kb)) return "is inside the river channel";
  return null;
}

function connected(edges) {
  const uniq = [...new Set(edges)];
  if (uniq.length <= 1) return true;
  const verts = uniq.map((e) => edgeVertices(e));
  const seen = new Set([0]);
  const queue = [0];
  while (queue.length) {
    const k = queue.shift();
    for (let j = 0; j < uniq.length; j++) {
      if (seen.has(j)) continue;
      if (verts[j].some((v) => verts[k].includes(v))) {
        seen.add(j);
        queue.push(j);
      }
    }
  }
  return seen.size === uniq.length;
}

// Check an action against a build. On success returns a plan the caller can
// commit with applyAction; nothing is changed here.
export function checkAction(b, action) {
  const inv = inventory(b);
  switch (action.type) {
    case "pass":
      return { ok: true };
    case "practice": {
      if (b.practiced.includes(action.storm)) return fail(`practice: you already ran ${action.storm} (each practice storm once per seat)`);
      return { ok: true };
    }
    case "earth": {
      const dz = { ...b.dz };
      let units = 0;
      const touched = new Set();
      for (const m of action.moves) {
        if (m.from === m.to) return fail(`earth: ${tileName(m.from)} is both source and destination`);
        const pf = tileProblem(m.from);
        if (pf) return fail(`earth: ${tileName(m.from)} ${pf} and can't be dug`);
        const pt = tileProblem(m.to);
        if (pt) return fail(`earth: ${tileName(m.to)} ${pt} and can't be filled`);
        for (let k = 0; k < m.n; k++) {
          const reverses = (dz[m.from] ?? 0) > 0 || (dz[m.to] ?? 0) < 0;
          units += reverses ? 2 : 1;
          dz[m.from] = (dz[m.from] ?? 0) - 1;
          dz[m.to] = (dz[m.to] ?? 0) + 1;
        }
        touched.add(m.from);
        touched.add(m.to);
      }
      if (units > RULES.earth.perAction) return fail(`earth: this order costs ${units} units, over the limit of ${RULES.earth.perAction} per order (undoing earlier earthworks costs 2 a step)`);
      if (units > inv.earth) return fail(`earth: this order costs ${units} units but only ${inv.earth} are left`);
      for (const t of touched) {
        const z = TOWN.z[t] + dz[t] * RULES.earth.stepMm;
        if (z < RULES.earth.minZ || z > RULES.earth.maxZ) return fail(`earth: ${tileName(t)} would end at ${z} mm, outside ${RULES.earth.minZ}-${RULES.earth.maxZ} mm`);
        if (Math.abs(z - TOWN.z[t]) > RULES.earth.maxChangeMm) return fail(`earth: ${tileName(t)} would end at ${z} mm, more than ${RULES.earth.maxChangeMm} mm from its original ${TOWN.z[t]} mm`);
      }
      for (const k of Object.keys(dz)) if (dz[k] === 0) delete dz[k];
      return { ok: true, plan: { dz, units, tiles: [...touched] } };
    }
    case "levee": {
      if (action.edges.length > RULES.levee.perAction) return fail(`levee: ${action.edges.length} sections in one order, over the limit of ${RULES.levee.perAction}`);
      if (action.edges.length > inv.sections) return fail(`levee: ${action.edges.length} sections asked but only ${inv.sections} left`);
      for (const e of action.edges) {
        const p = leveeEdgeProblem(e);
        if (p) return fail(`levee: ${edgeName(e)} ${p}`);
      }
      if (!connected(action.edges)) return fail("levee: the sections in one order must form one connected run (each edge touching the next at a corner)");
      const add = {};
      for (const e of action.edges) add[e] = (add[e] ?? 0) + 1;
      for (const [k, n] of Object.entries(add)) {
        const h = leveeMm(b, Number(k)) + n * RULES.levee.sectionMm;
        if (h > RULES.levee.maxEdgeMm) return fail(`levee: ${edgeName(Number(k))} would be ${h} mm high, over the ${RULES.levee.maxEdgeMm} mm limit`);
      }
      return { ok: true, plan: { add } };
    }
    case "gate": {
      if (inv.gates <= 0) return fail(`gate: no gates left (${RULES.gates.budget} in use) — remove one first`);
      const p = leveeEdgeProblem(action.edge);
      if (p) return fail(`gate: ${edgeName(action.edge)} ${p}`);
      if (leveeMm(b, action.edge) <= 0) return fail(`gate: ${edgeName(action.edge)} has no levee to set a gate in — build a levee section there first`);
      if (b.gates.some((g) => g.edge === action.edge)) return fail(`gate: there is already a gate in ${edgeName(action.edge)}`);
      const [a, c] = edgeTiles(action.edge);
      if (action.sense !== a && action.sense !== c) return fail(`gate: the sensing tile must be one of the edge's two tiles (${tileName(a)} or ${tileName(c)})`);
      return { ok: true };
    }
    case "pump": {
      if (inv.pumps <= 0) return fail(`pump: no pumps left (${RULES.pumps.budget} in use) — remove one first`);
      return pumpProblem(action.intake, action.outlet);
    }
    case "remove": {
      const kind = action.id[0];
      if (kind === "L") {
        const run = b.runs.find((r) => r.id === action.id);
        if (!run) return fail(`remove: you have no levee run called ${action.id}${idsHint(b)}`);
        for (const g of b.gates) {
          const left = leveeMm(b, g.edge) - run.edges.filter((e) => e === g.edge).length * RULES.levee.sectionMm;
          if (run.edges.includes(g.edge) && left <= 0) return fail(`remove: gate ${g.id} sits in ${edgeName(g.edge)} and needs this levee — remove ${g.id} first`);
        }
        return { ok: true };
      }
      if (kind === "G") return b.gates.some((g) => g.id === action.id) ? { ok: true } : fail(`remove: you have no gate called ${action.id}${idsHint(b)}`);
      if (kind === "P") return b.pumps.some((p) => p.id === action.id) ? { ok: true } : fail(`remove: you have no pump called ${action.id}${idsHint(b)}`);
      return fail("remove: name a levee run (L#), gate (G#) or pump (P#)");
    }
    case "retune": {
      if (action.id[0] === "G") {
        const g = b.gates.find((x) => x.id === action.id);
        if (!g) return fail(`retune: you have no gate called ${action.id}${idsHint(b)}`);
        if (action.sense !== null && action.sense !== undefined) {
          const [a, c] = edgeTiles(g.edge);
          if (action.sense !== a && action.sense !== c) return fail(`retune: ${g.id} can only sense ${tileName(a)} or ${tileName(c)}`);
        }
        return { ok: true };
      }
      const p = b.pumps.find((x) => x.id === action.id);
      if (!p) return fail(`retune: you have no pump called ${action.id}${idsHint(b)}`);
      return pumpProblem(action.intake, action.outlet);
    }
    default:
      return fail(`unknown order type ${action.type}`);
  }
}

function idsHint(b) {
  const ids = [...b.runs.map((r) => r.id), ...b.gates.map((g) => g.id), ...b.pumps.map((p) => p.id)];
  return ids.length ? ` — yours are ${ids.join(", ")}` : " — you haven't built any yet";
}

function pumpProblem(intake, outlet) {
  const pi = tileProblem(intake);
  if (pi && TOWN.kind[intake] !== "river") return fail(`pump: the intake ${tileName(intake)} ${pi}`);
  const po = tileProblem(outlet);
  if (po && TOWN.kind[outlet] !== "river") return fail(`pump: the outlet ${tileName(outlet)} ${po}`);
  if (intake === outlet) return fail("pump: intake and outlet must be different tiles");
  const d = chebyshev(intake, outlet);
  if (d > RULES.pumps.reach) return fail(`pump: the outlet must be within ${RULES.pumps.reach} tiles of the intake (${tileName(intake)} to ${tileName(outlet)} is ${d})`);
  return { ok: true };
}

// Commit a checked action. Returns a compact, JSON-friendly record of exactly
// what changed — the event log carries it and the browser replays it.
export function applyAction(b, action, check) {
  switch (action.type) {
    case "earth": {
      const before = Object.fromEntries(check.plan.tiles.map((t) => [t, zOf(b, t)]));
      b.dz = check.plan.dz;
      b.earthSpent += check.plan.units;
      return { type: "earth", units: check.plan.units, moves: action.moves, tiles: check.plan.tiles.map((t) => ({ t, from: before[t], to: zOf(b, t) })) };
    }
    case "levee": {
      for (const [k, n] of Object.entries(check.plan.add)) b.levee[k] = (b.levee[k] ?? 0) + n;
      const run = { id: `L${b.next.L++}`, edges: [...action.edges] };
      b.runs.push(run);
      return { type: "levee", id: run.id, edges: run.edges, name: runName(run) };
    }
    case "gate": {
      const g = { id: `G${b.next.G++}`, edge: action.edge, sense: action.sense, threshold: action.threshold };
      b.gates.push(g);
      return { type: "gate", ...g };
    }
    case "pump": {
      const p = { id: `P${b.next.P++}`, intake: action.intake, outlet: action.outlet };
      b.pumps.push(p);
      return { type: "pump", ...p };
    }
    case "remove": {
      const kind = action.id[0];
      if (kind === "L") {
        const run = b.runs.find((r) => r.id === action.id);
        for (const e of run.edges) {
          b.levee[e] -= 1;
          if (b.levee[e] <= 0) delete b.levee[e];
        }
        b.runs = b.runs.filter((r) => r !== run);
        return { type: "remove", id: action.id, refunded: { sections: run.edges.length }, edges: run.edges, name: runName(run) };
      }
      if (kind === "G") {
        b.gates = b.gates.filter((g) => g.id !== action.id);
        return { type: "remove", id: action.id, refunded: { gates: 1 } };
      }
      b.pumps = b.pumps.filter((p) => p.id !== action.id);
      return { type: "remove", id: action.id, refunded: { pumps: 1 } };
    }
    case "retune": {
      if (action.id[0] === "G") {
        const g = b.gates.find((x) => x.id === action.id);
        const was = { threshold: g.threshold, sense: g.sense };
        g.threshold = action.threshold;
        if (action.sense !== null && action.sense !== undefined) g.sense = action.sense;
        return { type: "retune", id: g.id, was, threshold: g.threshold, sense: g.sense, edge: g.edge };
      }
      const p = b.pumps.find((x) => x.id === action.id);
      const was = { intake: p.intake, outlet: p.outlet };
      p.intake = action.intake;
      p.outlet = action.outlet;
      return { type: "retune", id: p.id, was, intake: p.intake, outlet: p.outlet };
    }
    case "practice":
      b.practiced.push(action.storm);
      return { type: "practice", storm: action.storm };
    case "pass":
      return { type: "pass" };
    default:
      return { type: action.type };
  }
}

// Parse + check + apply in one atomic step. { ok, action, result } or
// { ok: false, reason } with the build untouched.
export function resolveOrder(b, text) {
  const parsed = parseOrder(text);
  if (!parsed.ok) return parsed;
  const check = checkAction(b, parsed.action);
  if (!check.ok) return { ok: false, reason: check.reason, action: parsed.action };
  const result = applyAction(b, parsed.action, check);
  return { ok: true, action: parsed.action, result };
}

// Re-apply a recorded result (from the event log) to a build. Used by the
// browser and by the replay check: the recorded results are the history.
export function replayResult(b, r) {
  switch (r.type) {
    case "earth":
      for (const m of r.moves) {
        for (let k = 0; k < m.n; k++) {
          b.dz[m.from] = (b.dz[m.from] ?? 0) - 1;
          b.dz[m.to] = (b.dz[m.to] ?? 0) + 1;
        }
      }
      for (const k of Object.keys(b.dz)) if (b.dz[k] === 0) delete b.dz[k];
      b.earthSpent += r.units;
      return;
    case "levee":
      for (const e of r.edges) b.levee[e] = (b.levee[e] ?? 0) + 1;
      b.runs.push({ id: r.id, edges: [...r.edges] });
      b.next.L = Math.max(b.next.L, Number(r.id.slice(1)) + 1);
      return;
    case "gate":
      b.gates.push({ id: r.id, edge: r.edge, sense: r.sense, threshold: r.threshold });
      b.next.G = Math.max(b.next.G, Number(r.id.slice(1)) + 1);
      return;
    case "pump":
      b.pumps.push({ id: r.id, intake: r.intake, outlet: r.outlet });
      b.next.P = Math.max(b.next.P, Number(r.id.slice(1)) + 1);
      return;
    case "remove":
      if (r.id[0] === "L") {
        const run = b.runs.find((x) => x.id === r.id);
        if (run) for (const e of run.edges) {
          b.levee[e] -= 1;
          if (b.levee[e] <= 0) delete b.levee[e];
        }
        b.runs = b.runs.filter((x) => x.id !== r.id);
      } else if (r.id[0] === "G") b.gates = b.gates.filter((g) => g.id !== r.id);
      else b.pumps = b.pumps.filter((p) => p.id !== r.id);
      return;
    case "retune":
      if (r.id[0] === "G") {
        const g = b.gates.find((x) => x.id === r.id);
        if (g) {
          g.threshold = r.threshold;
          g.sense = r.sense;
        }
      } else {
        const p = b.pumps.find((x) => x.id === r.id);
        if (p) {
          p.intake = r.intake;
          p.outlet = r.outlet;
        }
      }
      return;
    case "practice":
      b.practiced.push(r.storm);
      return;
    default:
      return;
  }
}

// A short human description of a resolved order, for logs and the booth.
export function describeResult(r) {
  switch (r.type) {
    case "earth": {
      const cut = r.tiles.filter((t) => t.to < t.from).map((t) => tileName(t.t));
      const fill = r.tiles.filter((t) => t.to > t.from).map((t) => tileName(t.t));
      return `earthworks (${r.units} units): cut ${cut.join(", ") || "nothing"}${fill.length ? `, filled ${fill.join(", ")}` : ""}`;
    }
    case "levee":
      return `${r.edges.length} levee section${r.edges.length === 1 ? "" : "s"} — ${r.name}`;
    case "gate":
      return `gate ${r.id} in ${edgeName(r.edge)}, sensing ${tileName(r.sense)}, opens at ${r.threshold} mm`;
    case "pump":
      return `pump ${r.id} ${tileName(r.intake)} -> ${tileName(r.outlet)}`;
    case "remove":
      return `removed ${r.id}${r.name ? ` (${r.name})` : ""}`;
    case "retune":
      return r.id[0] === "G" ? `retuned ${r.id} to open at ${r.threshold} mm (sensing ${tileName(r.sense)})` : `moved pump ${r.id} to ${tileName(r.intake)} -> ${tileName(r.outlet)}`;
    case "practice":
      return `ran practice storm ${PRACTICE[r.storm]?.name ?? r.storm}`;
    case "pass":
      return "passed";
    default:
      return r.type;
  }
}

// Where two builds differ, for the lock overlay.
export function buildDiff(a, b) {
  const tiles = new Set([...Object.keys(a.dz), ...Object.keys(b.dz)].map(Number));
  const diffTiles = [...tiles].filter((t) => (a.dz[t] ?? 0) !== (b.dz[t] ?? 0));
  const edges = new Set([...Object.keys(a.levee), ...Object.keys(b.levee)].map(Number));
  const diffEdges = [...edges].filter((e) => (a.levee[e] ?? 0) !== (b.levee[e] ?? 0));
  return { tiles: diffTiles, edges: diffEdges };
}

export function isLeveeEdgeLegal(e) {
  return !leveeEdgeProblem(e);
}

export { N, NE };
export function zonesOf(i) {
  return TOWN.zone[i];
}
export function placeNear(i) {
  return nearestPlace(i);
}
export function tileXY(i) {
  return [tx(i), ty(i)];
}
