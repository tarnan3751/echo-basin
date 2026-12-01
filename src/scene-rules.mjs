// The notice board at the Basin Lodge trailhead, on the Park rules page. Seen straight on: a small shingled roof on
// two posts, a routed header plank, and under it a framed cork board. On the left of the board are eight brown
// plaques with the standing rules, each a pictogram over two lines of lettering. On the right, typed order sheets are
// pinned up as they are issued. The forest behind is one flat colour, so the board is the picture.
//
// By stage. Every sheet is an order on the page (rulesPage.orders in src/content/rules.mjs) and is lettered from it:
// its number, kind and subject. A sheet goes up at the stage its order first appears and comes down when the order is
// rescinded or replaced.
//   0  Orders 12 (campfires in rings only) and 11 (Lakeshore Rd paving) on the right.
//   2  Order 13 (gate locks at dusk) pinned up between them, and a slip reading "Dusk to 6 am" pasted over the quiet
//      hours on their plaque.
//   3  Order 12 down. Orders 16 (indoors by 7:42), 17 (no shouting) and 18 (no campfires, no lights) pinned over
//      plaques, and 19 (above 7,500 ft) where 12 was.
//   4  Order 13 down. Orders 22 to 26, the closures and the advisory, pinned over the rest. Only one plaque shows.
//   5  Every sheet taken down in a hurry, leaving the pins and a torn corner under each. One sheet is put up: Order 27.
//   6  Order 27 is down too, leaving its pins and corners.
// Two layouts: the wide one, and for phones a taller board with the plaques two to a row and the sheets the same size
// as on the wide one, so the typed words stay readable.
import * as L from './lib.mjs';
import { T, twoLayouts, INK, INK2, PAPER } from './infokit.mjs';
import { rulesPage } from './content/rules.mjs';
const { f, mix, from, until, between, grain, GL } = L;

