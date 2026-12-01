// The Conditions page: the heading and intro, and the three cards to check before going out; then the current alerts
// and the log of updates (bible 12). Each is a scored block: field, cards, alerts and log. The markers are the cards'
// own and one a third of the way down the log, wherever that falls at the stage the log is at. Each card is drawn in
// two layouts and they change to their narrow ones below 700 pixels.
// The alerts are the six ticker items, the same pieces of text, so the list and the ticker always say the same thing
// (bible 12: the ticker is the top of the alerts list). Log entries come newest first, and one that has a `from` is
// not on the page before that stage. The stage 6 entry is dated with the moment the words are put on the page ({now}).
// Between the alerts and the log are the plain tables a park's conditions page carries (src/content/conditions-more.mjs):
// trail reports, roads and what's open, the last with a marker. After the log, how the page is posted. None of them
// is scored (src/blocks.mjs).
import { C } from '../content.mjs';
import { conditions } from '../content/conditions.mjs';
import { conditionsMore as M } from '../content/conditions-more.mjs';
import { el, t, w, plate, during } from '../html.mjs';
import { info, lede, para, table, dated } from '../blocks.mjs';

const field = () => `<section class="sec field" id="field">
<div class="wrap">
  <div class="split" data-read="field">
    ${el('h1', 'mis', C.field.h2)}
    ${el('p', 'lede', C.field.intro)}
  </div>
  <div class="tri" data-read="cards">
    ${plate('tracks', { cls: 'plate--info', ar: '560/692', arm: '360/860', label: C.field.labels.tracks, point: 'cards' })}
    <div class="tri__side">
      ${plate('conditions', { cls: 'plate--info', ar: '560/330', arm: '360/566', label: C.field.labels.conditions, point: 'cards' })}
      ${plate('daylight', { cls: 'plate--info', ar: '560/330', arm: '360/400', label: C.field.labels.daylight, point: 'cards' })}
    </div>
  </div>
  ${el('p', 'tri__note', C.field.note)}
</div>
</section>`;

const { alerts, log } = conditions;
const alertsSec = () => `<section class="sec alerts" id="alerts" data-read="alerts">
<div class="wrap">
  <div class="split">
    ${el('h2', 'mis', alerts.h2)}
    ${el('p', 'lede', alerts.intro)}
  </div>
  <ul class="alerts__list">${C.ticker.map(i => `<li><i aria-hidden="true"></i>${t(i)}</li>`).join('')}</ul>
</div>
</section>`;

// The marker is its own small mark a third of the way down the list, so it stays a third of the way down however
// many entries the stage has added.
const logSec = () => `<section class="sec log" id="log" data-read="log">
<div class="wrap">
  <div class="split">
    ${el('h2', 'mis', log.h2)}
    ${el('p', 'lede', log.note)}
  </div>
  <div class="log__body">
  <ol class="log__list">${log.entries.map(e => `<li${during({ from: e.from })}><span class="log__date">${w(e.date)}</span>${Array.isArray(e.text) ? el('p', '', e.text) : `<p>${w(e.text)}</p>`}</li>`).join('')}</ol>
  <i class="log__mark" data-mark aria-hidden="true"></i>
  </div>
</div>
</section>`;

// Trail reports: one row per trail, its dated reports newest first (each on the page from its own stage), then its
// General line. Laid out as the site's other info tables; on a phone each trail's reports go under its name.
const R = M.reports;
const reportsTable = () => `<div class="tbl-wrap"><table class="tbl tbl--info conditions-reports">
  <thead><tr>${R.head.map(h => `<th scope="col">${w(h)}</th>`).join('')}</tr></thead>
  <tbody>${R.rows.map(r => `<tr><th scope="row"><b>${w(r.n)}</b>${w(r.trail)}</th><td class="conditions-elev">${w(r.elev)}</td><td>${r.reports.map(e => `<p class="conditions-rep"${during({ from: e.from, until: e.until })}>${w(e.date)}: ${w(e.text)}</p>`).join('')}<p class="conditions-gen"><b>${w(R.general)}</b> ${w(r.general)}</p></td></tr>`).join('\n  ')}</tbody>
</table></div>`;

const more = () => `<section class="sec conditions-more">
<div class="wrap">
${info('trail-reports', R.h2, [lede(R.intro), para(R.caveat), reportsTable(), para(R.tell)].join('\n'))}
${info('roads', M.roads.h2, [lede(M.roads.intro), dated(M.roads.entries)].join('\n'))}
${info('facilities', M.open.h2, [lede(M.open.intro), `<div class="conditions-open">${table({ head: M.open.head, rows: M.open.rows })}</div>`].join('\n'), { mark: true })}
</div>
</section>`;

const posting = () => `<section class="sec conditions-post">
<div class="wrap">
${info('posting', M.posting.h2, M.posting.paras.map(para).join('\n'))}
</div>
</section>`;

export default {
  path: 'conditions/index.html',
  titles: conditions.titles,
  description: "Today's conditions and alerts for Echo Basin National Park. A work of fiction.",
  main: () => [field(), alertsSec(), more(), logSec(), posting()].join('\n'),
};
