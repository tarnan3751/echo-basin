// The organization chart on the About the Authority page. Printed matter from the park office, on the same paper and
// in the same ink and lettering as the cards and the park map: the park's mark and the Authority's name across the
// top, the board, the director under it, and the four divisions in boxes joined by plain rules, each with its summer
// head count. The rangers are broken down into four units with their leads named. At the foot, the note on head
// counts and the summer total. At stage 0 that is all there is.
//
// What is done to it afterwards is done the way an office does it, by hand, on top of the print:
//   3  a typed slip pasted on, "Radio: post numbers only. No names." (the memo's order), and every name on the chart
//      covered with correction tape and a post number typed over it.
//   4  the slip retyped with the new date. In pen: "no contact since" and the date beside each of the three units whose
//      leads are missing, the rangers' 31 struck out and 1 written in, and the board's October meeting cancelled.
//   5  every staff box struck through in pen but the chief ranger's, the three leads marked "Not on current staff list",
//      and the summer total struck out and 1 written in.
//   6  one box added in pen at the foot of the chart: visitor no. 412,001.
// Nothing else is ever drawn on it.
//
// Every word on the chart is the copy's own (aboutPage.chart in src/content/about.mjs), with its stage versions.
// The head counts are checked against each other here, and the module will not draw if they stop adding up.
import * as L from './lib.mjs';
import { T, twoLayouts, sheet, tooth, rule, PAPER, INK, INK2 } from './infokit.mjs';
import { aboutPage } from './content/about.mjs';
const { f, mix, from } = L;

const D = aboutPage.chart;
const word = v => Array.isArray(v) ? v[0] : v, altsOf = v => Array.isArray(v) ? v[1] : undefined;
// the arithmetic: each division's units and the chief ranger make its count, and the divisions make the total
{ const n = s => +String(s).replace(/,/g, '');
  const rangers = D.divisions[0], sum = rangers.units.reduce((a, u) => a + n(u.count), 0) + 1;
  if (sum !== n(rangers.count)) throw new Error(`authority: the ranger units and the chief ranger make ${sum}, not ${rangers.count}`);
  for (const d of D.divisions.slice(1)) if (d.units.length && d.units.reduce((a, u) => a + n(u.count), 0) !== n(d.count)) throw new Error(`authority: the units of ${d.name} do not make ${d.count}`);
  const all = D.divisions.reduce((a, d) => a + n(d.count), 0);
  if (all !== n(D.total.count)) throw new Error(`authority: the divisions make ${all}, not ${D.total.count}`); }

const PEN = '#26386B', BOX = mix(PAPER, '#FFFFFF', 0.4), TAPE = '#FBF9F1', SLIP = '#F8F3E2', SUN = '#F2B441';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const altAttrs = a => a ? Object.entries(a).map(([k, v]) => ` data-s${k}="${esc(v)}"`).join('') : '';

// printed lettering: staged only where the copy is
const say = (x, y, v, o = {}) => T(x, y, word(v), { ...o, alts: altsOf(v), cls: !!altsOf(v) });
// typewriter, for the slip and the post numbers typed onto the tape
const typed = (x, y, v, o = {}) => { const { size = 12, anchor } = o, a = altsOf(v);
  return `<text${a ? ' class="t"' : ''} x="${f(x)}" y="${f(y)}"${anchor ? ` text-anchor="${anchor}"` : ''} font-family="'Special Elite','Courier New',monospace" font-size="${size}" fill="${INK}" letter-spacing="0.3"${altAttrs(a)}>${esc(word(v))}</text>`; };
// handwriting in pen: the italic serif of the memo's handwritten note, in the blue-black of the pen on the documents
const pen = (x, y, v, o = {}) => { const { size = 14.5, anchor, rot } = o, a = altsOf(v);
  return `<text${a ? ' class="t"' : ''} x="${f(x)}" y="${f(y)}"${anchor ? ` text-anchor="${anchor}"` : ''} font-family="Fraunces, serif" font-style="italic" font-weight="500" style="font-variation-settings:'SOFT' 100,'opsz' ${Math.round(size * 1.4)}" font-size="${size}" fill="${PEN}"${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ''}${altAttrs(a)}>${esc(word(v))}</text>`; };
