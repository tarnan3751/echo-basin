// The Rangers page: the heading and intro and the list of four people are the two scored blocks. The photo has its
// own marker and the second person carries one.
// Under the people, three plain sections (src/content/rangers-more.mjs): where to find a ranger, what the rangers do,
// and getting hold of one. None of them scores. The last, whose words change most, carries a marker.
import { C } from '../content.mjs';
import { pageTitles } from '../content/split.mjs';
import { rangersMore as M } from '../content/rangers-more.mjs';
import { el, t, plate, esc, during } from '../html.mjs';
import { info, lede, para, paras, note, sub, table, to } from '../blocks.mjs';

const stations = () => info('stations', M.stations.h2, [lede(M.stations.lede), table({ head: M.stations.head, rows: M.stations.rows, min: 560, stack: true }), note(M.stations.note)].join('\n'));
const work = () => info('work', M.work.h2, [lede(M.work.lede), ...[...M.work.jobs, M.work.winter, M.work.uniform].map(([h, p]) => sub(h) + para(p))].join('\n'));
const contact = ctx => { const [a, link, b] = M.contact.jobs; return info('contact', M.contact.h2, [paras(M.contact.paras), `<p class="info__p"${during({ until: 4 })}>${esc(a)}${to(ctx, 'about/#jobs', link)}${esc(b)}</p>`].join('\n'), { mark: true }); };
const more = ctx => `<div class="wrap more">
${[stations(), work(), contact(ctx)].join('\n')}
</div>`;

const rangers = ctx => `<section class="sec rangers" id="rangers">
<div class="wrap">
  <div class="split" data-read="rangers">
    ${el('h1', 'mis', C.rangers.h2)}
    ${el('p', 'lede', C.rangers.intro)}
  </div>
  ${plate('rangers', { ar: '1200/604', arm: '740/570', cap: C.rangers.cap, eyes: '2:cursor 4:up' })}
  <ul class="people" data-read="people">${C.rangers.people.map((p, i) => `<li${i === 1 ? ' data-mark' : ''}><h3>${t(p.name)}</h3><p class="role">${t(p.role)}</p>${el('p', '', p.bio)}</li>`).join('')}</ul>
</div>
${more(ctx)}
</section>`;

export default {
  path: 'rangers/index.html',
  titles: pageTitles.rangers,
  updated: 'June 3',
  description: 'The rangers of Echo Basin National Park. A work of fiction.',
  main: ctx => rangers(ctx),
};
