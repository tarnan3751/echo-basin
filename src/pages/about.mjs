// The About the Authority page.
import { aboutPage as P } from '../content/about.mjs';
import { el, plateOr } from '../html.mjs';

const main = ctx => `<section class="sec about" id="about">
<div class="wrap">
  <div class="split" data-read="about">
    ${el('h1', 'mis', P.h1)}
    ${el('p', 'lede', P.intro)}
  </div>
  ${plateOr('authority', { cls: 'plate--info', ar: '900/560', cap: P.pic.cap, label: P.pic.label })}
</div>
</section>`;

export default {
  path: 'about/index.html',
  titles: P.titles,
  updated: 'June 1',
  description: 'About the Authority, Echo Basin National Park. A work of fiction.',
  main,
};
