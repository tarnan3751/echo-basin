// The History page: the page heading and intro (scored: history), Halloran's notebook in the lobby case (the page's
// picture, with its own marker), then the history in short sections of plain reading, the place names and a
// timeline, and where the records are kept.
// Scored sections: history (the intro), survey, cathedral, lodge, names, timeline, and the picture, which is as many
// as a page can add to the score (RULES.cap in src/runtime.js). Markers: the picture, and the two sections whose words
// change: the 1887 survey and the timeline.
// The notebook is lettered to be read at the 900 pixels it was drawn at, so it is shown at that width and goes to its
// phone layout below 1020 pixels (src/css/history.css), as Sam's survey sheet does.
import { historyPage as P } from '../content/history.mjs';
import { el, plateOr } from '../html.mjs';
import { info, paras, lede, defs, dated, to } from '../blocks.mjs';

const section = (id, s, opts) => info(id, s.h2, paras(s.paras), opts);

const park = ctx => info('park', P.park.h2, paras(P.park.paras)
  + `\n<p class="info__p">${P.park.linkBefore} ${to(ctx, ...P.park.link)} ${P.park.linkAfter}</p>`);

const main = ctx => `<section class="sec history" id="history">
<div class="wrap">
  <div class="split" data-read="history">
    ${el('h1', 'mis', P.h1)}
    ${el('p', 'lede', P.intro)}
  </div>
  <div class="history__pic">${plateOr('history', { cls: 'plate--info plate--history', ar: '900/560', arm: '360/944', narrow: 1020, cap: P.pic.cap, label: P.pic.label })}</div>
  <div class="more">
${section('first-people', P.first)}
${section('survey', P.survey, { read: 'survey', mark: true })}
${section('silver', P.silver)}
${section('cathedral', P.cathedral, { read: 'cathedral' })}
${section('basin-lodge', P.lodge, { read: 'lodge' })}
${section('ccc', P.ccc)}
${park(ctx)}
${info('names', P.names.h2, lede(P.names.intro) + defs(P.names.rows), { read: 'names' })}
${info('timeline', P.timeline.h2, dated(P.timeline.entries), { read: 'timeline', mark: true })}
${section('sources', P.sources)}
  </div>
</div>
</section>`;

export default {
  path: 'history/index.html',
  titles: P.titles,
  updated: 'Aug. 5',
  description: 'History of Echo Basin National Park: the 1887 survey, the silver claims, Cathedral Stand, Basin Lodge, the 1935 work camp and where the place names come from. A work of fiction.',
  main,
};