const B = rulesPage.pic.board, ORDERS = Object.fromEntries(rulesPage.orders.list.map(o => [o.no, o]));
const FOREST = '#2C463D', FOREST2 = '#24392F', GROUND = '#6B5A43', POST = '#4B3324', POST_LIT = '#6A4A34', ROOF = '#33261F';
const CORK = '#BE976A', CORK_DK = '#A27C52', PLAQUE = '#5A3926', CREAM = '#F3EAD3', SHEET = '#F8F4E8', RED = '#C4523D';
const PINS = ['#B4473F', '#E2A93B', '#3D5A80', '#F3EAD3', '#2F6B68'];
const TYPED = `font-family="'Special Elite','Courier New',monospace"`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------------------------------------------------------------------------------------------------------------
// The pictograms, in a 100 by 100 box, drawn in the plaque's cream.
const S = `fill="none" stroke="${CREAM}" stroke-linecap="round" stroke-linejoin="round"`;
const PICTO = [
  // dog on a leash
  `<path d="M24,52 Q25,45 34,45 L64,45 Q70,42 72,36 L74,29 Q76,24 81,25 L86,27 L93,33 L91,38 L83,39 Q80,46 77,51 L78,75 L71,75 L69,59 L41,59 L39,75 L32,75 L30,58 Q24,57 24,52Z M75,27 L77,19 L81,26Z" fill="${CREAM}"/><path d="M27,48 Q16,42 18,30" ${S} stroke-width="4"/><path d="M80,40 Q86,26 88,13" ${S} stroke-width="2.6"/><circle cx="88" cy="10" r="4" ${S} stroke-width="2.6"/>`,
  // fire in a ring
  `<path d="M50,14 C63,30 69,42 67,55 C65,66 58,71 50,71 C42,71 35,66 33,56 C32,48 37,41 41,35 C42,43 45,48 48,50 C49,39 45,28 50,14Z" fill="${CREAM}"/><ellipse cx="50" cy="76" rx="31" ry="9" ${S} stroke-width="6"/>`,
  // pack it in, pack it out: a tied bag, and an arrow leaving
  `<path d="M28,40 L36,31 L31,24 L40,28 L48,23 L44,31 L52,40 Q62,56 58,73 Q56,81 40,81 Q24,81 22,73 Q18,56 28,40Z" fill="${CREAM}"/><path d="M64,58 H86" ${S} stroke-width="6"/><path d="M81,47 L94,58 L81,69Z" fill="${CREAM}"/>`,
  // a hiker on the trail
  `<circle cx="55" cy="17" r="7.5" fill="${CREAM}"/><path d="M53,29 L48,54 M48,54 L39,76 M48,54 L59,64 L59,80 M51,33 L61,45 M51,33 L41,46 M64,36 L70,84" ${S} stroke-width="6.5"/><rect x="36" y="27" width="12" height="20" rx="3" transform="rotate(10 42 37)" fill="${CREAM}"/><path d="M14,90 H86" ${S} stroke-width="3" stroke-dasharray="7 6"/>`,
  // no drones
  `<path d="M33,37 L67,63 M67,37 L33,63" ${S} stroke-width="5"/><rect x="42" y="45" width="16" height="10" rx="3" fill="${CREAM}"/><g fill="${CREAM}"><ellipse cx="31" cy="35" rx="11" ry="3"/><ellipse cx="69" cy="35" rx="11" ry="3"/><ellipse cx="31" cy="65" rx="11" ry="3"/><ellipse cx="69" cy="65" rx="11" ry="3"/></g><circle cx="50" cy="50" r="40" fill="none" stroke="${CREAM}" stroke-width="11"/><circle cx="50" cy="50" r="40" fill="none" stroke="${RED}" stroke-width="7"/><path d="M22,22 L78,78" stroke="${CREAM}" stroke-width="11"/><path d="M22,22 L78,78" stroke="${RED}" stroke-width="7"/>`,
  // quiet hours: the moon and stars
  `<path d="M56,16 A32,32 0 1 0 82,66 A25,25 0 1 1 56,16Z" fill="${CREAM}"/><g fill="${CREAM}"><circle cx="76" cy="22" r="3"/><circle cx="86" cy="40" r="2.2"/><circle cx="70" cy="40" r="1.8"/></g>`,
  // food in the bear locker
  `<circle cx="38" cy="22" r="6" fill="${CREAM}"/><circle cx="62" cy="22" r="6" fill="${CREAM}"/><path d="M50,16 C62,16 68,26 66,36 C64,44 58,48 50,48 C42,48 36,44 34,36 C32,26 38,16 50,16Z" fill="${CREAM}"/><ellipse cx="50" cy="40" rx="7" ry="5" fill="${PLAQUE}"/><circle cx="50" cy="38" r="2.4" fill="${CREAM}"/><circle cx="43" cy="30" r="2" fill="${PLAQUE}"/><circle cx="57" cy="30" r="2" fill="${PLAQUE}"/><rect x="24" y="54" width="52" height="32" rx="2" fill="${CREAM}"/><path d="M24,63 H76" stroke="${PLAQUE}" stroke-width="2.4"/><rect x="45" y="66" width="10" height="8" rx="1.5" fill="${PLAQUE}"/>`,
  // speed limit: a small regulatory sign
  `<rect x="26" y="10" width="48" height="80" rx="4" fill="${CREAM}"/><rect x="29.5" y="13.5" width="41" height="73" rx="2.5" fill="none" stroke="${PLAQUE}" stroke-width="2"/><g font-family="'Source Sans 3', sans-serif" font-weight="700" fill="${PLAQUE}" text-anchor="middle"><text x="50" y="30" font-size="11">SPEED</text><text x="50" y="43" font-size="11">LIMIT</text><text x="50" y="76" font-size="30">35</text></g>`,
];

// ---------------------------------------------------------------------------------------------------------------
// Which sheets are up when, and where. at: a plaque's number (the sheet is pinned over it) or a slot on the right.
// Listed in the order they were pinned up, so a later sheet lies over an earlier one.
const UP = [
  { no: 12, from: 0, until: 2, at: 'a', rot: -1.6 },
  { no: 11, from: 0, until: 4, at: 'b', rot: 1.2 },
  { no: 13, from: 2, until: 3, at: 'c', rot: 3.2 },
  { no: 19, from: 3, until: 4, at: 'a', rot: -0.8 },
  { no: 16, from: 3, until: 4, at: 3, rot: 1.8, dx: -4 },
  { no: 18, from: 3, until: 4, at: 1, rot: -2.2 },
  { no: 17, from: 3, until: 4, at: 5, rot: 1.4 },
  { no: 22, from: 4, until: 4, at: 0, rot: 2.1 },
  { no: 23, from: 4, until: 4, at: 4, rot: -1.5 },
  { no: 24, from: 4, until: 4, at: 6, rot: 2.6 },
  { no: 26, from: 4, until: 4, at: 7, rot: -1.1, dx: 6 },
  { no: 25, from: 4, until: 4, at: 'c', rot: -2.4 },
  { no: 27, from: 5, until: 5, at: 'mid', rot: -0.9 },
];

