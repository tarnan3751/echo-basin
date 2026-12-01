// The plain reading that fills out a page under its main content: hours tables, fee tables, lists of rules, dated
// notices. Every piece is laid out the way the Plan page lays out its sections (.info in src/site.css): the heading
// in the left-hand column and the reading in the right-hand one, with a rule above. A page puts a run of them in
// <div class="wrap more">, or straight into a .wrap that already holds .info sections.
//
// Words are pieces, as everywhere on the site: a string, or [base, { stage: alternate }] (src/html.mjs). Where a
// list entry or a table row is only there for some stages it is an object instead: { text, from, until } for an
// entry and { cells, from, until } for a row, from and until being the first and last stage it is on the page.
//
// None of these score: a section added to an existing page with info() carries no data-read, so the page's score is
// what it was (src/runtime.js, RULES). `mark: true` gives the section a marker, which is somewhere for a stage that
// is already due to fire and adds nothing to the score. A new page names its scored sections with `read`.
import { esc, el, w, during } from './html.mjs';

const when = x => during({ from: x.from, until: x.until });
const isEntry = x => x && !Array.isArray(x) && typeof x === 'object';

// One section: id (for links to it), its heading and the HTML of its body.
export const info = (id, h2, body, { read, mark } = {}) => `<section class="info" id="${esc(id)}"${read ? ` data-read="${esc(read)}"` : ''}>
  ${el('h2', 'mis', h2)}
  <div class="info__body"${mark ? ' data-mark' : ''}>
${body}
  </div>
</section>`;

// the opening paragraph of a section, an ordinary paragraph, several of them, and a small grey note under a block
export const lede = p => el('p', 'lede', p);
export const para = p => isEntry(p) ? el('p', 'info__p', p.text, when(p)) : el('p', 'info__p', p);
export const paras = ps => ps.map(para).join('\n');
export const note = p => el('p', 'note', p);
// a subheading inside a section's body
export const sub = h => el('h3', 'info__h', h);

// terms and their values, one to a line: [[term, value], ...] (the Plan page's hours)
export const defs = rows => `<dl class="hours">${rows.map(r => { const [k, v] = isEntry(r) ? r.cells : r; return `<div${isEntry(r) ? when(r) : ''}><dt>${w(k)}</dt>${el('dd', '', v)}</div>`; }).join('')}</dl>`;

// a plain list, and a numbered one for steps taken in order
const li = x => isEntry(x) ? el('li', '', x.text, when(x)) : el('li', '', x);
export const list = items => `<ul class="info__list">${items.map(li).join('')}</ul>`;
export const steps = items => `<ol class="info__steps">${items.map(li).join('')}</ol>`;

// A table. head: the column heads. rows: each an array of cells, the first of which is the row's own heading.
// min: the narrowest the table is drawn, in pixels, before it scrolls sideways on a small screen (520 unless given).
// stack: for a table with too many columns to read on a phone. Below 700 pixels each row is set as a block, the row's
// heading first and each cell under it after its column's head, so nothing has to be scrolled sideways.
const plain = x => Array.isArray(x) ? x[0] : x;
export const table = ({ head, rows, min, stack }) => `<div class="tbl-wrap"><table class="tbl tbl--info${stack ? ' tbl--stack' : ''}"${min ? ` style="--min:${+min}px"` : ''}>
  <thead><tr>${head.map(h => `<th scope="col">${w(h)}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(r => { const cells = isEntry(r) ? r.cells : r; return `<tr${isEntry(r) ? when(r) : ''}>${cells.map((c, i) => i ? el('td', '', c, stack && plain(head[i]) ? ` data-th="${esc(plain(head[i]))}"` : '') : `<th scope="row">${w(c)}</th>`).join('')}</tr>`; }).join('\n  ')}</tbody>
</table></div>`;

// questions and answers: [[question, answer], ...]
export const faq = items => `<div class="faq">${items.map(([q, a]) => `<div class="faq__item"><h3>${w(q)}</h3>${el('p', '', a)}</div>`).join('')}</div>`;

// dated entries, as the Conditions page's log has them: [{ date, text, from, until }, ...]
export const dated = entries => `<ul class="log__list">${entries.map(e => `<li${when(e)}><span class="log__date">${w(e.date)}</span>${el('p', '', e.text)}</li>`).join('')}</ul>`;

// a link to another page of the site, or to a place on one ('rules/#fires'), from the page whose context is ctx
export const to = (ctx, address, words) => { const [page, hash] = address.split('#'); return `<a href="${esc(ctx.url(page) + (hash ? '#' + hash : ''))}">${w(words)}</a>`; };
