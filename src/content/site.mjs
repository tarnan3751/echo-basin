// Words the footer gained with the park's plainer pages: where to write, the links to the two newer pages the menu
// does not carry (History is in the menu) and to the small print on the About page, and the line that says when a
// page was last changed.
// `more` and `legal` are plain links and do not change by stage, as the footer's second row never has.
// `updated` is the date line: each page gives the date it carries at stage 0 (`updated` in its module, src/pages.mjs),
// and from stage 2 every page carries the date of that stage's changes, as the Conditions page's own notes do.
// At stage 5 the line above it already says the page is no longer being updated, so this one keeps the 16th, and it
// keeps it at stage 6 as well: the pages that say "Updated just now" there say it in their own notes.
export const site = {
  address: 'Echo Basin Park Authority, P.O. Box 40, Tolliver',
  more: [['rules/', 'Park rules'], ['about/', 'About the Authority']],
  legal: [
    ['about/#accessibility', 'Accessibility statement'],
    ['about/#privacy', 'Privacy'],
    ['about/#terms', 'Terms and disclaimer'],
    ['about/#records', 'Public records'],
    ['about/#contact', 'Contact us'],
    ['about/#site-index', 'Site index'],
  ],
  updated: date => [`Last updated: ${date}`, { 2: 'Last updated: Sept. 12', 3: 'Last updated: Sept. 13', 4: 'Last updated: Sept. 16' }],
};
