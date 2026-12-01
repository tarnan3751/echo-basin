// The picture on the History page: two pages of Amos Halloran's 1887 field notebook, open in the case in the lodge
// lobby, with the case's printed label beside it. Printed matter, like the other information graphics: the same
// paper sheet, ruled border, head and rule, and the two faces of the page for everything the park printed.
//
// The notebook is a surveyor's field book of the period. The left-hand page (41) is ruled in faint blue with a red
// double rule down it, for the day's traverse along the shore: station, bearing, distance in chains, remarks. The
// right-hand page (42) is squared for sketching, with the red line down its middle that such books have. Halloran's
// hand is iron gall ink gone brown, set in the site's handwriting face (the italic serif of the notes on the memo and
// the survey sheet), here with its wonky letterforms on, since it is a different hand from Sam's or June's. The paper
// is yellowed, darker toward the edges, with foxing, and shadowed into the gutter where the pages bow.
//
// On page 42 is his pen sketch: a section from the bluff he stood on (a surveyor's station mark at its top) across a
// hollow and up the slope below the meadows, which rises in four steps. The faces of the steps are the four cliffs,
// hatched as rock, lettered A to D above, with the time of each return written under the ground beneath it. Ruled
// dashed lines run from the station to each face. Little pen firs stand on the treads. The cliffs are drawn at their
// real distances, 600 to 3,000 ft out, to one scale. Under the sketch, seven lines of his notes.
//
// By stage. Halloran's pages never change: four cliffs, four times, at every stage. What changes is the case:
//   2  June's slip: a torn scrap of lined paper in pencil, tucked against the label.
//   3  a typed strip pasted over the label's last line.
//   4  "On display in the lodge lobby." struck through in pen, with the new place written under it.
// The stages come from the copy (historyPage.pic in src/content/history.mjs), as do all the words on the picture.
// Nothing else is ever drawn.
//
// Two layouts: the whole spread with the label beside it, at 900 wide; and on a phone, page 42 alone (with the edge of
// page 41 at the gutter) and the label under it, so his hand can be read at the size it is written.
import * as L from './lib.mjs';
import { T, twoLayouts, sheet, tooth, rule, PAPER, INK, INK2 } from './infokit.mjs';
import { historyPage } from './content/history.mjs';
const { f, mix, from, grain, GR, GL, linGrad } = L;

const PIC = historyPage.pic, LC = PIC.labelCard;
const word = v => Array.isArray(v) ? v[0] : v, altsOf = v => Array.isArray(v) ? v[1] : {};
const firstAt = v => Math.min(...Object.keys(altsOf(v)).map(Number));
const at = v => altsOf(v)[firstAt(v)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const NB = '#EEE0BC', NB_EDGE = '#D9C397', IRON = '#3E2A1C', BLUE = '#7E9DB4', RED = '#C0675A', FOX = '#A97B48';
const COVER = '#4A3226', CARD = '#FBF8EE', SLIP = '#F8F5EA', PENCIL = mix(INK, PAPER, 0.22), BIC = '#27386E';
const PW = 300, PH = 440, TAU = Math.PI * 2;

// ---------- pen ----------
// A pen line is a ribbon whose width follows the pressure of the nib, written as one filled outline.
function ribbon(pts, w){
  const n = pts.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = Math.max(0.18, w(i / (n - 1)) / 2);
    A.push([pts[i][0] - dy / d * h, pts[i][1] + dx / d * h]); B.push([pts[i][0] + dy / d * h, pts[i][1] - dx / d * h]);
  }
  return 'M' + [...A, ...B.reverse()].map(([x, y]) => `${f(x)},${f(y)}`).join(' ') + 'Z';
}
const pressure = (r, wmax, inn = 0.1, out = 0.25) => { const ph = r(0, TAU), q = r(3, 8); return t => wmax * Math.pow(Math.min(1, t / inn), 0.5) * Math.pow(Math.min(1, (1 - t) / out), 0.6) * (0.78 + 0.22 * Math.sin(t * q + ph)); };
// a stroke through points, with a little tremor of the hand between them
function line(pts, r, { w = 1.3, inn, out, jit = 0.25, step = 3 } = {}){
  const dense = [];
  for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], m = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < m; k++) { const t = k / m, j = dense.length ? jit : 0; dense.push([ax + (bx - ax) * t + r(-j, j), ay + (by - ay) * t + r(-j, j)]); } }
  dense.push(pts[pts.length - 1]);
  return ribbon(dense, pressure(r, w, inn, out));
}

