// Floodplain weather: the published ranges, the three named practice storms,
// and the seeded generator for the hidden final storm. Everything is integer
// arithmetic so a storm expands to the same tick-by-tick series in Node and in
// every browser.

export const STORM_TICKS = 144; // 36 hours at 15 minutes a tick

// What contestants are told before round 1. The final always has this shape;
// its exact timing and size are drawn inside these ranges and kept secret
// until the builds lock.
export const FINAL_RANGES = Object.freeze({
  ticks: STORM_TICKS,
  baseInflow: 160, // river inflow per tick between crests (exact)
  crest1: { peakTick: [26, 44], peak: [900, 1400], rise: [8, 14], fall: [12, 20] },
  rain: { startAfterCrest1: [6, 14], length: [14, 26], mm: [2, 5] },
  crest2: { peakTick: [92, 112], peak: [1000, 1700], rise: [8, 14], fall: [14, 24] },
});

const R_ = FINAL_RANGES;
const span = ([a, b]) => `${a}-${b}`;
export const STRUCTURE_TEXT = [
  `The final is one 36-hour storm (${R_.ticks} ticks of 15 minutes).`,
  `The river runs at a base inflow of ${R_.baseInflow} per tick, then two crests come down it:`,
  `  crest 1 peaks between tick ${R_.crest1.peakTick[0]} and ${R_.crest1.peakTick[1]}, adding ${span(R_.crest1.peak)} per tick at its peak (rises over ${span(R_.crest1.rise)} ticks, falls over ${span(R_.crest1.fall)});`,
  `  heavy local rain follows: it starts ${span(R_.rain.startAfterCrest1)} ticks after crest 1 peaks, lasts ${span(R_.rain.length)} ticks, at ${span(R_.rain.mm)} mm per tick on every tile;`,
  `  crest 2 peaks between tick ${R_.crest2.peakTick[0]} and ${R_.crest2.peakTick[1]}, adding ${span(R_.crest2.peak)} per tick at its peak (rises over ${span(R_.crest2.rise)} ticks, falls over ${span(R_.crest2.fall)}).`,
  "Exact timing and sizes are hidden until the builds lock. The digest below commits to them now.",
];

// The practice storms are fully published. Each seat may run each one once.
export const PRACTICE = Object.freeze({
  "early-crest": {
    id: "early-crest",
    name: "Early crest",
    blurb: "One big river crest early (peak +1300 at tick 30), a little rain after it.",
    storm: { v: 1, ticks: STORM_TICKS, base: 160, crests: [{ peakTick: 30, peak: 1300, rise: 10, fall: 16 }], rain: [{ start: 48, length: 8, mm: 2 }] },
  },
  "long-rain": {
    id: "long-rain",
    name: "Prolonged local rain",
    blurb: "No crest: the river stays at base flow while 4 mm per tick falls for 30 ticks (from tick 20).",
    storm: { v: 1, ticks: STORM_TICKS, base: 160, crests: [], rain: [{ start: 20, length: 30, mm: 4 }] },
  },
  "double-crest": {
    id: "double-crest",
    name: "Double crest",
    blurb: "Crest +1000 at tick 36, 18 ticks of 3 mm rain from tick 46, crest +1400 at tick 100.",
    storm: {
      v: 1,
      ticks: STORM_TICKS,
      base: 160,
      crests: [
        { peakTick: 36, peak: 1000, rise: 10, fall: 16 },
        { peakTick: 100, peak: 1400, rise: 10, fall: 18 },
      ],
      rain: [{ start: 46, length: 18, mm: 3 }],
    },
  },
});

// 32-bit seeded PRNG (mulberry32). Integer math only.
function rng32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (t ^ (t >>> 14)) >>> 0;
  };
}

function pick(next, [lo, hi]) {
  return lo + (next() % (hi - lo + 1));
}

// Draw the final storm from a seed. The seed and the ranges are all it uses:
// it never sees a build.
export function makeFinalStorm(seed) {
  const next = rng32(seed);
  const R = FINAL_RANGES;
  const c1 = { peakTick: pick(next, R.crest1.peakTick), peak: pick(next, R.crest1.peak), rise: pick(next, R.crest1.rise), fall: pick(next, R.crest1.fall) };
  const rain = { start: c1.peakTick + pick(next, R.rain.startAfterCrest1), length: pick(next, R.rain.length), mm: pick(next, R.rain.mm) };
  const c2 = { peakTick: pick(next, R.crest2.peakTick), peak: pick(next, R.crest2.peak), rise: pick(next, R.crest2.rise), fall: pick(next, R.crest2.fall) };
  return { v: 1, ticks: R.ticks, base: R.baseInflow, crests: [c1, c2], rain: [rain] };
}

// Smoothstep bump in integers: rises 0 -> peak over `rise` ticks, falls back
// over `fall`. x²(3 − 2x) with x = k / n, scaled by peak, floored.
function bump(peak, k, n) {
  if (k <= 0) return 0;
  if (k >= n) return peak;
  return Math.floor((peak * k * k * (3 * n - 2 * k)) / (n * n * n));
}

export function inflowAt(storm, t) {
  let v = storm.base;
  for (const c of storm.crests) {
    const start = c.peakTick - c.rise;
    if (t >= start && t <= c.peakTick) v += bump(c.peak, t - start, c.rise);
    else if (t > c.peakTick && t < c.peakTick + c.fall) v += bump(c.peak, c.peakTick + c.fall - t, c.fall);
  }
  return v;
}

export function rainAt(storm, t) {
  let mm = 0;
  for (const r of storm.rain) if (t >= r.start && t < r.start + r.length) mm += r.mm;
  return mm;
}

export function stormSeries(storm) {
  const inflow = new Int32Array(storm.ticks);
  const rain = new Int32Array(storm.ticks);
  for (let t = 0; t < storm.ticks; t++) {
    inflow[t] = inflowAt(storm, t);
    rain[t] = rainAt(storm, t);
  }
  return { inflow, rain };
}

// When each crest "arrives": the first tick its added inflow passes a third of
// its peak. Used by the booth and the board; computed from the storm alone.
export function crestArrivals(storm) {
  return storm.crests.map((c, i) => {
    const start = c.peakTick - c.rise;
    for (let t = start; t <= c.peakTick; t++) if (bump(c.peak, t - start, c.rise) * 3 >= c.peak) return { crest: i + 1, tick: t, peakTick: c.peakTick, peak: c.peak };
    return { crest: i + 1, tick: c.peakTick, peakTick: c.peakTick, peak: c.peak };
  });
}

// Canonical JSON: sorted keys, no whitespace. The commitment digest is the
// SHA-256 of canonical({ storm, seed, nonce }).
export function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

export function describeStorm(storm) {
  const arr = crestArrivals(storm);
  const parts = storm.crests.map((c, i) => `crest ${i + 1}: +${c.peak} at tick ${c.peakTick} (arrives ~tick ${arr[i].tick})`);
  for (const r of storm.rain) parts.push(`rain: ${r.mm} mm/tick for ${r.length} ticks from tick ${r.start}`);
  return parts.join("; ");
}
