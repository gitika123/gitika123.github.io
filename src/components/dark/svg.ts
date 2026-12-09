// Tiny SMIL helpers for the looping pattern animations. All times are in seconds within one loop of `dur`.
const E = 0.05;
const k = (n: number) => +n.toFixed(4);

/** Opacity animation: visible during [a, b], hidden otherwise. */
export function vis(dur: number, a: number, b: number): string {
  const A = Math.max(a, 0.01) / dur, B = Math.min(b, dur - 0.1) / dur, e = E / dur;
  return `<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${k(A)};${k(A + e)};${k(B)};${k(B + e)};1" dur="${dur}s" repeatCount="indefinite"/>`;
}

/** Move along `path` between a and b, then rest at the end until the loop restarts. */
export function move(dur: number, a: number, b: number, path: string): string {
  const A = Math.max(a, 0.01) / dur, B = Math.min(b, dur - 0.1) / dur;
  return `<animateMotion dur="${dur}s" repeatCount="indefinite" path="${path}" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;${k(A)};${k(B)};1"/>`;
}

/** A packet that appears at a, travels until b and disappears at `until` (default b). */
export function pkt(dur: number, a: number, b: number, path: string, cls = '', until?: number): string {
  return `<circle class="pk ${cls}" r="3.2" cx="0" cy="0" opacity="0">${move(dur, a, b, path)}${vis(dur, a, until ?? b)}</circle>`;
}

/** Discrete attribute changes: base value, with [a, b, value] segments applied. */
export function swap(dur: number, attr: string, base: string, segs: [number, number, string][]): string {
  const vals: string[] = [base], times: number[] = [0];
  for (const [a, b, v] of segs) {
    vals.push(v, base); times.push(k(a / dur), k(b / dur));
  }
  return `<animate attributeName="${attr}" values="${vals.join(';')}" keyTimes="${times.join(';')}" calcMode="discrete" dur="${dur}s" repeatCount="indefinite"/>`;
}

/** Bar whose height loops through `vals`, anchored at `base`. */
export function bar(x: number, w: number, base: number, vals: number[], dur: number, delay = 0, cls = 'br'): string {
  const ys = vals.map((v) => base - v).join(';');
  const hs = vals.join(';');
  const kt = vals.map((_, i) => k(i / (vals.length - 1))).join(';');
  const b = `begin="${-delay}s"`;
  return `<rect class="${cls}" x="${x}" width="${w}" rx="1.5" y="${base - vals[0]}" height="${vals[0]}"><animate attributeName="height" values="${hs}" keyTimes="${kt}" dur="${dur}s" ${b} repeatCount="indefinite"/><animate attributeName="y" values="${ys}" keyTimes="${kt}" dur="${dur}s" ${b} repeatCount="indefinite"/></rect>`;
}

/** Continuous looping dot along a path (for ambient flow). */
export function flow(path: string, dur: number, begin: number, cls = ''): string {
  return `<circle class="pk ${cls}" r="2.6" cx="0" cy="0"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></circle>`;
}

const open = (still: number) => `<svg class="anim" viewBox="0 0 320 190" data-still="${still}" aria-hidden="true" focusable="false">`;
const box = (x: number, y: number, w: number, h: number, label: string, extra = '', cls = '') =>
  `<rect class="bx ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7">${extra}</rect><text class="tt" x="${x + w / 2}" y="${y + h / 2 + 3}" text-anchor="middle">${label}</text>`;
const ln = (d: string, cls = '') => `<path class="ln ${cls}" d="${d}" fill="none"/>`;
const tx = (x: number, y: number, t: string, anim = '', cls = 't', anchor = 'middle') =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}${anim}</text>`;
/** Text that is only visible during [a, b]. */
const vtx = (x: number, y: number, t: string, cls: string, dur: number, a: number, b: number, anchor = 'middle') =>
  `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}" opacity="0">${t}${vis(dur, a, b)}</text>`;
const GRN = '#34d399', RED = '#fb7185', AMB = '#fbbf24', VIO = '#a78bfa';

