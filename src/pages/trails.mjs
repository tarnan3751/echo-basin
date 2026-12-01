// The Trails page: the heading and intro, the table of trails, and the note with the park map. Each is a scored block.
// The table's marker and the map's own are the page's two. Each row's name leads to that trail's page; the column
// heads and the pages' addresses are shared with the trail pages (src/trail.mjs).
// Under the map, in the same section, is the plain reading (src/content/trails-more.mjs, laid out by src/blocks.mjs):
// choosing a trail, trailheads, what to bring, trail rules and overnight trips. None of it scores. What to bring and
// On the trail, whose words change most, carry the two markers it is allowed.
import { C } from '../content.mjs';
import { pageTitles } from '../content/split.mjs';
import { trailsMore as M } from '../content/trails-more.mjs';
import { HEAD, TRAILS } from '../trail.mjs';
import { info, lede, para, sub, defs, list, table, to } from '../blocks.mjs';
import { esc, el, t, w, plate } from '../html.mjs';

// a paragraph whose words end in a link to another page, with the full stop after the link
const linked = (ctx, words, address, link) => `<p class="info__p">${w(words)} ${to(ctx, address, link)}.</p>`;

const more = ctx => {
  const { choosing: c, trailheads: h, bring: b, etiquette: e, overnight: o } = M;
  return `<div class="wrap more">
${info('choosing', c.h2, [lede(c.intro), table({ head: c.head, rows: c.rows, min: 600, stack: true }), para(c.rating), para(c.times)].join('\n'))}
${info('trailheads', h.h2, [lede(h.intro), sub(h.lodge.h3), defs(h.lodge.rows), sub(h.stand.h3), defs(h.stand.rows), sub(h.overflow.h3), para(h.overflow.text)].join('\n'))}
${info('bring', b.h2, [lede(b.intro), list(b.items)].join('\n'), { mark: true })}
${info('etiquette', e.h2, [lede(e.intro), list(e.items), `<p class="note">${w(e.note)} ${to(ctx, 'rules/', e.link)}.</p>`].join('\n'), { mark: true })}
${info('overnight', o.h2, [linked(ctx, o.text, 'rules/#permits', o.link), linked(ctx, o.reports, 'conditions/#trail-reports', o.reportsLink)].join('\n'))}
</div>`;
};

const trails = ctx => `<section class="sec trails" id="trails">
<div class="wrap">
  <div class="split" data-read="trails">
    ${el('h1', 'mis', C.trails.h2)}
    ${el('p', 'lede', C.trails.intro)}
  </div>
  <div class="tbl-wrap" data-read="table" data-mark="0.5"><table class="tbl">
    <thead><tr>${HEAD.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${C.trails.rows.map((r, i) => `<tr><th scope="row"><b>${r[0]}</b><a href="${esc(ctx.url(TRAILS[i]))}">${t(r[1])}</a></th><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td class="status">${t(r[5])}</td></tr>`).join('')}</tbody>
  </table></div>
  <div data-read="map">
  ${el('p', 'note', C.trails.note)}
  ${plate('map', { cls: 'plate--map', ar: '10/7', arm: '640/700', cap: C.trails.cap })}
  </div>
</div>
${more(ctx)}
</section>`;

export default {
  path: 'trails/index.html',
  titles: pageTitles.trails,
  updated: 'Sept. 2',
  description: 'Day hikes and the park map for Echo Basin National Park. A work of fiction.',
  main: ctx => trails(ctx),
};