// a pen stroke: a line that bows a little and is never quite straight
function stroke(r, a, b, w = 1.8){
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, k = r(-0.025, 0.025) * len;
  const c = [(a[0] + b[0]) / 2 - dy / len * k, (a[1] + b[1]) / 2 + dx / len * k];
  return `<path d="M${f(a[0])},${f(a[1])} Q${f(c[0])},${f(c[1])} ${f(b[0])},${f(b[1])}" stroke="${PEN}" stroke-width="${f(w + r(-0.2, 0.2))}" fill="none" stroke-linecap="round"/>`;
}
// the park's mark, as in the header
const mark = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${s})"><path d="M4,20.6 L15.5,4.6 L21.5,13.2 L25.5,9.4 L36,20.6Z" fill="${INK}"/><path d="M8.2,25.4 H31.8 M12.8,30 H27.2 M17.4,34.6 H22.6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="31.6" cy="6.4" r="3.3" fill="${SUN}"/></g>`;

// ---------- the chart ----------
// c: the layout. Everything is placed from it; the two layouts differ only in where things go.
function draw(c, seed){
  const { W, H, m } = c, r = L.source(seed), o = [sheet(W, H)], at = { 3: [], 4: [], 5: [], 6: [] };
  const line = d => `<path d="${d}" stroke="${INK}" stroke-width="1.2" fill="none"/>`;
  const frame = (x, y, w, h, heavy) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${BOX}" stroke="${INK}" stroke-width="${heavy ? 1.8 : 1.2}"/>`;
  // correction tape over a name, and the post number typed on it
  const tape = (x, y, chars, size, post) => { const w = chars * size * 0.55 + 8;
    at[3].push(`<rect x="${f(x - 4)}" y="${f(y - size * 0.95)}" width="${f(w)}" height="${f(size * 1.35)}" fill="${TAPE}" stroke="#DED6C2" stroke-width="0.6"/>` + typed(x, y, post, { size: size - 0.5 })); };
  const strikeBox = (x, y, w, h) => at[5].push(stroke(r, [x + 7, y + h - 6], [x + w - 7, y + 6], 2));

  // ---- the head of the sheet
  o.push(mark(m, c.markY, c.markS));
  o.push(T(c.titleX, c.titleY, D.title, { font: 'serif', size: c.title, cls: false }));
  o.push(T(c.subX, c.subY, D.sub, { size: c.sub, weight: 700, anchor: c.wide ? 'end' : 'start', cls: false }));
  o.push(T(W - m, c.revY, D.rev, { size: c.small, weight: 600, fill: INK2, anchor: 'end', cls: false }));
  o.push(rule(m, c.ruleY, W - m, c.ruleY, { w: 1.3 }));

  // ---- the board and the director, centred, one under the other
  { const b = c.board, cx = b.x + b.w / 2;
    o.push(frame(b.x, b.y, b.w, b.h, true) + frame(b.x + 3, b.y + 3, b.w - 6, b.h - 6));
    o.push(T(cx, b.y + 23, D.board.name, { size: 15.5, weight: 700, anchor: 'middle', cls: false }) + T(cx, b.y + 40, D.board.line, { size: 12.5, weight: 600, fill: INK2, anchor: 'middle', cls: false }));
    at[4].push(pen(c.boardPen[0], c.boardPen[1], D.board.pen, { rot: -3 }));
    const d = c.director, dx = d.x + d.w / 2;
    o.push(line(`M${f(cx)},${f(b.y + b.h)} V${f(d.y)}`));
    o.push(frame(d.x, d.y, d.w, d.h, true));
    o.push(T(dx, d.y + 21, D.director.name, { size: 15.5, weight: 700, anchor: 'middle', cls: false }) + T(dx, d.y + 38, D.director.line, { size: 12.5, weight: 600, fill: INK2, anchor: 'middle', cls: false }));
    const who = word(D.director.who); o.push(say(dx, d.y + 54, D.director.who, { size: 12.5, weight: 600, anchor: 'middle' }));
    tape(dx - who.length * 12.5 * 0.55 / 2 - 2, d.y + 54, who.length, 12.5, D.director.post);
    strikeBox(d.x, d.y, d.w, d.h);
    // the rule down from the director to the divisions
    o.push(line(c.trunk(dx, d.y + d.h))); }

  // ---- the divisions
  for (const [i, dv] of D.divisions.entries()) {
    const g = c.div[i], { x, y, w, h } = g;
    o.push(frame(x, y, w, h) + T(x + 12, y + 20, dv.name, { size: c.divName, weight: 700, cls: false }) + T(x + 12, y + 37, dv.line, { size: 12.5, weight: 600, fill: INK2, cls: false }));
    o.push(T(x + w - 12, y + 40, dv.count, { size: 19, weight: 700, anchor: 'end', num: true, cls: false }));
    if (dv.who) { const who = word(dv.who); o.push(say(x + 12, y + 52, dv.who, { size: 12.5, weight: 600 })); tape(x + 12, y + 52, who.length, 12.5, dv.post); }
    if (dv.amended) { const nx = x + w - 12; at[4].push(stroke(r, [nx - 25, y + 34], [nx + 2, y + 33], 2) + pen(nx - 2, y + 21, dv.amended, { size: 18, anchor: 'end' })); }
    else strikeBox(x, y, w, h);
    // units: in boxes off a rule down the left, or, where the layout has no room, as rows inside the division's box
    if (g.rows) dv.units.forEach((u, j) => { const ry = y + h - g.rows * 21 + 6 + j * 21;
      o.push(rule(x + 12, ry - 14, x + w - 12, ry - 14, { opacity: 0.35 }) + T(x + 12, ry, u.name, { size: 13, weight: 650, cls: false }) + T(x + w - 12, ry, u.count, { size: 13.5, weight: 700, anchor: 'end', num: true, cls: false })); });
    else if (dv.units.length) {
      const sx = x + c.spineDx, last = g.units[g.units.length - 1];
      o.push(line(`M${f(sx)},${f(y + h)} V${f(last.y + last.h / 2)}`));
      dv.units.forEach((u, j) => { const b = g.units[j];
        o.push(line(`M${f(sx)},${f(b.y + b.h / 2)} H${f(b.x)}`) + frame(b.x, b.y, b.w, b.h));
        o.push(T(b.x + 10, b.y + c.unitName, u.name, { size: 13.5, weight: 700, cls: false }) + T(b.x + b.w - 10, b.y + b.h / 2 + 5, u.count, { size: 15, weight: 700, anchor: 'end', num: true, cls: false }));
        o.push(say(b.x + 10, b.y + c.unitLine, u.line, { size: 12, weight: 600, fill: INK2 }));
        if (u.post) tape(b.x + 10, b.y + c.unitLine, word(u.line).length, 12, u.post);
        if (u.pen) at[4].push(pen(b.x + 4, b.y + b.h + c.penDy, u.pen, { size: c.penSize, rot: -1.5 }));
        strikeBox(b.x, b.y, b.w, b.h); });
    }
  }

  // ---- the slip, typed and pasted on, a little crooked
  { const s = c.slip;
    at[3].push(`<g transform="rotate(${s.rot} ${f(s.x + s.w / 2)} ${f(s.y + s.h / 2)})"><rect x="${f(s.x + 1.5)}" y="${f(s.y + 2)}" width="${f(s.w)}" height="${f(s.h)}" fill="#000" opacity="0.07"/><rect x="${f(s.x)}" y="${f(s.y)}" width="${f(s.w)}" height="${f(s.h)}" fill="${SLIP}" stroke="#D9CFB6" stroke-width="0.7"/>`
      + D.slip.map((v, k) => typed(s.x + 10, s.y + 19 + k * 16, v, { size: 11.5 })).join('') + '</g>'); }

  // ---- the foot of the sheet: the note on head counts, and the summer total
  o.push(rule(m, c.footY, W - m, c.footY, { opacity: 0.5 }));
  o.push(T(m, c.noteY, D.note, { size: 12.5, weight: 600, fill: INK2, cls: false }));
  { const nx = W - m - 10; o.push(T(nx - 30, c.totalY, D.total.name, { size: 13, weight: 600, anchor: 'end', cls: false }) + T(nx, c.totalY, D.total.count, { size: 15, weight: 700, anchor: 'end', num: true, cls: false }));
    at[5].push(stroke(r, [nx - 20, c.totalY - 5], [nx + 2, c.totalY - 6], 2) + pen(nx + 5, c.totalY - 13, D.total.amended, { size: 17 })); }

  // ---- 6: a box in pen at the foot of the chart
  { const b = c.you, p = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]];
    at[6].push(p.map((q, k) => { const z = p[(k + 1) % 4], ox = r(-2, 2), oy = r(-2, 2); return stroke(r, [q[0] + ox, q[1] + oy], [z[0] - ox * 0.5 + (k === 0 ? 3 : 0), z[1] + oy * 0.5], 1.7); }).join('')
      + pen(b.x + b.w / 2, b.y + b.h / 2 + 5, D.you, { size: c.youSize, anchor: 'middle' })); }

  for (const n of [3, 4, 5, 6]) if (at[n].length) o.push(from(n, at[n].join('')));
  o.push(tooth(W, H, seed + 9, 0.6));
  return { svg: o.join('\n'), H };
}

