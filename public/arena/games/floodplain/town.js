// Floodplain pilot town: one authored 24 × 18 top-down map. Pure data and
// helpers with no Node or browser dependencies, so the authoritative game on
// the server and the broadcast in the browser read the exact same town.
//
// Units: elevations and water depths are integer millimetres. A tile is one
// unit of area, so "volume" is millimetres of depth on one tile.

export const W = 24;
export const H = 18;
export const N = W * H;
export const COLS = "ABCDEFGHIJKLMNOPQRSTUVWX";

export const idx = (x, y) => y * W + x;
export const tx = (i) => i % W;
export const ty = (i) => Math.floor(i / W);
export const inBounds = (x, y) => x >= 0 && y >= 0 && x < W && y < H;

export function tileName(i) {
  return `${COLS[tx(i)]}${ty(i) + 1}`;
}

// "K4" -> tile index, or null
export function parseTile(s) {
  const m = /^([A-Xa-x])(\d{1,2})$/.exec(String(s ?? "").trim());
  if (!m) return null;
  const x = COLS.indexOf(m[1].toUpperCase());
  const y = Number(m[2]) - 1;
  return inBounds(x, y) ? idx(x, y) : null;
}

// ---- edges -------------------------------------------------------------------
// Vertical edges sit between (x,y) and (x+1,y); horizontal edges between (x,y)
// and (x,y+1). Every edge has one integer id and one canonical name: the east
// side ("K4:E") or south side ("K4:S") of its west / north tile.

export const NV = H * (W - 1); // vertical edges
export const NE = NV + (H - 1) * W; // all edges

export function edgeOf(a, b) {
  const [ax, ay, bx, by] = [tx(a), ty(a), tx(b), ty(b)];
  if (ay === by && Math.abs(ax - bx) === 1) {
    const x = Math.min(ax, bx);
    return ay * (W - 1) + x;
  }
  if (ax === bx && Math.abs(ay - by) === 1) {
    const y = Math.min(ay, by);
    return NV + y * W + ax;
  }
  return -1;
}

export function edgeTiles(e) {
  if (e < NV) {
    const y = Math.floor(e / (W - 1));
    const x = e % (W - 1);
    return [idx(x, y), idx(x + 1, y)];
  }
  const k = e - NV;
  const y = Math.floor(k / W);
  const x = k % W;
  return [idx(x, y), idx(x, y + 1)];
}

export const isVertical = (e) => e < NV;

export function edgeName(e) {
  const [a] = edgeTiles(e);
  return `${tileName(a)}:${isVertical(e) ? "E" : "S"}`;
}

// "K4:E" / "K4:W" / "K4:N" / "K4:S" -> edge id, or null
export function parseEdge(s) {
  const m = /^([A-Xa-x]\d{1,2})\s*:\s*([NnEeSsWw])$/.exec(String(s ?? "").trim());
  if (!m) return null;
  const t = parseTile(m[1]);
  if (t === null) return null;
  const x = tx(t);
  const y = ty(t);
  const side = m[2].toUpperCase();
  const [nx, ny] = side === "E" ? [x + 1, y] : side === "W" ? [x - 1, y] : side === "S" ? [x, y + 1] : [x, y - 1];
  if (!inBounds(nx, ny)) return null; // the map boundary is not an edge you can build on
  return edgeOf(t, idx(nx, ny));
}

// The two grid vertices an edge runs between (for "connected" levee runs).
export function edgeVertices(e) {
  const [a] = edgeTiles(e);
  const x = tx(a);
  const y = ty(a);
  const v = (vx, vy) => vy * (W + 1) + vx;
  return isVertical(e) ? [v(x + 1, y), v(x + 1, y + 1)] : [v(x, y + 1), v(x + 1, y + 1)];
}

export function neighbors(i) {
  const x = tx(i);
  const y = ty(i);
  const out = [];
  if (y > 0) out.push(idx(x, y - 1));
  if (x < W - 1) out.push(idx(x + 1, y));
  if (y < H - 1) out.push(idx(x, y + 1));
  if (x > 0) out.push(idx(x - 1, y));
  return out;
}

export function chebyshev(a, b) {
  return Math.max(Math.abs(tx(a) - tx(b)), Math.abs(ty(a) - ty(b)));
}