// ---------- lettering ----------
// Halloran's hand: the site's handwriting face, wonky, in brown ink. June's is the same face in pencil, as Sam's is.
function hand(x, y, s, o = {}){
  const { size = 14, rot = 0, fill = IRON, anchor, wght = 430, wonk = 1, opacity, fit } = o;
  return `<text x="${f(x)}" y="${f(y)}"${anchor ? ` text-anchor="${anchor}"` : ''} font-family="Fraunces, serif" font-style="italic" font-weight="${wght}" style="font-variation-settings:'SOFT' 100,'WONK' ${wonk},'opsz' ${Math.round(size * 1.4)}" font-size="${size}" fill="${fill}"`
    + (fit ? ` textLength="${f(fit)}" lengthAdjust="spacingAndGlyphs"` : '') + (opacity ? ` opacity="${opacity}"` : '') + (rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : '') + `>${esc(s)}</text>`;
}
const typed = (x, y, s, size) => `<text x="${f(x)}" y="${f(y)}" font-family="'Special Elite', monospace" font-size="${size}" fill="${INK}">${esc(s)}</text>`;
const wrap = max => s => { const out = []; let ln = ''; for (const w of s.split(' ')) { if (ln && ln.length + 1 + w.length > max) { out.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w; } if (ln) out.push(ln); return out; };
const P0 = (o = {}) => ({ cls: false, ...o });

// ---------- a page of the notebook ----------
// The page's outline: its outer edge straight, its top and bottom bowing down a little into the gutter. side is 1 for
// the right-hand page (it runs right from the gutter) and -1 for the left.
const pageShape = (gx, y0, side) => {
  const ox = gx + side * PW;
  return `M${f(gx)},${f(y0 + 5)} C${f(gx + side * 40)},${f(y0 + 0.5)} ${f(gx + side * 120)},${f(y0)} ${f(ox)},${f(y0)} L${f(ox)},${f(y0 + PH)} C${f(gx + side * 120)},${f(y0 + PH)} ${f(gx + side * 40)},${f(y0 + PH - 0.5)} ${f(gx)},${f(y0 + PH - 3)}Z`;
};
function paper(gx, y0, side, seed){
  const r = L.source(seed), ox = gx + side * PW, cx = gx + side * PW / 2, o = [];
  const sh = pageShape(gx, y0, side), cp = L.clip(sh);
  o.push(`<path d="${sh}" fill="${NB}"/>`);
  o.push(`<g clip-path="url(#${cp})">`);
  // yellowing toward the edges, the shadow into the gutter, and the foxing
  o.push(grain(Math.min(gx, ox), y0, PW, PH, GR(cx, y0 + PH / 2, PW * 0.95, [[0, 0], [0.5, 0.04], [0.8, 0.16], [1, 0.42]]), FOX, { seed }));
  const g = linGrad(gx, 0, gx + side * 46, 0, [[0, '#5B4630', 0.32], [0.35, '#5B4630', 0.1], [1, '#5B4630', 0]]);
  o.push(`<rect x="${f(Math.min(gx, gx + side * 46))}" y="${f(y0)}" width="46" height="${PH}" fill="url(#${g})"/>`);
  let spots = ''; for (let i = 0; i < 26; i++) { const edge = r() < 0.6, x = edge ? (r() < 0.5 ? r(4, 40) : r(PW - 40, PW - 4)) : r(20, PW - 20), y = edge ? r(6, PH - 6) : (r() < 0.5 ? r(4, 46) : r(PH - 46, PH - 4)), rr = r(0.6, i % 7 ? 2.2 : 4.2);
    spots += `<circle cx="${f(gx + side * x)}" cy="${f(y0 + y)}" r="${f(rr)}" opacity="${f(r(0.18, 0.42) * 100) / 100}"/>`; }
  o.push(`<g fill="${FOX}">${spots}</g>`);
  return { sh, open: o.join(''), close: '</g>' };
}
// the edges of the pages under this one, along its outer side, top and bottom
const stack = (gx, y0, side) => { const ox = gx + side * PW; let d = ''; for (let i = 1; i <= 3; i++) d += `M${f(gx + side * 60)},${f(y0 - i * 1.3)} L${f(ox + side * i * 1.3)},${f(y0 - i * 1.3)} L${f(ox + side * i * 1.3)},${f(y0 + PH + i * 1.3)} L${f(gx + side * 60)},${f(y0 + PH + i * 1.3)} `;
  return `<path d="${d}" fill="none" stroke="${NB_EDGE}" stroke-width="1.1"/>`; };

// Page 41: the traverse along the north shore the day before. Ruled lines, the red double rule, columns.
function page41(gx, y0, seed){
  const x0 = gx - PW, X = x => x0 + x, Y = y => y0 + y, pp = paper(gx, y0, -1, seed), o = [pp.open], r = L.source(seed + 3);
  let rules = ''; for (let y = 54; y < PH - 12; y += 21) rules += `M${f(X(8))},${f(Y(y))} H${f(X(PW - 6))} `;
  o.push(`<path d="${rules}" stroke="${BLUE}" stroke-width="0.7" opacity="0.55" fill="none"/>`);
  o.push(`<path d="M${f(X(56))},${f(Y(30))} V${f(Y(PH - 8))} M${f(X(59))},${f(Y(30))} V${f(Y(PH - 8))}" stroke="${RED}" stroke-width="0.8" opacity="0.6" fill="none"/>`);
  o.push(`<path d="M${f(X(132))},${f(Y(30))} V${f(Y(PH - 8))} M${f(X(176))},${f(Y(30))} V${f(Y(PH - 8))}" stroke="${BLUE}" stroke-width="0.7" opacity="0.5" fill="none"/>`);
  o.push(hand(X(22), Y(30), PIC.page41, { size: 14 }));
  const cols = [22, 64, 138, 182];
  PIC.head41.forEach((h, i) => { if (h) o.push(hand(X(cols[i]), Y(49), h, { size: 13, wght: 520 })); });
  PIC.rows41.forEach((row, j) => row.forEach((s, i) => { if (s) o.push(hand(X(cols[i] + r(-1, 1)), Y(70 + j * 21) + r(-0.6, 0.6), s, { size: i === 3 ? 12.5 : 13, rot: r(-1, 0.6) })); }));
  PIC.note41.forEach((s, i) => o.push(hand(X(22), Y(259 + i * 21), s, { size: 13.5, rot: -0.6 })));
  o.push(pp.close);
  return o.join('');
}

// Page 42: the sketch and the notes under it. Coordinates are the page's own, from its top left corner.
// The section: the bluff at the left with the station on top, a hollow, then the slope in four steps up to the
// meadow. The faces stand at 46, 97, 159 and 227 units out from the station: 600, 1,300, 2,100 and 3,000 ft at
// 0.076 units to the foot.
const STA = [34, 138];
const FACES = [600, 1300, 2100, 3000].map(d => STA[0] + d * 0.0758);
const STEP = [[167, 147], [143, 119], [115, 91], [85, 55]];      // each face's foot and top, the sight line clear of the ground
const SKETCH = 28;                                                // the sketch's drop below the top of the page
function page42(gx, y0, seed){
  const X = x => gx + x, pp = paper(gx, y0, 1, seed), o = [pp.open], r = L.source(seed + 5);
  let Y = y => y0 + y;
  // the squared ruling and the red line down the middle
  let sq = ''; for (let x = 12; x < PW - 4; x += 12) sq += `M${f(X(x))},${f(Y(8))} V${f(Y(PH - 8))} `; for (let y = 12; y < PH - 4; y += 12) sq += `M${f(X(6))},${f(Y(y))} H${f(X(PW - 6))} `;
  o.push(`<path d="${sq}" stroke="${BLUE}" stroke-width="0.5" opacity="0.32" fill="none"/><path d="M${f(X(150))},${f(Y(8))} V${f(Y(PH - 8))}" stroke="${RED}" stroke-width="0.8" opacity="0.5"/>`);
  o.push(hand(X(PW - 20), Y(30), PIC.page42, { size: 14, anchor: 'end' }) + hand(X(18), Y(30), PIC.date42, { size: 14, rot: -0.8 }));

  // the ground: bluff, hollow, and the four steps, set a little way under the date
  Y = y => y0 + SKETCH + y;
  const prof = [[10, 151], [20, 141], [STA[0], STA[1]], [44, 142], [52, 150], [61, 161], [71, 166]];
  FACES.forEach((x, i) => { const [foot, top] = STEP[i], nx = i < 3 ? FACES[i + 1] : 290; prof.push([x - 1, foot + 0.5], [x + 1.6, top]);
    if (i < 3) { const ny = STEP[i + 1][0]; prof.push([x + (nx - x) * 0.35, top - (top - ny) * 0.2 + r(-1, 1)], [x + (nx - x) * 0.7, top - (top - ny) * 0.55 + r(-1, 1)], [nx - 3, ny + 0.5]); }
    else prof.push([x + 8, top - 1.5], [nx, top - 3.5]); });
  let ink = '';
  // the ground line in three goes, the way a pen is lifted
  const cut = [0, 7, 15, prof.length - 1];
  for (let k = 1; k < cut.length; k++) ink += line(prof.slice(cut[k - 1], cut[k] + 1).map(([x, y]) => [X(x), Y(y)]), r, { w: 1.5, inn: 0.04, out: 0.08 });
  // the faces, gone over again and hatched as rock
  FACES.forEach((x, i) => { const [foot, top] = STEP[i];
    ink += line([[X(x - 0.6), Y(foot)], [X(x + 1.8), Y(top + 1)]], r, { w: 2, inn: 0.05, out: 0.1 });
    for (let k = 0; k < 4 + i; k++) { const hx = x + 3 + k * 2.3 + r(-0.4, 0.4), a = top + 2 + r(0, 4), b = foot - 2 - r(0, 6); if (b - a > 4) ink += line([[X(hx), Y(a)], [X(hx - 0.5), Y(b)]], r, { w: 0.8, step: 4 }); }
    // the ledge's under-shading along the tread just past the top
    for (let k = 0; k < 3; k++) ink += line([[X(x + 4 + k * 3), Y(top + 3 + k * 0.5)], [X(x + 8 + k * 3), Y(top + 8)]], r, { w: 0.6, step: 3 }); });
  // the ground in section: short strokes hatched under the line
  for (let i = 1; i < prof.length; i++) { const [ax, ay] = prof[i - 1], [bx, by] = prof[i], len = Math.hypot(bx - ax, by - ay); if (Math.abs(bx - ax) < 3) continue;
    for (let s = r(0, 4); s < len; s += r(5, 7)) { const t = s / len, x = ax + (bx - ax) * t, y = ay + (by - ay) * t + 2.2; ink += line([[X(x), Y(y)], [X(x - 4.5), Y(y + 5.5)]], r, { w: 0.6, step: 7 }); } }
  // firs on the treads and the slope, none on the meadow
  const fir = (x, y, h) => { let d = line([[X(x), Y(y)], [X(x + r(-0.3, 0.3)), Y(y - h)]], r, { w: 0.9, step: 4 }); for (let k = 1; k <= Math.round(h / 3); k++) { const yy = y - h + k * 2.8, s = 1.2 + k * 0.95; d += line([[X(x), Y(yy - 1.4)], [X(x - s), Y(yy + 0.8)]], r, { w: 0.7, step: 6 }) + line([[X(x), Y(yy - 1.4)], [X(x + s), Y(yy + 0.6)]], r, { w: 0.7, step: 6 }); } return d; };
  const yOn = x => { for (let i = 1; i < prof.length; i++) if (prof[i][0] >= x) { const [ax, ay] = prof[i - 1], [bx, by] = prof[i]; return ay + (by - ay) * (x - ax) / (bx - ax || 1); } return prof[prof.length - 1][1]; };
  for (const x of [14, 49, 57, 65, 92, 104, 117, 143, 152, 166, 179, 206, 218, 233, 246]) ink += fir(x + r(-1.5, 1.5), yOn(x) + 0.8, r(9, 15));
  // the station: a triangle on the bluff with a dot in it
  ink += line([[X(STA[0] - 4.5), Y(STA[1] - 2)], [X(STA[0]), Y(STA[1] - 10)], [X(STA[0] + 4.5), Y(STA[1] - 2)], [X(STA[0] - 4.5), Y(STA[1] - 2)]], r, { w: 1, step: 3, inn: 0.02, out: 0.04 });
  o.push(`<path d="${ink}" fill="${IRON}" opacity="0.92"/><circle cx="${f(X(STA[0]))}" cy="${f(Y(STA[1] - 5))}" r="0.9" fill="${IRON}"/>`);
  // the rays, ruled and dashed, from the station to each face
  o.push(`<path d="${FACES.map((x, i) => `M${f(X(STA[0] + 5))},${f(Y(STA[1] - 8))} L${f(X(x - 2))},${f(Y((STEP[i][0] + STEP[i][1]) / 2))}`).join(' ')}" stroke="${IRON}" stroke-width="0.75" stroke-dasharray="3 2.4" opacity="0.75" fill="none"/>`);
  // the letters over the faces, the times under the ground beneath them
  FACES.forEach((x, i) => { const [foot, top] = STEP[i];
    o.push(hand(X(x - 7), Y(top - 5), PIC.cliffs[i], { size: 15, wght: 560, anchor: 'middle' }) + hand(X(x + (i ? 3 : 8)), Y(foot + 19), PIC.times[i], { size: 12.5, anchor: 'middle', rot: -2 })); });
  o.push(hand(X(STA[0] - 6), Y(STA[1] - 16), PIC.station, { size: 12.5, anchor: 'end' }));
  o.push(hand(X(289), Y(27), PIC.meadow, { size: 13, anchor: 'end', rot: -2 }));
  o.push(hand(X(18), Y(212), PIC.looking, { size: 12.5, rot: -1 }));
  // the notes under the sketch
  PIC.lines42.forEach((s, i) => o.push(hand(X(18 + r(-1, 1)), Y(258 + i * 21.5), s, { size: 14.2, rot: -0.5 + r(-0.3, 0.3), opacity: i > 4 ? 0.9 : undefined })));
  o.push(pp.close);
  return o.join('');
}

// The open notebook: the cover showing round the pages, the page edges, and a shadow under it all. left: whether page
// 41 is drawn whole (the wide layout) or only to `keep` units from the gutter (the phone layout).
function notebook(gx, y0, seed, keep){
  const o = [], x0 = keep ? gx - keep : gx - PW;
  o.push(`<rect x="${f(x0 - 6 + 5)}" y="${f(y0 - 6 + 7)}" width="${f(gx + PW - x0 + 12)}" height="${PH + 12}" rx="7" fill="${INK}" opacity="0.14"/>`);
  o.push(`<rect x="${f(x0 - 6)}" y="${f(y0 - 6)}" width="${f(gx + PW - x0 + 12)}" height="${PH + 12}" rx="6" fill="${COVER}"/>`);
  o.push(`<rect x="${f(x0 - 3)}" y="${f(y0 - 3)}" width="${f(gx + PW - x0 + 6)}" height="${PH + 6}" rx="4" fill="none" stroke="${mix(COVER, PAPER, 0.25)}" stroke-width="0.8"/>`);
  let left = stack(gx, y0, -1) + page41(gx, y0, seed);
  if (keep) { const c = L.clipRect(x0, y0 - 8, gx - x0 + 1, PH + 16); left = `<g clip-path="url(#${c})">${left}</g>`; }
  o.push(left, stack(gx, y0, 1), page42(gx, y0, seed + 20));
  o.push(`<path d="M${f(gx)},${f(y0 + 5)} V${f(y0 + PH - 3)}" stroke="#3A2A1C" stroke-width="0.9" opacity="0.5"/>`);
  return o.join('');
}

// ---------- the case label ----------
// Printed on card: the title, what it is, what it says, the cliffs by today's names, the line about Echo Point, and
// where it came from and where it is. Returns the drawing and where the staged things go.
function label(x, y, w, c){
  const o = [], pad = 14, tx = x + pad, tw = w - pad * 2;
  let yy = y + pad + 13;
  const put = s => { o.push(s); };
  wrap(c.titleMax)(LC.title).forEach(s => { put(T(tx, yy, s, P0({ font: 'serif', size: 15.5 }))); yy += 19; });
  yy += 2; put(T(tx, yy, LC.meta, P0({ size: 12, weight: 600, fill: INK2 }))); yy += 9;
  put(rule(tx, yy, tx + tw, yy, { w: 0.7, opacity: 0.5 })); yy += 19;
  wrap(c.bodyMax)(LC.body).forEach(s => { put(T(tx, yy, s, P0({ size: 13, weight: 500 }))); yy += 17.5; });
  yy += 7;
  LC.key.forEach(([k, v], i) => { const kx = tx + (c.keyCols === 2 ? (i % 2) * tw * c.keySplit : 0), ky = yy + (c.keyCols === 2 ? Math.floor(i / 2) : i) * 18;
    put(T(kx, ky, k, P0({ size: 13, weight: 700 })) + T(kx + 16, ky, v, P0({ size: 13, weight: 500 }))); });
  yy += (c.keyCols === 2 ? 2 : 4) * 18 + 6;
  const lastLines = wrap(c.bodyMax)(LC.last), lastY = yy;
  lastLines.forEach(s => { put(T(tx, yy, s, P0({ size: 13, weight: 500 }))); yy += 17.5; });
  yy += 4; put(rule(tx, yy, tx + tw, yy, { w: 0.7, opacity: 0.5 })); yy += 17;
  put(T(tx, yy, LC.credit, P0({ size: 12, weight: 600, fill: INK2 }))); yy += 16;
  const whereY = yy, whereW = LC.where.length * 5.75;
  put(T(tx, yy, LC.where, P0({ size: 12, weight: 600, fill: INK2 }))); yy += c.room;
  const h = yy - y + 4;
  const card = `<rect x="${f(x + 2)}" y="${f(y + 3)}" width="${w}" height="${f(h)}" fill="${INK}" opacity="0.12"/><rect x="${x}" y="${y}" width="${w}" height="${f(h)}" fill="${CARD}" stroke="${INK2}" stroke-width="0.8"/>`;
  return { svg: card + o.join(''), h, tx, tw, lastY, lastN: lastLines.length, whereY, whereW };
}

// ---------- the sheet ----------
function draw(c, seed){
  const { W, H, m } = c, RX = W - m, o = [sheet(W, H)];
  if (c.wide) o.push(T(m, c.titleY, PIC.title, P0({ font: 'serif', size: c.title })) + T(RX, c.titleY - 2, PIC.sub, P0({ anchor: 'end', size: 14, fill: INK2 })));
  else o.push(T(m, c.titleY, PIC.title, P0({ font: 'serif', size: c.title })) + T(m, c.subY, PIC.sub, P0({ size: 13.5, fill: INK2 })));
  o.push(rule(m, c.ruleY, RX, c.ruleY));
  o.push(notebook(c.gx, c.ny, seed, c.keep));

  const lb = label(c.lx, c.ly, c.lw, c);
  o.push(lb.svg);
  const pr = L.source(seed + 60);

  // 2: June's slip, torn from her notebook, tucked against the label (under its foot, where there is room for it
  // there). Her initials and the date go at the end of the last line.
  { const v = PIC.slip, n = firstAt(v), [sx, sy, sw, rot] = c.slip, ls = wrap(c.slipMax)(at(v)), sh = 24 + ls.length * 18;
    let top = `M0,0`; for (let x = 0; x <= sw; x += 7) top += ` L${f(x)},${f(pr(-1.6, 1.6))}`;
    const shape = `${top} L${sw},${sh} L0,${f(sh)}Z`;
    let rl = ''; for (let yy = 22; yy < sh - 2; yy += 18) rl += `M3,${yy + 4} H${sw - 3} `;
    const words = ls.map((s, i) => hand(12, 22 + i * 18, s, { size: 14.5, fill: PENCIL, wght: 500, wonk: 0 })).join('')
      + hand(sw - 10, 22 + (ls.length - 1) * 18, at(PIC.slipSign), { size: 13, fill: PENCIL, wght: 500, wonk: 0, anchor: 'end' });
    const slip = from(n, `<g transform="translate(${sx},${sy}) rotate(${rot})"><path d="${shape}" transform="translate(2,3)" fill="${INK}" opacity="0.13"/><path d="${shape}" fill="${SLIP}"/><path d="${rl}" stroke="${BLUE}" stroke-width="0.6" opacity="0.5"/>${words}</g>`);
    if (c.slipUnder) o.splice(o.length - 1, 0, slip); else o.push(slip); }

  // 3: the typed strip over the label's last line
  { const v = LC.strip, n = firstAt(v), ls = wrap(c.stripMax)(at(v)), top = lb.lastY - 14, hh = Math.max(lb.lastN, ls.length) * 17.5 + 6, x = lb.tx - 5, w = lb.tw + 10;
    o.push(from(n, `<g transform="rotate(-0.7 ${f(x + w / 2)} ${f(top + hh / 2)})"><rect x="${f(x + 1)}" y="${f(top + 1.5)}" width="${f(w)}" height="${f(hh)}" fill="${INK}" opacity="0.1"/><rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(hh)}" fill="#FFFEF9" stroke="${mix(CARD, INK2, 0.3)}" stroke-width="0.5"/>`
      + ls.map((s, i) => typed(x + 6, top + 16 + i * 17, s, 12.5)).join('') + `</g>`)); }

  // 4: the line saying where it is, struck through in pen, and the new place under it
  { const v = LC.moved, n = firstAt(v), y = lb.whereY - 4;
    o.push(from(n, `<path d="${line([[lb.tx - 3, y + 0.8], [lb.tx + lb.whereW * 0.5, y - 0.2], [lb.tx + lb.whereW + 4, y - 1.2]], pr, { w: 1.6, inn: 0.03, out: 0.08, jit: 0.15 })}" fill="${BIC}"/>`
      + hand(lb.tx + 4, lb.whereY + 19, at(v), { size: 15, fill: BIC, wght: 480, wonk: 0, rot: -2.5 }))); }

  o.push(tooth(W, H, seed + 9, 0.6));
  return o.join('\n');
}

export function history(){
  L.usePalette('gold'); L.begin();
  const wide = draw({ wide: true, W: 900, H: 560, m: 28, title: 25, titleY: 49, ruleY: 64,
    gx: 336, ny: 92, keep: 0,
    lx: 666, ly: 92, lw: 206, titleMax: 22, bodyMax: 30, keyCols: 2, keySplit: 0.44, stripMax: 26, room: 24,
    slip: [676, 440, 188, -3], slipMax: 21, slipUnder: true }, 3201);
  const tall = draw({ wide: false, W: 360, H: 944, m: 18, title: 21, titleY: 44, subY: 68, ruleY: 82,
    gx: 42, ny: 102, keep: 24,
    lx: 18, ly: 598, lw: 324, titleMax: 22, bodyMax: 48, keyCols: 2, keySplit: 0.5, stripMax: 40, room: 26,
    slip: [170, 532, 174, -2.5], slipMax: 20 }, 3251);
  return twoLayouts(wide, tall, [900, 560], [360, 944]);
}
