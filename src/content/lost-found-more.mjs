// Copy for "How lost and found works", the one plain section under the board on the Lost and found page
// (/lost-and-found/). Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }],
// and a stage with no alternate keeps the most recent one. A row that is only on the page for some stages is
// { cells, until }.
// It thins out with the page above it (src/content/lost-found.mjs): five rows through stage 4, one at stage 5, and
// the whole section is gone at stage 6, when the board holds only the reader's tag.
// Must agree with the claim line (front desk pickup, ranger line 555-0142, mail it to you; daylight only at 3; front
// desk not answering at 4), the footer, and src/content/rangers-more.mjs (valuables in the safe at the ranger station).
// Rows are [label, text].
export const lostFoundMore = {
  h2: 'How lost and found works',
  rows: [
    { cells: ['Handing something in', ["Bring it to the lodge front desk, either entrance station or the ranger station, and tell them where and when you found it. If it's too heavy to carry out, leave it and tell a ranger which trail and about how far along.", {
      3: 'Bring it to the lodge front desk, either entrance station or the ranger station, before dusk.',
      4: 'Hand things in at the ranger station, in daylight.',
    }]], until: 4 },
    { cells: ['How long we keep things', ["Sixty days. After that, clothing, bottles and camping gear go to a thrift shop in Tolliver. We can't keep food, opened drinks, wet clothing or single socks, so those go out with the trash the same day.", {
      4: 'Everything handed in since Sept. 11 is being kept until further notice. Nothing is going to Tolliver.',
      5: 'Indefinitely.',
    }]] },
    { cells: ['Wallets, keys and phones', "These are logged the day they come in and locked in the safe behind the lodge front desk. If there's a name or a number to go on, we'll try to reach you. To pick one up you'll need to describe it, and for a wallet, show ID."], until: 4 },
    { cells: ['Claiming by phone or mail', ["If you've already gone home, call the ranger line and tell us what you lost, where, and on what day. If we have it, we'll mail it to you with a bill for the postage. You can also write to Echo Basin Park Authority, P.O. Box 40, Tolliver. Put a phone number in the letter.", {
      4: 'Nothing is being mailed out until further notice.',
    }]], until: 4 },
    { cells: ['Lost on a trail or in the lake', ["Most things dropped on a trail get handed in within a day or two, so give it a few days before you give up. Anything that goes over the rail at Echo Point is gone. Please don't climb down after it. The lake is 260 feet deep off the dock, so anything dropped there is gone too.", {
      3: 'Tell the front desk which trail. The 6 pm sweep will look for it.',
      4: "We aren't going out to look for anything.",
    }]], until: 4 },
  ],
};
