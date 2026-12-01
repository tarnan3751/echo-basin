// The Lodging page: the heading and intro, the list of ways to stay and the Cedar Flats site plan are the three scored
// blocks. The lodge picture has its own marker, the list has one, and the site plan has its own (bible 12).
// The site plan belongs with the campsite entry, and goes under the list at the width it was drawn for, about 900
// pixels. Below that it is shown in its phone layout, turned to run down the screen, at a phone's width. It is drawn
// by plateOr(), which leaves a placeholder of the same shape until the picture is registered in src/scenes.mjs.
// Under the dusk band, in a band of the ordinary paper, the plain reading (src/content/lodging-more.mjs): Basin Lodge,
// Cedar Flats Campground, Campground rules, Services, and the two short ones. None of them scores. The campground
// rules carry the one added marker, being the section whose words change most.
import { C } from '../content.mjs';
import { pageTitles, sitePlan } from '../content/split.mjs';
import { lodgingMore as M } from '../content/lodging-more.mjs';
import { el, t, w, plate, plateOr } from '../html.mjs';
import { info, lede, para, note, sub, defs, list, steps, table, to } from '../blocks.mjs';

const stay = () => `<section class="sec stay dusk" id="stay">
<div class="wrap stay__grid">
  <div>${plate('lodge', { ar: '8/5', cap: C.stay.cap })}</div>
  <div>
    <div data-read="stay">
    ${el('h1', 'mis', C.stay.h2)}
    ${el('p', 'lede', C.stay.intro)}
    </div>
    <ul class="opts" data-read="options" data-mark>${C.stay.opts.map(o => `<li><div class="opts__h"><h3>${t(o[0])}</h3><span>${t(o[1])}</span></div>${el('p', '', o[2])}</li>`).join('')}</ul>
  </div>
</div>
<div class="wrap stay__plan" data-read="siteplan">
  ${plateOr('sitePlan', { cls: 'plate--info plate--siteplan', ar: '900/560', arm: '360/868', narrow: 900, cap: sitePlan.cap, label: sitePlan.alt })}
</div>
</section>`;

// a paragraph that ends in a link to another page: { text, link: [address, words] }
const linked = (ctx, p) => `<p class="info__p">${w(p.text)} ${to(ctx, ...p.link)}</p>`;

const lodge = ctx => info('lodge', M.lodge.h2, [lede(M.lodge.lede), defs(M.lodge.rows), linked(ctx, M.lodge.history)].join('\n'));

const campground = () => { const c = M.campground; return info('campground', c.h2, [
  lede(c.lede),
  table({ head: c.head, rows: c.rows, min: 640, stack: true }),
  note(c.note),
  sub(c.reserveH), ...c.reserve.map(para),
  sub(c.firstH), para(c.first), steps(c.steps),
].join('\n')); };

const rules = ctx => { const r = M.rules; return info('campground-rules', r.h2, [
  lede(r.lede),
  ...r.groups.map(g => sub(g.h) + list(g.items)),
  linked(ctx, r.official),
].join('\n'), { mark: true }); };

const services = () => info('services', M.services.h2, defs(M.services.rows));

const backcountry = ctx => { const b = M.backcountry; return info('backcountry', b.h2, [para(b.body), `<p class="info__p">${w(b.rule)} ${to(ctx, ...b.link)}</p>`].join('\n')); };

const outside = () => info('outside', M.outside.h2, para(M.outside.body));

const more = ctx => `<section class="sec lodging-more">
<div class="wrap">
${[lodge(ctx), campground(), rules(ctx), services(), backcountry(ctx), outside()].join('\n')}
</div>
</section>`;

export default {
  path: 'lodging/index.html',
  titles: pageTitles.lodging,
  updated: 'Sept. 11',
  description: 'Lodging and camping in Echo Basin National Park. A work of fiction.',
  main: ctx => [stay(), more(ctx)].join('\n'),
};
