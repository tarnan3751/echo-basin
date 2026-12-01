// The Park rules page.
import { rulesPage as P } from '../content/rules.mjs';
import { el, plateOr } from '../html.mjs';

const main = ctx => `<section class="sec rules" id="rules">
<div class="wrap">
  <div class="split" data-read="rules">
    ${el('h1', 'mis', P.h1)}
    ${el('p', 'lede', P.intro)}
  </div>
  ${plateOr('rules', { cls: 'plate--info', ar: '900/560', cap: P.pic.cap, label: P.pic.label })}
</div>
</section>`;

export default {
  path: 'rules/index.html',
  titles: P.titles,
  updated: 'June 1',
  description: 'Park rules, Echo Basin National Park. A work of fiction.',
  main,
};
