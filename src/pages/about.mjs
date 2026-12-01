// The About the Authority page: the page heading and what the Authority is, the organization chart, and then the
// small print in plain sections (src/blocks.mjs), in the order the footer and the other pages link to them: the
// board, plans and reports, the park in figures, notices, jobs and volunteering, contact, the accessibility statement,
// privacy, terms and disclaimer, public records and the site index.
// Scored: the opening (about), board, figures, privacy and terms, and the chart as a picture. Markers: figures and
// privacy, besides the chart's own. The footer's links land on #contact, #accessibility, #privacy, #terms, #records
// and #site-index; other pages link to #board, #plans, #figures, #news and #jobs.
// The chart is lettered to be read at its full 900 pixels: it is shown at most that wide, and in its phone layout,
// which runs down the screen, below 960 pixels.
import { aboutPage as P } from '../content/about.mjs';
import { esc, el, during, plateOr } from '../html.mjs';
import { info, lede, para, paras, note, sub, defs, list, steps, table, dated, to } from '../blocks.mjs';

// A paragraph with one link in it, where its words have {link}: a plain string, or { text, from, until }.
const linked = (ctx, p, link, cls = 'info__p') => {
  const entry = typeof p === 'object', s = entry ? p.text : p, [a, b] = s.split('{link}');
  return `<p class="${cls}"${entry ? during(p) : ''}>${esc(a)}${to(ctx, ...link)}${esc(b)}</p>`;
};

const board = () => { const B = P.board; return info('board', B.h2, [
  lede(B.intro),
  table({ head: B.head, rows: B.rows }),
  note(B.terms),
  para(B.director),
  sub(B.meetingsH),
  paras(B.meetings),
  el('p', 'info__p about-next', B.next),
  sub(B.recentH),
  dated(B.recent),
].join('\n'), { read: 'board' }); };

const plans = () => { const L = P.plans; return info('plans', L.h2, [
  lede(L.intro),
  ...L.items.map(([h, p]) => sub(h) + para(p)),
  sub(L.budgetH),
  para(L.budgetIntro),
  defs(L.budget),
  note(L.budgetNote),
  sub(L.commentH),
  para(L.comment),
].join('\n')); };

const figures = () => { const F = P.figures; return info('figures', F.h2, [
  lede(F.intro),
  table({ head: F.head, rows: F.rows, min: 320 }),
  note(F.note),
].join('\n'), { read: 'figures', mark: true }); };

const news = ctx => { const N = P.news; return info('news', N.h2, [
  linked(ctx, N.intro, N.link, 'lede'),
  para(N.stopped),
  dated(N.entries),
].join('\n')); };

const jobs = ctx => { const J = P.jobs; return info('jobs', J.h2, [
  lede(J.intro),
  sub(J.seasonalH),
  paras(J.seasonal),
  sub(J.yearH),
  para(J.year),
  sub(J.volunteerH),
  paras(J.volunteer),
  linked(ctx, J.volunteerSee, J.volunteerLink),
  sub(J.friendsH),
  paras(J.friends),
].join('\n')); };

const contact = ctx => { const K = P.contact; return info('contact', K.h2, [
  lede(K.intro),
  defs(K.rows),
  sub(K.complaintsH),
  paras(K.complaints),
  sub(K.pressH),
  paras(K.press),
  linked(ctx, K.pressSee, K.pressLink),
].join('\n')); };

const access = ctx => { const A = P.access; return info('accessibility', A.h2, [
  linked(ctx, A.intro, A.link, 'lede'),
  list(A.items),
  para(A.help),
  note(A.checked),
].join('\n')); };

const privacy = () => { const V = P.privacy; return info('privacy', V.h2, [
  lede(V.intro),
  para(V.record),
  list(V.items),
  para(V.kept),
  paras(V.more),
].join('\n'), { read: 'privacy', mark: true }); };

const terms = () => info('terms', P.terms.h2, paras(P.terms.paras), { read: 'terms' });

const records = () => { const R = P.records; return info('records', R.h2, [
  lede(R.intro),
  sub(R.publicH),
  para(R.publicIntro),
  list(R.public),
  sub(R.askH),
  steps(R.ask),
  para(R.answer),
  sub(R.withheldH),
  list(R.withheld),
].join('\n')); };

// every page on the site, in four groups, as plain links that never change
const siteIndex = ctx => info('site-index', P.index.h2, `<div class="about-index">${P.index.groups.map(([h, pages]) => `<div>
    ${sub(h)}
    <ul class="info__list">${pages.map(([a, words]) => `<li>${to(ctx, a, words)}</li>`).join('')}</ul>
  </div>`).join('\n')}</div>`);

const main = ctx => `<section class="sec about" id="about">
<div class="wrap">
  <div class="split" data-read="about">
    ${el('h1', 'mis', P.h1)}
    ${el('p', 'lede', P.intro)}
  </div>
  <div class="about-chart">
  ${plateOr('authority', { cls: 'plate--info plate--authority', ar: '900/652', arm: '360/996', narrow: 960, cap: P.pic.cap, label: P.pic.label })}
  </div>
  <div class="more">
${[board(), plans(), figures(), news(ctx), jobs(ctx), contact(ctx), access(ctx), privacy(), terms(), records(), siteIndex(ctx)].join('\n')}
  </div>
</div>
</section>`;

export default {
  path: 'about/index.html',
  titles: P.titles,
  updated: 'Sept. 10',
  description: 'The Echo Basin Park Authority: the board, plans and reports, figures, notices, jobs, contacts and the small print. A work of fiction.',
  main,
};