export function outbox(still: number): string {
  const D = 8, s2d = 'M68 90 L105 90', d2a = 'M205 90 L244 90';
  const fills = [2.6, 4.0, 4.8, 5.6], drains = [6.0, 6.4, 6.8, 7.2];
  let o = open(still);
  o += ln('M68 90 L105 90') + ln('M205 90 L244 90');
  o += box(10, 70, 58, 40, 'submit');
  o += `<rect class="bx" x="105" y="28" width="100" height="134" rx="9"/>` + tx(155, 46, 'PostgreSQL', '', 'tt');
  o += `<rect class="bx2" x="116" y="56" width="78" height="18" rx="4"/>` + tx(155, 68, 'orders row');
  o += tx(155, 96, 'outbox', '', 't');
  fills.forEach((f, i) => { o += `<rect class="slot" x="${117 + i * 19}" y="104" width="15" height="24" rx="3" opacity="0">${vis(D, f, drains[i])}</rect>`; });
  o += `<rect class="bx" x="244" y="68" width="72" height="44" rx="7" stroke="${GRN}">${swap(D, 'stroke', GRN, [[2.2, 5.8, RED]])}</rect>`;
  o += tx(280, 87, '3rd-party', '', 'tt') + tx(280, 99, 'API', '', 'tt');
  o += vtx(280, 128, 'online', 'tg', D, 0.01, 2.2) + vtx(280, 128, 'online', 'tg', D, 5.8, 7.9) + vtx(280, 128, 'outage', 'tr', D, 2.2, 5.8);
  [0.2, 2.0, 3.4, 4.2, 5.0].forEach((t) => { o += pkt(D, t, t + 0.6, s2d); });
  o += pkt(D, 0.9, 1.5, d2a, 'g');
  [5.9, 6.3, 6.7, 7.1].forEach((t) => { o += pkt(D, t, t + 0.6, d2a, 'g'); });
  o += tx(160, 180, 'submissions never wait on the API', '', 't');
  return o + '</svg>';
}

export function locks(still: number): string {
  const D = 6;
  const pa = 'M60 45 L100 80', pb = 'M60 145 L100 110', po1 = 'M200 80 L250 45', po2 = 'M200 110 L250 145';
  let o = open(still);
  o += ln(pa) + ln(pb) + ln(po1) + ln(po2);
  o += box(8, 30, 52, 30, 'claim A') + box(8, 130, 52, 30, 'claim B');
  o += `<rect class="bx" x="100" y="55" width="100" height="80" rx="9">${swap(D, 'stroke', 'rgba(255,255,255,.18)', [[1.4, 3.4, VIO]])}</rect>`;
  o += tx(150, 74, 'giveaway row', '', 'tt');
  o += vtx(150, 104, 'locked by A', 'tv', D, 1.4, 3.4) + vtx(150, 104, 'released', 'tg', D, 3.4, 5.4);
  o += `<rect class="bx" x="250" y="30" width="62" height="30" rx="7" stroke="${GRN}"/>` + tx(281, 49, 'claimed', '', 'tg');
  o += `<rect class="bx" x="250" y="130" width="62" height="30" rx="7" stroke="${RED}"/>` + tx(281, 149, 'rejected', '', 'tr');
  o += pkt(D, 0.4, 1.4, pa);
  o += pkt(D, 0.9, 1.9, pb, 'a', 3.6);
  o += pkt(D, 3.4, 4.4, po1, 'g');
  o += pkt(D, 3.6, 4.6, po2, 'r');
  o += tx(160, 182, 'one winner, the rest see "already claimed"', '', 't');
  return o + '</svg>';
}

export function breaker(still: number): string {
  const D = 8, full = 'M64 95 L256 95';
  let o = open(still);
  o += ln('M64 95 L112 95') + ln('M208 95 L256 95');
  o += box(8, 75, 56, 40, 'request');
  o += `<rect class="bx" x="112" y="55" width="96" height="80" rx="9" stroke="${GRN}">${swap(D, 'stroke', GRN, [[2.5, 5.5, RED], [5.5, 7.9, AMB]])}</rect>`;
  o += tx(160, 74, 'breaker', '', 'tt');
  const state = (t: string, a: number, b: number, c: string) => vtx(160, 108, t, c, D, a, b);
  o += state('CLOSED', 0.01, 2.5, 'tg') + state('OPEN', 2.5, 5.5, 'tr') + state('HALF-OPEN', 5.5, 7.9, 'ta');
  o += `<rect class="bx" x="256" y="75" width="58" height="40" rx="7" stroke="${GRN}">${swap(D, 'stroke', GRN, [[1.0, 2.5, RED]])}</rect>` + tx(285, 99, 'service', '', 'tt');
  o += pkt(D, 0.2, 1.0, full);
  o += pkt(D, 1.0, 1.7, full, 'r') + pkt(D, 1.7, 2.4, full, 'a');
  o += vtx(160, 160, 'retry with backoff', 'ta', D, 1.0, 2.5);
  o += pkt(D, 3.0, 3.45, 'M64 95 L108 95', 'r') + pkt(D, 4.2, 4.65, 'M64 95 L108 95', 'r');
  o += vtx(160, 160, 'fail fast', 'tr', D, 2.8, 5.4);
  o += pkt(D, 5.8, 6.7, full, 'v');
  o += vtx(160, 160, 'one probe', 'tv', D, 5.6, 7.0);
  return o + '</svg>';
}

