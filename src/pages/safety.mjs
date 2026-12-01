// The Safety page: the rules, the trail register and the staff memo are its three scored blocks, and the memo scores
// only once it is there. The third rule carries a marker and so do the documents, on the register, which is there at
// every stage.
// The three are one grid. Until the memo exists the register stands in the right-hand column beside the rules; from
// stage 3 the memo takes that column and the register goes under the rules, as it was on the long page (site.css).
// The register shows only the lines its stage can know (bible 9.4), always seven. The seven ordinary early lines
// (registerEarly) drop off one or more at a time as the later lines arrive: Sep 5 is gone from stage 2, Sep 6 from
// stage 3, and Sep 7 to 11 from stage 4. R. Castellanos signs out on the 12th and is there from stage 2, the Kesslers'
// walk on the 13th from stage 3, and the five people who have not signed out from stage 4, when "Seven people signed
// in last week. Five of them haven't signed out" is said. The memo is dated the 13th and is not there before stage 3
// (bible 9.3).
import { C } from '../content.mjs';
import { pageTitles, registerEarly } from '../content/split.mjs';
import { safetyMore as M } from '../content/safety-more.mjs';
import { esc, t, el, w, during, row } from '../html.mjs';
import { info, lede, para, paras, note, sub, defs, list, steps, to } from '../blocks.mjs';

const EARLY_UNTIL = [1, 2, 3, 3, 3, 3, 3];
const REG_FROM = { 'R. Castellanos': 2, 'D. Kessler +1': 3 };
const regRows = [
  ...registerEarly.map((r, i) => [r, { until: EARLY_UNTIL[i] }]),
  ...C.reg.rows.map(r => [r, { from: REG_FROM[r[1]] ?? 4 }]),
];
// The long sections under the grid: water, weather, getting lost or hurt (the one whose words change most, so it
// carries the marker), roads, and emergencies. None of them scores (src/blocks.mjs).
const linked = (ctx, [before, words, after], address) => `<p class="note">${w(before)}${to(ctx, address, words)}${w(after)}</p>`;
const more = ctx => `<div class="wrap more">
${info('water', M.water.h2, [lede(M.water.lede), paras(M.water.paras), sub(M.water.crossH), para(M.water.cross), sub(M.water.drinkH), para(M.water.drink)].join('\n'))}
${info('weather', M.weather.h2, [lede(M.weather.lede), sub(M.weather.coldH), para(M.weather.cold), sub(M.weather.lightningH), para(M.weather.lightning), sub(M.weather.snowH), paras(M.weather.snow), sub(M.weather.heatH), para(M.weather.heat)].join('\n'))}
${info('lost', M.lost.h2, [lede(M.lost.lede), steps(M.lost.steps), sub(M.lost.reportH), para(M.lost.report), list(M.lost.ask), sub(M.lost.searchH), para(M.lost.register), para(M.lost.time)].join('\n'), { mark: true })}
${info('roads', M.roads.h2, [lede(M.roads.lede), paras(M.roads.paras), linked(ctx, M.roads.note, 'rules/')].join('\n'))}
${info('emergencies', M.emergencies.h2, [lede(M.emergencies.lede), para(M.emergencies.phonesIntro), defs(M.emergencies.phones), paras(M.emergencies.paras), linked(ctx, M.emergencies.note, 'wildlife/#encounters')].join('\n'))}
</div>`;
const safety = ctx => `<section class="sec safety" id="safety">
<div class="wrap">
  ${el('h1', 'mis', C.safety.h2)}
  <div class="safety__grid">
    <ol class="rules" data-read="rules">${C.safety.rules.map((r, i) => `<li${i === 2 ? ' data-mark' : ''}><h3>${t(r[0])}</h3>${el('p', '', r[1])}</li>`).join('')}</ol>
    <article class="doc doc--reg" data-read="register" data-mark="0.3" aria-label="Trail register">
      <p class="doc__head">${t(C.reg.head)}</p>
      <table><thead><tr><th>Date</th><th>Name</th><th>Trail</th><th>In</th><th>Out</th></tr></thead><tbody>
      ${regRows.map(r => row(r)).join('\n      ')}
      <tr id="you-row" data-from="5" style="display:none"><td class="r-date"></td><td>${t(C.reg.you)}</td><td>${t(C.reg.youTrail)}</td><td class="r-in"></td><td>&mdash;</td></tr>
      </tbody></table>
    </article>
    <article class="doc doc--memo" data-read="memo" aria-label="Staff memo"${during({ from: 3 })}>
      <p class="doc__head">${t(C.memo.head)}</p>
      <p class="doc__meta">${C.memo.meta.map(m => esc(m)).join('<br>')}</p>
      <ol>${C.memo.lines.map(l => `<li>${l.map(part => typeof part === 'string' ? esc(part) : `<span class="rd" data-lift="${part[0]}">${esc(part[1])}</span>`).join('')}</li>`).join('')}</ol>
      <p class="doc__hand" data-from="5" style="display:none">${esc(C.memo.hand)}</p>
      <span class="stamp">${t(C.memo.stamp)}</span>
    </article>
  </div>
</div>
${more(ctx)}
</section>`;

export default {
  path: 'safety/index.html',
  titles: pageTitles.safety,
  updated: 'May 20',
  description: 'Safety rules and the trail register for Echo Basin National Park. A work of fiction.',
  main: ctx => safety(ctx),
};
