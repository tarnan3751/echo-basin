// The Park rules page: the heading and introduction with the notice board picture, then the orders in force, the
// general rules (sections 1 to 18 and the schedule of fines), permits, and enforcement and appeals.
// Scored: the introduction (rules), orders, the general rules in two halves (general, general-2), permits and
// enforcement, six in all, and the picture. Markers: the orders and the permits, besides the picture's own.
// The ids orders, general and permits are linked to from other pages (rules/#orders, rules/#general, rules/#permits).
//
// An order is a dated entry in the Conditions page's log style: the date and the order's number on the left, and on
// the right its title (kind and subject, as the Banff bulletins set them), its provision and who issued it. The
// general rules are numbered sections, each a heading and its provisions lettered (a), (b), (c) by the stylesheet
// (src/css/rules.css).
import { rulesPage as P } from '../content/rules.mjs';
import { esc, el, w, during, plateOr } from '../html.mjs';
import { info, lede, para, note, sub, defs, steps, table, to } from '../blocks.mjs';

const order = o => `<li${during({ from: o.from, until: o.until })}><span class="log__date">${esc(o.date)}<span class="rules__no">Order ${o.no}</span></span><div>
  <h3 class="rules__title">${esc(`${o.kind}: ${o.subject}`)}</h3>
  ${el('p', '', o.text)}
  ${el('p', 'rules__by', o.by)}
</div></li>`;

const orders = () => info('orders', P.orders.h2, `${lede(P.orders.intro)}
<ul class="log__list rules__orders">${P.orders.list.map(order).join('\n')}</ul>`, { read: 'orders', mark: true });

const section = (ctx, s) => `<div class="rules__sec">
  ${sub(s.h)}
  <ol class="rules__prov">${s.items.map(x => el('li', '', x)).join('')}</ol>${s.see ? `
  <p class="note">${to(ctx, ...s.see)}</p>` : ''}
</div>`;

const general = ctx => { const G = P.general, half = 9;
  return info('general', G.h2, `${lede(G.intro)}
<div data-read="general">${G.sections.slice(0, half).map(s => section(ctx, s)).join('\n')}</div>
<div data-read="general-2">${G.sections.slice(half).map(s => section(ctx, s)).join('\n')}
${table({ head: G.finesHead, rows: G.fines, min: 300 })}</div>`); };

const permits = () => { const B = P.permits.back, S = P.permits.special;
  return info('permits', P.permits.h2, `${lede(P.permits.intro)}
${sub(B.h)}
${defs(B.terms)}
${steps(B.steps)}
${sub(S.h)}
${para(S.intro)}
${table({ head: S.head, rows: S.rows, min: 300 })}
${note(S.note)}`, { read: 'permits', mark: true }); };

const enforce = ctx => info('enforcement', P.enforce.h2, `${P.enforce.items.map(para).join('\n')}
<p class="note">${to(ctx, ...P.enforce.see)}</p>`, { read: 'enforcement' });

const main = ctx => `<section class="sec rules-page" id="rules">
<div class="wrap">
  <div class="split" data-read="rules">
    ${el('h1', 'mis', P.h1)}
    <div>
      ${el('p', 'lede', P.intro)}
      <p class="rules__copy">${w(P.copy)}</p>
    </div>
  </div>
  ${plateOr('rules', { cls: 'plate--info', ar: '900/560', arm: '360/900', cap: P.pic.cap, label: P.pic.label })}
</div>
<div class="wrap more">
${[orders(), general(ctx), permits(), enforce(ctx)].join('\n')}
</div>
</section>`;

export default {
  path: 'rules/index.html',
  titles: P.titles,
  updated: 'Aug. 28',
  description: 'Park rules for Echo Basin National Park: the orders in force, the general rules, and how to get a backcountry or special use permit. A work of fiction.',
  main,
};