// the subject set on as many lines as it needs, no more than n characters to a line
function wrap(s, n){
  const out = []; let line = '';
  for (const word of s.split(' ')) { if (line && (line + ' ' + word).length > n) { out.push(line); line = word; } else line = line ? line + ' ' + word : word; }
  if (line) out.push(line);
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
function draw(c){
  const o = [], { W, H } = c, [FX, FY, FW, FH] = c.face;
  // ---- the forest behind, a few trunks, the ground
  o.push(`<rect width="${W}" height="${H}" fill="${FOREST}"/>`);
  o.push(`<path d="${c.trunks.map(([x, w]) => `M${x},0 h${w} V${H} h${-w}Z`).join('')}" fill="${FOREST2}"/>`);
  o.push(`<rect x="0" y="${c.groundY}" width="${W}" height="${H - c.groundY}" fill="${GROUND}"/><path d="M0,${c.groundY} H${W}" stroke="${mix(GROUND, '#000000', 0.25)}" stroke-width="2"/>`);
  // ---- posts and roof
  for (const x of c.posts) o.push(`<rect x="${x}" y="${c.roofY + 8}" width="${c.postW}" height="${c.groundY - c.roofY - 4}" fill="${POST}"/><rect x="${x}" y="${c.roofY + 8}" width="${f(c.postW * 0.28)}" height="${c.groundY - c.roofY - 4}" fill="${POST_LIT}"/>`);
  { const [x0, x1] = [c.posts[0] - c.eave, c.posts[1] + c.postW + c.eave], y = c.roofY, mid = W / 2;
    o.push(`<path d="M${x0},${y + 16} L${mid},${y - c.pitch} L${x1},${y + 16} L${x1},${y + 26} L${x0},${y + 26}Z" fill="${ROOF}"/>`);
    let d = ''; for (let x = x0 + 18; x < x1; x += 18) d += `M${x},${y + 16 - c.pitch * (1 - Math.abs(x - mid) / (mid - x0)) + 4} V${y + 26}`;
    o.push(`<path d="${d}" stroke="${mix(ROOF, '#000000', 0.35)}" stroke-width="1.2" fill="none"/><path d="M${x0},${y + 26} H${x1}" stroke="${POST_LIT}" stroke-width="3"/>`); }
  // ---- header plank, routed lettering
  { const [x, y, w, h] = c.plank;
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${POST}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="none" stroke="${POST_LIT}" stroke-width="1.4"/>`);
    o.push(T(x + w / 2, y + h / 2 + c.headSize * 0.36, B.head, { font: 'serif', size: c.headSize, anchor: 'middle', fill: CREAM, ls: c.headLs, cls: false })); }
  // ---- the frame and the cork
  o.push(`<rect x="${FX - 12}" y="${FY - 12}" width="${FW + 24}" height="${FH + 24}" rx="3" fill="${POST}"/><rect x="${FX - 12}" y="${FY - 12}" width="${FW + 24}" height="4" fill="${POST_LIT}"/>`);
  o.push(`<rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" fill="${CORK}"/>`);
  o.push(grain(FX, FY, FW, FH, GL(FX, FY, FX + FW, FY + FH, [[0, 0.32], [0.5, 0.22], [1, 0.36]]), CORK_DK));
  o.push(`<path d="M${FX},${FY + 1.5} H${FX + FW} M${FX + 1.5},${FY} V${FY + FH}" stroke="#000000" stroke-opacity="0.18" stroke-width="3"/>`);

  // ---- the plaques
  c.cells.forEach(([x, y], i) => {
    const w = c.cellW, h = c.cellH, ph = c.pictH, s = Math.min(w, ph) * 0.74, [l1, l2] = B.plaques[i];
    o.push(`<rect x="${x + 1.5}" y="${y + 2.5}" width="${w}" height="${h}" rx="4" fill="#000000" opacity="0.2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${PLAQUE}"/>`);
    o.push(`<g transform="translate(${f(x + (w - s) / 2)},${f(y + (ph - s) / 2 + 4)}) scale(${f(s / 100 * 100) / 100})">${PICTO[i]}</g>`);
    o.push(`<path d="M${x + 8},${y + ph} H${x + w - 8}" stroke="${CREAM}" stroke-opacity="0.35" stroke-width="1"/>`);
    const ty = y + ph + (h - ph) / 2 + (l2 ? -c.capLh / 2 : 0) + c.capSize * 0.36;
    o.push(T(x + w / 2, ty, l1, { size: c.capSize, weight: 700, anchor: 'middle', fill: CREAM, cls: false }));
    if (l2) o.push(T(x + w / 2, ty + c.capLh, l2, { size: c.capSize, weight: 600, anchor: 'middle', fill: CREAM, cls: false }));
    // screws
    o.push(`<g fill="${mix(PLAQUE, '#000000', 0.35)}"><circle cx="${x + 6}" cy="${y + 6}" r="1.6"/><circle cx="${x + w - 6}" cy="${y + 6}" r="1.6"/><circle cx="${x + 6}" cy="${y + h - 6}" r="1.6"/><circle cx="${x + w - 6}" cy="${y + h - 6}" r="1.6"/></g>`);
    // stage 2 on: a slip pasted over the quiet hours
    if (i === 5) { const sy = ty + c.capLh - c.capSize * 1.05, sw = w - 12, sh = c.capSize * 1.5;
      o.push(from(2, `<rect x="${f(x + 6)}" y="${f(sy)}" width="${sw}" height="${f(sh)}" fill="${SHEET}" transform="rotate(-1.2 ${f(x + w / 2)} ${f(sy)})"/>` + `<text x="${f(x + w / 2)}" y="${f(sy + sh * 0.7)}" text-anchor="middle" ${TYPED} font-size="${c.capSize}" fill="${INK}" transform="rotate(-1.2 ${f(x + w / 2)} ${f(sy)})">${esc(B.slip)}</text>`)); }
  });

  // ---- the sheets
  const at = u => { const { sw, sh } = c;
    if (typeof u.at === 'number') { const [x, y] = c.cells[u.at]; return [x + (c.cellW - sw) / 2 + (u.dx || 0), y - 10]; }
    return c.slots[u.at]; };
  const pinsOf = (x, y, u) => { const a = u.rot * Math.PI / 180, cx = x + c.sw / 2, turn = (px, py) => [cx + (px - cx) * Math.cos(a) - (py - y) * Math.sin(a), y + (px - cx) * Math.sin(a) + (py - y) * Math.cos(a)];
    return [turn(x + 13, y + 10), turn(x + c.sw - 13, y + 10)]; };
  const pin = ([x, y], k) => `<circle cx="${f(x + 0.8)}" cy="${f(y + 1.4)}" r="4.4" fill="#000000" opacity="0.25"/><circle cx="${f(x)}" cy="${f(y)}" r="4.2" fill="${PINS[k % PINS.length]}"/><circle cx="${f(x - 1.3)}" cy="${f(y - 1.3)}" r="1.3" fill="#FFFFFF" opacity="0.55"/>`;
  // what is left when a sheet is pulled down past its pins: a torn corner under each
  const corner = ([x, y], k) => `<path d="M${f(x - 8)},${f(y - 7)} L${f(x + 8 + k % 3)},${f(y - 8)} L${f(x + 3)},${f(y + 2)} L${f(x - 2 - k % 2 * 3)},${f(y + 9)}Z" fill="${SHEET}"/>`;
  UP.forEach((u, k) => {
    const [x, y] = at(u), od = ORDERS[u.no], { sw, sh } = c, lines = wrap(od.subject, c.wrap), mx = sw / 2, by = /Acting Director/.test(od.by) ? 'Acting Director' : 'Chief Ranger';
    const g = [];
    g.push(`<rect x="3" y="4" width="${sw}" height="${sh}" fill="#000000" opacity="0.22"/><rect width="${sw}" height="${sh}" fill="${SHEET}"/>`);
    g.push(T(mx, 22, B.sheetHead, { size: c.tiny, weight: 700, anchor: 'middle', fill: INK2, ls: 0.4, cls: false }));
    g.push(`<path d="M12,28 H${sw - 12}" stroke="${INK}" stroke-width="0.8"/>`);
    g.push(`<text x="${mx}" y="50" text-anchor="middle" ${TYPED} font-size="${c.big}" fill="${INK}">ORDER ${u.no}</text>`);
    g.push(T(mx, 65, od.kind.toUpperCase(), { size: c.tiny + 0.4, weight: 700, anchor: 'middle', fill: INK, cls: false }));
    lines.forEach((l, i) => g.push(`<text x="${mx}" y="${f(86 + i * c.lh)}" text-anchor="middle" ${TYPED} font-size="${c.typed}" fill="${INK}">${esc(l)}</text>`));
    // the provision, too small to read: grey lines of type
    const t0 = 86 + lines.length * c.lh + 4, n = Math.max(2, Math.min(6, Math.floor((sh - 40 - t0) / 7)));
    let d = ''; for (let i = 0; i < n; i++) { const len = i === n - 1 ? (sw - 28) * (0.35 + (u.no * 7 + i) % 5 * 0.08) : sw - 28 - ((u.no + i * 3) % 4) * 6; d += `M14,${f(t0 + i * 7)} h${f(len)}`; }
    g.push(`<path d="${d}" stroke="${INK2}" stroke-opacity="0.55" stroke-width="2.4"/>`);
    // a signature and the post under it
    g.push(`<path d="M${sw - 76},${sh - 26} q6,-12 10,-2 t9,-1 q4,-8 8,0 t12,-3 l14,1" stroke="#26386B" stroke-width="1.3" fill="none" stroke-linecap="round"/>`);
    g.push(`<path d="M${sw - 80},${sh - 20} H${sw - 14}" stroke="${INK}" stroke-width="0.6"/>`);
    g.push(T(sw - 14, sh - 11, by, { size: c.tiny, weight: 600, anchor: 'end', fill: INK2, cls: false }));
    const p = pinsOf(x, y, u);
    const sheet = `<g transform="translate(${f(x)},${f(y)}) rotate(${u.rot} ${f(mx)} 0)">${g.join('')}</g>` + p.map((q, j) => pin(q, k * 2 + j)).join('');
    o.push(u.from === 0 ? until(u.until, sheet) : u.until === 6 ? from(u.from, sheet) : between(u.from, u.until, sheet));
    // taken down at stage 5 (or 6, for Order 27): the pins stay, with a torn corner under each
    if (u.until >= 4) o.push(from(u.until + 1, p.map((q, j) => corner(q, k + j) + pin(q, k * 2 + j)).join('')));
  });
  return o.join('\n');
}

export function rules(){
  L.begin();
  // wide: the plaques four to a row on the left, the order sheets on the right
  const cellsW = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) cellsW.push([108 + i * 124, 140 + r * 186]);
  const wide = draw({ W: 900, H: 560, groundY: 530, roofY: 22, pitch: 18, eave: 22, posts: [60, 810], postW: 30,
    trunks: [[8, 18], [40, 9], [858, 14], [884, 10]],
    plank: [86, 52, 728, 44], headSize: 22, headLs: 3,
    face: [92, 118, 716, 392],
    cells: cellsW, cellW: 108, cellH: 166, pictH: 110, capSize: 12.5, capLh: 15,
    slots: { a: [628, 130], b: [638, 306], c: [614, 218], mid: [296, 214] },
    sw: 150, sh: 194, wrap: 17, typed: 13, lh: 16, big: 17, tiny: 7.4 });
  // phone: the plaques two to a row, the sheets that are not over a plaque in a row along the bottom
  const cellsP = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) cellsP.push([44 + i * 142, 120 + r * 140]);
  const tall = draw({ W: 360, H: 900, groundY: 884, roofY: 22, pitch: 12, eave: 8, posts: [10, 320], postW: 30,
    trunks: [[0, 4], [356, 4]],
    plank: [24, 46, 312, 40], headSize: 16, headLs: 1.5,
    face: [34, 104, 292, 762],
    cells: cellsP, cellW: 130, cellH: 128, pictH: 84, capSize: 12.5, capLh: 15,
    slots: { a: [40, 676], b: [180, 680], c: [110, 690], mid: [110, 300] },
    sw: 140, sh: 176, wrap: 16, typed: 12.5, lh: 15, big: 16, tiny: 7 });
  return twoLayouts(wide, tall, [900, 560], [360, 900]);
}