// ---- the authored town ------------------------------------------------------------

function buildTown() {
  const kind = new Array(N).fill("upland");
  const z = new Int32Array(N);
  const zone = new Array(N).fill(null);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = idx(x, y);
      // Upland default: high ground in every corner of the map.
      z[i] = 2400;

      // River: an upper reach flowing south (K..M, rows 1-12) that bends east
      // along rows 10-12 to the outlet on the east edge.
      const upper = x >= 10 && x <= 12 && y <= 11;
      const lower = y >= 9 && y <= 11 && x >= 13;
      if (upper || lower) {
        kind[i] = "river";
        let bed = upper ? 1150 - 25 * y : 875 - 28 * (x - 12);
        if ((upper && x === 11) || (lower && y === 10)) bed -= 60; // the thalweg
        z[i] = bed;
        if (upper && y === 0) kind[i] = "inlet";
        if (lower && x === W - 1) kind[i] = "outlet";
        continue;
      }

      // West bank of the upper reach (column J): high in the north, a low reach
      // at rows 4-6 (the exposed north end of the Downtown levee), then the
      // levee's foundation from row 7 down.
      if (x === 9 && y <= 11) {
        kind[i] = "bank";
        z[i] = y <= 2 ? 2350 : y <= 5 ? 1580 : 1650;
        zone[i] = y >= 3 ? "downtown" : null;
        continue;
      }
      // South bank of the bend, under the Downtown levee.
      if (y === 12 && x >= 10 && x <= 12) {
        kind[i] = "bank";
        z[i] = 1650;
        zone[i] = "downtown";
        continue;
      }
      // The fairground bank: the river's east bank, two tiles wide.
      if ((x === 13 || x === 14) && y <= 8) {
        kind[i] = "rim";
        z[i] = 2150;
        zone[i] = "fair";
        continue;
      }
      // The fairground's south rim, between it and the lower reach.
      if (y === 8 && x >= 15 && x <= 22) {
        kind[i] = "rim";
        z[i] = 2200;
        zone[i] = "fair";
        continue;
      }
      // The fairgrounds: an empty, low basin that can store water.
      if (x >= 15 && x <= 21 && y >= 1 && y <= 7) {
        kind[i] = "fair";
        z[i] = 950 + 15 * (Math.abs(x - 18) + Math.abs(y - 4));
        zone[i] = "fair";
        continue;
      }
      // The ridge: the lower reach's south bank, with one low gap at P13.
      if (y === 12 && x >= 13) {
        kind[i] = x === 15 ? "gap" : "ridge";
        z[i] = x === 15 ? 1320 : 2300;
        if (x === 15) zone[i] = "east";
        continue;
      }
      // A spur of the ridge separates Downtown from Eastbank.
      if (x === 13 && y >= 13) {
        kind[i] = "ridge";
        z[i] = 2300;
        continue;
      }
      // Eastbank: lower ground behind the ridge, draining toward the gap.
      if (x >= 14 && x <= 22 && y >= 13) {
        kind[i] = "east";
        z[i] = 1230 + 30 * Math.abs(x - 15) + 22 * (y - 13);
        zone[i] = "east";
        continue;
      }
      // Downtown: slopes down toward its north-east corner by the river, so its
      // rain gathers there and drains out over the low bank at the levee's end.
      if (x <= 8 && y >= 3) {
        kind[i] = "town";
        z[i] = 1560 + 45 * (8 - x) + 32 * Math.max(0, y - 4);
        zone[i] = "downtown";
        continue;
      }
      if (x >= 9 && x <= 12 && y >= 13) {
        kind[i] = "town";
        z[i] = 1580 + 32 * (y - 4) + 25 * (x - 8);
        zone[i] = "downtown";
        continue;
      }
      // Everything else stays upland.
    }
  }

  // Houses: eight Downtown homes behind the partial levee, four on Eastbank's
  // lower ground. Each doorstep sits 150 mm above its lot.
  const HOUSES = [
    { id: "D1", hood: "downtown", street: "Mill Row", at: idx(8, 5) },
    { id: "D2", hood: "downtown", street: "Mill Row", at: idx(7, 6) },
    { id: "D3", hood: "downtown", street: "Mill Row", at: idx(6, 4) },
    { id: "D4", hood: "downtown", street: "Market Street", at: idx(5, 7) },
    { id: "D5", hood: "downtown", street: "Market Street", at: idx(7, 9) },
    { id: "D6", hood: "downtown", street: "Market Street", at: idx(3, 8) },
    { id: "D7", hood: "downtown", street: "Hill Street", at: idx(4, 11) },
    { id: "D8", hood: "downtown", street: "Hill Street", at: idx(6, 13) },
    { id: "E1", hood: "east", street: "Gap Lane", at: idx(16, 14) },
    { id: "E2", hood: "east", street: "Gap Lane", at: idx(14, 14) },
    { id: "E3", hood: "east", street: "Orchard Way", at: idx(15, 16) },
    { id: "E4", hood: "east", street: "Orchard Way", at: idx(17, 15) },
  ];
  const houses = HOUSES.map((h) => ({ ...h, tile: tileName(h.at), ground: z[h.at], doorstep: z[h.at] + 150 }));
  for (const h of houses) kind[h.at] = "house";

  // The existing Downtown levee: 400 mm along the river side of Downtown
  // (J7-J12 east edges) and across the south bank of the bend (K12-M12 south
  // edges). Its north end at J7 is open: the low bank at J4-J6 is exposed.
  const existingLevee = new Int32Array(NE);
  const leveeEdges = [];
  for (let y = 6; y <= 11; y++) leveeEdges.push(edgeOf(idx(9, y), idx(10, y)));
  for (let x = 10; x <= 12; x++) leveeEdges.push(edgeOf(idx(x, 11), idx(x, 12)));
  for (const e of leveeEdges) existingLevee[e] = EXISTING_LEVEE;

  const inlets = [];
  const outlets = [];
  for (let i = 0; i < N; i++) {
    if (kind[i] === "inlet") inlets.push(i);
    if (kind[i] === "outlet") outlets.push(i);
  }

  // Earthworks may touch any tile except the river channel, the inlet and
  // outlet, and house lots.
  const editable = new Uint8Array(N);
  for (let i = 0; i < N; i++) editable[i] = ["river", "inlet", "outlet", "house"].includes(kind[i]) ? 0 : 1;

  // Named places, used to label the map and to describe where water went.
  const places = [
    { id: "downtown", name: "Downtown", at: idx(4, 6), label: true },
    { id: "eastbank", name: "Eastbank", at: idx(19, 16), label: true },
    { id: "fair", name: "Fairgrounds", at: idx(18, 4), label: true },
    { id: "ridge", name: "Ridge", at: idx(21, 12), label: true },
    { id: "gap", name: "the Ridge gap", at: idx(15, 12), label: true, short: "Gap" },
    { id: "northend", name: "the north end of the Downtown levee", at: idx(9, 4), label: false },
    { id: "levee", name: "the Downtown levee", at: idx(9, 9), label: false },
    { id: "bend", name: "the river bend", at: idx(11, 10), label: false },
    { id: "fairbank", name: "the fairground bank", at: idx(13, 4), label: false },
    { id: "mill", name: "Mill Row", at: idx(7, 5), label: false },
    { id: "market", name: "Market Street", at: idx(5, 8), label: false },
    { id: "hill", name: "Hill Street", at: idx(5, 12), label: false },
    { id: "inlet", name: "the upstream inlet", at: idx(11, 0), label: false },
    { id: "outlet", name: "the outlet", at: idx(23, 10), label: false },
  ];

  return { W, H, N, NE, kind, z, zone, houses, existingLevee, leveeEdges, inlets, outlets, editable, places };
}

export const EXISTING_LEVEE = 400;
export const TOWN = buildTown();

// The place nearest a tile, for grounded descriptions ("near the Ridge gap").
export function nearestPlace(i, filter = () => true) {
  let best = null;
  let bestD = Infinity;
  for (const p of TOWN.places) {
    if (!filter(p)) continue;
    const d = Math.hypot(tx(p.at) - tx(i), ty(p.at) - ty(i));
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

export function houseById(id) {
  return TOWN.houses.find((h) => h.id === id) ?? null;
}
