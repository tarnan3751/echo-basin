// Copy for the History page (/history/). Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A list entry or timeline
// line that is only there for some stages is { text, from, until } (src/blocks.mjs).
//
// What must agree with what:
// - The outline of the history is fixed in the brief: 1887 survey (Amos Halloran, "four distinct returns"), silver
//   1891 to 1899, logging 1908 to 1914, Cathedral Stand marked 1912 and saved by Edith Marsh, forest reserve 1916,
//   lodge built 1925 to 1927 and opened 1927, cabins 1951, CCC 1935 (Pass Hut, Echo Point trail and rail), national
//   park 1938, Authority 1964, first boardwalk 1968. Sam's crew rebuilt the boardwalk over three summers (content.mjs,
//   rangers), finishing this summer. The page was last updated on March 4 (src/pages/history.mjs), so its timeline
//   ends with the second of those summers, last fall, and the third is not on it. At stage 4 it gains one line in the
//   log style for Sept. 16, the day the footer's date moves to.
// - The four cliffs and their times are the echo chart's (content.mjs `echo`): The Step 600 ft 1.1 s, Organ Wall
//   1,300 ft 2.4 s, Gray Wall 2,100 ft 3.8 s, Halloran Face 3,000 ft 5.5 s. Halloran's watch times in the notebook
//   (`pic.times`) are the same to the tenth, written as he would have, in fractions. His distances are worked at
//   1,100 ft a second and come out a little over the modern ones, as they would.
// - Echo Point at each stage, as on the Echo Point page: 2 count four and report a fifth, 3 closed to shouting ("please
//   don't test this"), 4 closed. June is gone from the 14th, Sam from the 16th. The lodge has 23 of its 24 rooms
//   empty at stage 4. The ranger station stops taking appointments at stage 4.
// - History never changes. Only the present-tense edges do: the line about hearing the echo, where the notebook is,
//   the lodge's last line, the last line of the timeline, the appointments line, and the intro at 5 and 6.
//
// The picture (src/scene-history.mjs) is two pages of Halloran's notebook as shown in the lobby case, with the case's
// printed label beside it. Every word on it is here, under `pic`. By stage, and nothing else ever changes on it:
//   2  June's penciled slip appears, tucked against the label (`pic.slip`).
//   3  a typed strip is pasted over the label's line about Echo Point (`pic.labelCard.strip`).
//   4  the label's last line ("On display in the lodge lobby.") is struck through in pen, with a note under it
//      (`pic.labelCard.moved`).
// Halloran's own pages are the same at every stage: four cliffs, four times.
export const historyPage = {
  titles: [
    'History | Echo Basin National Park',
    'History | Echo Basin National Park',
    'History: Four Echoes Since 1887 | Echo Basin National Park',
    "History: Please Don't Test the Echo | Echo Basin National Park",
    'History | Echo Basin',
    'History | Echo Basin',
    "Don't turn around",
  ],
  h1: 'History',
  intro: ["This is a short history of Echo Basin, put together from the records kept at the ranger station. If you know something we've got wrong, tell us at the station.", {
    5: 'This page is no longer being updated.',
    6: "You're already in the record.",
  }],

  first: {
    h2: 'The first people',
    paras: [
      'People have lived in and traveled through the basin for at least 9,000 years. Stone tools and old hearths have been found along the north shore of the lake and in Cedar Gap, and there are camp sites near Halloran Meadows that were used over many summers.',
      'The Authority consults the tribes whose homelands include the basin before any work that could disturb a site, and about the names we put on maps and signs.',
      'Archaeological sites are protected by federal law. If you find something that looks old, leave it where it is and tell a ranger.',
    ],
  },

  survey: {
    h2: 'The 1887 survey',
    paras: [
      "In August 1887 a government survey party of six under Amos Halloran spent nineteen days in the basin. They mapped the lake shore and crossed the pass on September 2. Lewis Dunning, the party's topographer, drew the first map of the basin from their notes.",
      'On August 23 Halloran and Dunning climbed the bluff above their camp, which is now Echo Point. Dunning shouted and Halloran timed what came back with his watch. His notebook entry for that day is the first written account of the echo: "four distinct returns," from four walls of rock below the meadows. He sketched the slope, lettered the cliffs A to D and wrote down each time. His times match the park\'s echo chart to a tenth of a second.',
      ["Halloran's granddaughter gave the notebook to the park in 1966. It's in a glass case in the lodge lobby, open to that page.", {
        4: 'The notebook was moved from the lodge lobby to the ranger station on the 16th.',
      }],
      ["You can hear the same four echoes from the rail at Echo Point. It's about an hour there and back from the lodge.", {
        1: "You can hear the same four answers from the rail at Echo Point. It's about an hour there and back from the lodge.",
        2: 'You should hear the same four from the rail at Echo Point. If you count a fifth, tell a ranger what time it was.',
        3: "Echo Point is closed to shouting until further notice, so please don't test this.",
        4: 'Echo Point is closed.',
      }],
    ],
  },

  silver: {
    h2: 'Silver, 1891 to 1899',
    paras: [
      'Prospectors found silver below Echo Pass in 1890 and filed the first claims the next spring. In 1892, the busiest year, about forty men were working a dozen small claims above Halloran Creek. Most were given up after silver prices fell in 1893, and the last one, the Blue Jay, was abandoned in 1899.',
      "What's left is about a mile above Halloran Meadows on the Echo Pass trail: two caved-in tunnels, a tailings pile and the stone footing of a cabin. The tunnels are gated. Please stay off the tailings and leave anything you find where it is.",
    ],
  },

  cathedral: {
    h2: 'The fight for Cathedral Stand',
    paras: [
      'Logging reached the west end of the lake in 1908. The Tolliver Lumber Company cut the flats along the Echo River and floated the logs down to its mill. In 1912 it marked the old-growth stand on the north shore for cutting.',
      'Edith Marsh, a schoolteacher from Tolliver, spent the summers of 1912 and 1913 photographing the stand on glass plates with a borrowed camera. She sent prints to newspapers in the city and to anyone in government who would look at them. The cutting was put off in 1913, and the company left the basin the next year.',
      'In 1916 the basin was made a forest reserve, with Cathedral Stand inside it. Forty of her plates survive, and prints of six hang in the lodge dining room.',
    ],
  },

  lodge: {
    h2: 'The lodge',
    paras: [
      'Basin Lodge was built between 1925 and 1927 by the Echo Lake Hotel Company, to plans by Harold Vance, an architect from the city. The walls are cedar cut in the basin and the foundation is stone from the lake shore. It opened on June 18, 1927, with 24 rooms, at $4 a day with meals. The six cabins on the water were added in 1951.',
      'The lobby fireplace, the cedar posts and beams, the front desk and the main stair are all original. The Authority bought the lodge from the hotel company in 1967 and has run it ever since.',
      ["The lodge still has the 24 rooms it opened with, and on summer weekends they're usually all booked.", {
        4: 'As of the 16th, 23 of the 24 rooms are empty.',
      }],
    ],
  },

  ccc: {
    h2: 'The CCC years',
    paras: [
      'In 1935 the Civilian Conservation Corps set up a camp of about 180 men at Cedar Flats, where Loop B of the campground is now. They built the Pass Hut of stone and logs, cut the Echo Point trail with its nine switchbacks and set the iron rail at the top in concrete.',
      'The rail at Echo Point is still the one they set. The posts were reset in 1989.',
    ],
  },

  park: {
    h2: 'A national park, and the Authority',
    paras: [
      'Echo Basin National Park was established in 1938. It took in the old forest reserve and the high country up to the pass, 186,000 acres in all. In 1964 the Echo Basin Park Authority was created to run it, with a board of seven members.',
    ],
    // the paragraph ends with this link
    link: ['about/', 'About the Authority'],
    linkBefore: 'There is more on how the Authority works on the',
    linkAfter: 'page.',
  },

  names: {
    h2: 'Place names',
    intro: 'Where the names on the park map come from, as far as we know.',
    rows: [
      ['Echo Lake, Echo Point, Echo River', "Halloran's party named the lake in 1887, for the echo, and the river took its name from the lake. The bluff became Echo Point when the CCC built the trail."],
      ['Halloran Meadows, Halloran Creek', "Dunning put Halloran's name on the meadows on the 1887 map. Halloran crossed it out on his own copy and wrote \"Upper Meadows,\" but the printed map kept it."],
      ['The Step', 'Cliff A in the notebook. The CCC crew named it, because from the rail it looks like one stair.'],
      ['Organ Wall', 'Cliff B. The rock breaks into tall columns, like organ pipes.'],
      ['Gray Wall', "Cliff C. For the color of the rock. We don't know who first called it that."],
      ['Halloran Face', "Cliff D, the farthest. It was given Halloran's name in 1938, on the park's first map."],
      ['Cathedral Stand', "From the captions on Edith Marsh's photographs. The loggers' maps called it the North Side Block."],
      ['Corrie Peak', "For the corrie, or cirque, on its north side."],
      ['Mt. Tolliver', 'Named for the same man as the town, Jacob Tolliver, who ran freight wagons up the valley in the 1880s.'],
      ['Low Knob', "It's on the 1887 map. Nobody knows who named it."],
      ['Cedar Flats', "The CCC camp was Camp Cedar Flat. The campground kept the name and picked up an s along the way. Nobody's sure when."],
    ],
  },

  timeline: {
    h2: 'Timeline',
    entries: [
      { date: '1887', text: 'Halloran survey party maps the lake and crosses Echo Pass.' },
      { date: '1891', text: 'First silver claims filed below the pass.' },
      { date: '1899', text: 'Last claim, the Blue Jay, abandoned.' },
      { date: '1908', text: 'Logging reaches the west end of the lake.' },
      { date: '1912', text: 'Cathedral Stand marked for cutting. Edith Marsh starts photographing it.' },
      { date: '1916', text: 'The basin becomes a forest reserve.' },
      { date: '1927', text: 'Basin Lodge opens, June 18.' },
      { date: '1935', text: 'CCC crew builds the Pass Hut and cuts the Echo Point trail.' },
      { date: '1938', text: 'Echo Basin National Park established.' },
      { date: '1951', text: 'Six cabins added at the lodge.' },
      { date: '1964', text: 'Echo Basin Park Authority created.' },
      { date: '1968', text: 'First Cathedral Stand boardwalk.' },
      { date: 'Last fall', text: "Sam Whitlow's trail crew finishes its second summer rebuilding the Cathedral Stand boardwalk. One more to go." },
      { date: 'Sept. 16', text: 'S. Whitlow (trail crew) signed in at Cathedral Stand, 7 am. Not signed out.', from: 4 },
    ],
  },

  sources: {
    h2: 'Sources',
    paras: [
      "Everything on this page comes from records kept at the ranger station, including a typed copy of Halloran's notebook, Dunning's map, Edith Marsh's plates, the lodge plans and the CCC camp files.",
      ["You can see them by appointment on weekdays. Call the ranger line, 555-0142, a week ahead and tell us what you're looking for.", {
        4: 'Not at present.',
      }],
    ],
  },

  // The picture. cap and label follow the picture's own stage.
  pic: {
    cap: ["Pages 41 and 42 of Amos Halloran's 1887 field notebook, in the case in the lodge lobby.", {
      2: "Pages 41 and 42 of Halloran's notebook. The slip by the label is June's. Please leave it there.",
      3: "Pages 41 and 42 of Halloran's notebook. The office amended the label on the 13th.",
      4: "Pages 41 and 42 of Halloran's notebook. It went to the ranger station on the 16th, label and all.",
    }],
    label: ["Two pages of a field notebook from 1887. The right-hand page has a pen sketch of a slope rising in four steps to a meadow, the cliffs lettered A to D with times of 1 1/10, 2 2/5, 3 4/5 and 5 1/2 seconds, and handwritten notes that say \"Four distinct returns.\" The left-hand page has columns of survey bearings. Beside it is the case's printed label.", {
      2: "Two pages of Amos Halloran's 1887 field notebook, with his sketch of the four cliffs and their times, 1 1/10 to 5 1/2 seconds, and the words \"Four distinct returns.\" A penciled slip beside the label, signed J.H., says \"His times match mine to a tenth. No fifth in 1887.\"",
      3: "Two pages of Amos Halloran's 1887 field notebook, with his sketch of the four cliffs and their times. A penciled slip by the label says \"His times match mine to a tenth. No fifth in 1887.\" A typed strip pasted over the label's line about Echo Point says \"Closed to shouting until further notice.\"",
      4: "Two pages of Amos Halloran's 1887 field notebook, with his sketch of the four cliffs and their times. On the label, \"On display in the lodge lobby\" is crossed out in pen and \"Ranger station, 9/16\" written under it.",
    }],
    title: "Halloran's field notebook, 1887",
    sub: 'Basin Lodge, lobby case',
    // the notebook, in Halloran's hand
    page41: '41',
    page42: '42',
    head41: ['Sta.', 'Bearing', 'Ch.', ''],
    rows41: [
      ['24', 'N 71° E', '6.20', 'shore, sand'],
      ['25', 'N 64° E', '4.85', ''],
      ['26', 'N 58° E', '7.10', 'creek 8 ft'],
      ['27', 'N 80° E', '3.35', ''],
      ['28', 'N 49° E', '5.90', 'camp'],
      ['29', 'N 12° W', '2.40', 'up the bluff'],
      ['30', 'N 30° W', '1.75', 'rock'],
      ['31', '', '', 'top. See opp.'],
    ],
    note41: ['Aug. 22. Rain in the night.', 'Camp moved to the N. shore', 'near the head of the lake.'],
    date42: 'Aug. 23. Fair, wind light W.',
    station: 'Sta.',
    meadow: 'Meadow',
    looking: 'Looking N.W.',
    cliffs: ['A', 'B', 'C', 'D'],
    times: ['1 1/10 sec.', '2 2/5', '3 4/5', '5 1/2'],
    lines42: [
      'To the bluff above camp with Dunning.',
      'He shouted & I held the watch.',
      'Four distinct returns, from the four',
      'walls of rock below the meadow, each',
      'fainter than the last. Same, 3 trials.',
      'At 1,100 ft per sec. the walls stand',
      '605, 1,320, 2,090 & 3,025 ft off.',
    ],
    // the case's printed label
    labelCard: {
      title: 'Field notebook of Amos Halloran, 1887',
      meta: 'Pages 41 and 42. Ink on paper.',
      body: 'Halloran timed the echo on August 23, 1887, from the bluff now called Echo Point. His sketch letters the four cliffs A to D, nearest first, with the time of each return.',
      key: [['A', 'The Step'], ['B', 'Organ Wall'], ['C', 'Gray Wall'], ['D', 'Halloran Face']],
      last: 'All four can still be heard from the rail at Echo Point.',
      credit: 'Gift of the Halloran family, 1966.',
      where: 'On display in the lodge lobby.',
      strip: ['', { 3: 'Closed to shouting until further notice.' }],
      moved: ['', { 4: 'Ranger station, 9/16' }],
    },
    // June's slip, in pencil
    slip: ['', { 2: 'His times match mine to a tenth. No fifth in 1887.' }],
    slipSign: ['', { 2: 'J.H. 9/12' }],
  },
};
