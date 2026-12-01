// The History page.
import { historyPage as P } from '../content/history.mjs';
import { el, plateOr } from '../html.mjs';

const main = ctx => `<section class="sec history" id="history">
<div class="wrap">
  <div class="split" data-read="history">
    ${el('h1', 'mis', P.h1)}
    ${el('p', 'lede', P.intro)}
  </div>
  ${plateOr('history', { cls: 'plate--info', ar: '900/560', cap: P.pic.cap, label: P.pic.label })}
</div>
</section>`;

export default {
  path: 'history/index.html',
  titles: P.titles,
  updated: 'June 1',
  description: 'History, Echo Basin National Park. A work of fiction.',
  main,
};