export function burst(still: number): string {
  const D = 4, base = 124;
  const left = [[10, 62, 14, 70, 10], [16, 24, 70, 12, 16], [60, 12, 20, 64, 60], [8, 70, 10, 30, 8], [30, 16, 66, 20, 30], [66, 10, 24, 58, 66], [12, 54, 12, 66, 12], [22, 20, 60, 14, 22]];
  let o = open(still);
  o += tx(160, 20, '1,000+ events/sec', '', 'tt');
  left.forEach((v, i) => { o += bar(12 + i * 13, 9, base, v, D, i * 0.37, 'br v'); });
  o += tx(60, 146, 'bursty in', '', 't');
  o += `<rect class="bx" x="128" y="52" width="64" height="86" rx="9"/>` + tx(160, 68, 'Kafka', '', 'tt');
  o += bar(138, 44, 130, [8, 44, 14, 50, 8], D, 0, 'qf');
  o += ln('M104 95 L128 95') + ln('M192 95 L216 95');
  [0, 0.4, 0.8].forEach((b) => { o += flow('M104 95 L128 95', 1.2, b) + flow('M192 95 L216 95', 1.2, b + 0.3, 'g'); });
  for (let i = 0; i < 8; i++) o += bar(220 + i * 12, 8, base, [36, 38, 36, 34, 36], 3, i * 0.3, 'br g');
  o += tx(268, 146, 'steady out', '', 't');
  o += tx(160, 180, 'bursts absorbed, consumers keep their pace', '', 't');
  return o + '</svg>';
}

export function pushdown(still: number): string {
  const D = 6;
  const trk = (y: number) => `<rect class="trk" x="10" y="${y}" width="300" height="6" rx="3"/>`;
  let o = open(still);
  o += tx(10, 20, 'filter in the app', '', 't', 'start');
  o += box(10, 28, 62, 30, 'rows') + box(248, 28, 62, 30, 'app');
  o += ln('M72 43 L248 43');
  for (let i = 0; i < 7; i++) o += flow('M72 43 L248 43', 1.4, i * 0.2);
  o += trk(70) + `<rect class="fill r" x="10" y="70" height="6" rx="3" width="0"><animate attributeName="width" values="0;300;300;0" keyTimes="0;0.8;0.95;1" dur="${D}s" repeatCount="indefinite"/></rect>`;
  o += tx(10, 92, 'latency, baseline', '', 't', 'start');
  o += tx(10, 116, 'filter + aggregate in ClickHouse SQL', '', 't', 'start');
  o += box(10, 124, 62, 30, 'ClickHouse') + box(248, 124, 62, 30, 'app');
  o += ln('M72 139 L248 139');
  [0, 0.7].forEach((b) => { o += flow('M72 139 L248 139', 1.4, b, 'g'); });
  o += trk(166) + `<rect class="fill g" x="10" y="166" height="6" rx="3" width="0"><animate attributeName="width" values="0;90;90;0" keyTimes="0;0.25;0.95;1" dur="${D}s" repeatCount="indefinite"/></rect>`;
  o += vtx(108, 184, '70% less latency', 'tg', D, 1.6, 5.7, 'start');
  return o + '</svg>';
}

export function hybrid(still: number): string {
  const D = 5;
  let o = open(still);
  const p = ['M58 95 L110 45', 'M58 95 L92 138', 'M180 45 L212 90', 'M202 145 L212 100', 'M262 95 L272 95'];
  p.forEach((d) => { o += ln(d); });
  o += box(6, 80, 52, 30, 'query');
  o += box(110, 30, 70, 30, 'BM25') + box(92, 130, 110, 30, 'FAISS / pgvector');
  o += box(212, 80, 50, 30, 'merge', '', 'm');
  [0, 0.5].forEach((b) => { o += flow(p[0], 1.1, b) + flow(p[1], 1.1, b); o += flow(p[2], 1.1, b + 0.9, 'v') + flow(p[3], 1.1, b + 0.9, 'v'); o += flow(p[4], 0.7, b + 1.8, 'g'); });
  [0, 1, 2].forEach((i) => { o += `<rect class="res" x="272" y="${72 + i * 14}" width="${42 - i * 8}" height="9" rx="2"><animate attributeName="opacity" values=".3;1;.3" dur="${D}s" begin="${-i * 0.4}s" repeatCount="indefinite"/></rect>`; });
  o += tx(293, 124, 'top-k', '', 't');
  o += tx(160, 182, 'keyword and vector search, one ranked list', '', 't');
  return o + '</svg>';
}