// the wide layout: the four divisions side by side, their units hanging under them
function wide(){
  const W = 900, m = 28, colW = 196, gap = 20, divY = 262, divH = 60;
  const div = D.divisions.map((d, i) => { const x = m + i * (colW + gap), pitch = d.units.some(u => u.pen) ? 66 : 56;
    return { x, y: divY, w: colW, h: divH, units: d.units.map((u, j) => ({ x: x + 28, y: divY + divH + 16 + j * pitch, w: colW - 28, h: 42 })) }; });
  const mid = i => div[i].x + colW / 2;
  return draw({ wide: true, W, H: 652, m, markY: 26, markS: 0.95, titleX: m + 48, titleY: 52, title: 25, subX: W - m, subY: 44, sub: 15, revY: 64, small: 12.5, ruleY: 82,
    board: { x: 320, y: 100, w: 260, h: 52 }, boardPen: [596, 134], director: { x: 320, y: 172, w: 260, h: 62 },
    trunk: (x, y) => `M${x},${y} V${divY - 12} M${mid(0)},${divY} V${divY - 12} H${mid(3)} V${divY}`,
    div, divName: 15, spineDx: 14, unitName: 17, unitLine: 33, penDy: 17, penSize: 14,
    slip: { x: 682, y: 346, w: 184, h: 62, rot: -2.5 }, you: { x: 700, y: 488, w: 156, h: 50 }, youSize: 15,
    footY: 606, noteY: 630, totalY: 630 }, 3801);
}
// the phone layout: one column down the screen, the divisions off a rule down the left; the lodge's and
// maintenance's units as rows inside their boxes, the rangers' in boxes of their own
function tall(){
  const W = 360, m = 18, x = 44, w = W - m - x;
  let y = 254; const div = [];
  for (const d of D.divisions) {
    if (d.units.some(u => u.pen)) { const units = d.units.map((u, j) => ({ x: x + 28, y: y + 58 + 12 + j * 58, w: w - 28, h: 38 }));
      div.push({ x, y, w, h: 58, units }); y = units[units.length - 1].y + 38 + 34; }
    else { const h = 46 + (d.units.length ? 8 + d.units.length * 21 : 0); div.push({ x, y, w, h, rows: d.units.length }); y += h + 16; }
  }
  const last = div[div.length - 1], bottom = y + 4;
  return draw({ wide: false, W, H: bottom + 136, m, markY: 22, markS: 0.82, titleX: m + 40, titleY: 44, title: 19.5, subX: m + 40, subY: 64, sub: 12.5, revY: 64, small: 11.5, ruleY: 80,
    board: { x: m, y: 96, w: W - m * 2, h: 50 }, boardPen: [208, 166], director: { x: m, y: 184, w: W - m * 2, h: 58 },
    trunk: (cx, top) => `M${cx},${top} V${top + 6} H${m + 12} V${last.y + 29}` + div.map(g => ` M${m + 12},${g.y + 29} H${g.x}`).join(''),
    div, divName: 15, spineDx: 14, unitName: 15, unitLine: 30, penDy: 15, penSize: 13.5,
    slip: { x: m + 2, y: bottom, w: 180, h: 62, rot: -2 }, you: { x: 206, y: bottom + 8, w: 136, h: 46 }, youSize: 14,
    footY: bottom + 78, noteY: bottom + 98, totalY: bottom + 120 }, 3851);
}

export function authority(){
  L.usePalette('gold'); L.begin();
  const a = wide(), b = tall();
  return twoLayouts(a.svg, b.svg, [900, a.H], [360, b.H]);
}
