// Copy for the plain sections on the Programs page (/programs/): This season, Junior Rangers, School and group visits,
// Volunteering and Good to know. Same conventions as src/content.mjs: each piece is a string or [base, { stage:
// alternate }], and a stage with no alternate keeps the most recent one. Calendar entries that are only there for
// some stages carry `until`, the last stage they are on the page (src/blocks.mjs). Note that this is the last stage
// shown, not the first one gone as in the table rows of src/content/programs.mjs. visitUntil and trailUntil do the
// same for a subheading and the paragraphs under it.
//
// Must agree at every stage with `programs` (src/content/programs.mjs: the intro, the table and its note) and `night`
// (src/content.mjs):
//   stage 2  the programs carry on, with small changes. The bulls haven't bugled this year. A third loon call.
//   stage 3  stay with the ranger the whole time, count your group by touch. The Echo Point talk is suspended from the
//            13th. The star talk is still on that night. Indoors by dusk. Trails open in daylight, the lodge is full.
//   stage 4  all programs cancelled. The last star talk was held Sept. 13. The fall wildlife count on the 14th found
//            eleven species. Sam has not signed out since the 16th. Cedar Flats closed on the 16th. The Pass Hut has
//            not been staffed since the 15th.
//   stage 5  "Programs are no longer listed." Future calendar entries are gone.
// Dates: Sept. 11 is a Wednesday, so the Saturdays are Sept. 7, 14, 21 and 28 and Sept. 30 is a Monday. Star talks are
// Fridays and Saturdays only, so the season's last one is Sat Sept. 28 and the hut's last staffed day is the 30th.
// Only the Junior Ranger activities turn at stage 3, once, and they stay written for children.
export const programsMore = {
  calendar: {
    h2: 'This season',
    lede: ['Special events, May to October. Schedules are posted at the lodge, the ranger station and both entrance stations.', {
      4: 'Everything after the 14th is cancelled.',
      5: 'No longer updated.',
      6: 'Updated just now.',
    }],
    entries: [
      { date: 'May 25', text: 'Opening weekend. Rangers at the trail register at the lodge trailhead with maps and trail reports, 9 am to 3 pm. Cedar Flats opens.' },
      { date: 'June 7', text: 'First star talk of the season.' },
      { date: 'July 13 and 14', text: "Wildflower weekend at Halloran Meadows. June leads a walk from the lodge trailhead at 8 am both days. It's a full day, so bring lunch." },
      { date: 'Aug. 10', text: 'Star party at the Pass Hut for the meteor shower, 9 pm to 1 am.' },
      { date: 'Aug. 31', text: 'Volunteer trail day, Cathedral Stand boardwalk.' },
      { date: 'Sept. 7, 14, 21 and 28', text: ['Elk bugling evenings on the lodge porch, 7 pm. A ranger brings a spotting scope.', {
        2: "Elk bugling evenings on the lodge porch, 7 pm. The bulls haven't bugled yet this year, but we're still holding these.",
        3: 'Elk evenings, now 6 to 7 pm, so everyone is inside by dusk.',
        4: 'Cancelled.',
      }], until: 4 },
      { date: 'Sept. 14', text: ['Fall wildlife count. Volunteers meet at the ranger station at 6 am.', {
        3: 'Fall wildlife count. Still on. Teams start at 8 am, work in pairs and stay on the trails.',
        4: 'Held. Eleven species counted.',
      }] },
      { date: 'Sept. 28', text: ["Volunteer trail day with Sam's crew on the Lakeshore Loop, 8 am to 2 pm.", { 4: 'Cancelled.' }], until: 4 },
      { date: 'Sept. 28', text: ['Last star talk of the season.', { 4: 'Cancelled. The last star talk was held Sept. 13.' }], until: 4 },
      { date: 'Sept. 30', text: ['Last day the Pass Hut is staffed.', { 3: 'Last day the Pass Hut is staffed. Not staffed after dark until then.', 4: 'The Pass Hut has not been staffed since the 15th.' }], until: 4 },
      { date: 'Oct. 31', text: ['Cedar Flats closes for the season.', { 4: 'Cedar Flats closed Sept. 16.' }], until: 4 },
    ],
  },

  junior: {
    h2: 'Junior Rangers',
    lede: ["Kids 6 to 12 can earn a Junior Ranger badge. It's free.", {
      4: 'Badges are on hold. Hang on to your booklet.',
      5: 'Not being issued.',
    }],
    body: 'Pick up a booklet at the ranger station, the lodge front desk or either entrance station. Kids 6 to 8 do any four activities and kids 9 to 12 do six. Most families spread it over a weekend.',
    subActs: 'Some of the activities',
    acts: [
      ['Give one good shout at Echo Point and count how many times it comes back.', {
        3: "Skip the Echo Point page for now. Please don't shout up there. If you hear somebody call your name from the trees, don't answer, even if it sounds like someone you know. Hold your grown-up's hand and walk back to the lodge. A ranger will still sign the page.",
      }],
      ['Find three different animal tracks and draw them. Try the mud along the Lakeshore Loop, early in the morning.', {
        3: "Find three different animal tracks and draw them. If you find a track that isn't on the card at the back of your booklet, don't draw it and don't follow it. Walk back the way you came and tell a ranger where it was.",
      }],
      ['Interview a ranger. Ask three questions and write down the answers.', {
        3: "Interview a ranger, indoors. Ask three questions and write down the answers. A real ranger won't know your name until you tell them.",
      }],
      'Sit still for five minutes and list every sound you hear.',
    ],
    subBadge: 'Getting your badge',
    badge: ["Bring the finished booklet to any ranger. They'll look it over, read you the pledge and sign the back page. The badge is wood, cut from cedar left over from the boardwalk.", {
      4: 'Nobody is signing booklets at present.',
    }],
  },

  groups: {
    h2: 'School and group visits',
    lede: ['Classes, scout troops and other groups can book a ranger by phone through the ranger station, 555-0142.', {
      3: 'Booked visits are going ahead. Classes stay with the ranger the whole time, and teachers count the class by touch at every stop.',
      4: "We're not booking visits at present.",
    }],
    rows: [
      ['When', 'Tuesday to Friday, May to mid-June and September to mid-October'],
      ['Book', ['Three weeks ahead. Fall dates are usually gone by the end of August.', { 4: 'Not taking bookings' }]],
      ['Group size', '10 to 35, with one adult for every eight students'],
      ['Cost', 'Free. Booked school groups pay no entrance fee.'],
    ],
    subVisit: 'The standard class visit',
    visitUntil: 3,
    visit: [
      ["About two and a half hours. The ranger meets the bus at the lodge trailhead and walks the class up to Echo Point to time the echoes, then looks for tracks along the Lakeshore Loop on the way back. Classes that can't do the climb get the Cathedral Stand boardwalk instead.", {
        3: 'For now the visit is the Cathedral Stand boardwalk only, finishing by 3 pm. Echo Point is left out.',
      }],
    ],
    subBus: 'Buses and lunch',
    bus: "Buses park in the upper lot at the lodge trailhead, not the lodge circle. Bring lunches. There are picnic tables on the lawn below the lodge, and the dining room doesn't serve lunch.",
  },

  volunteer: {
    h2: 'Volunteering',
    lede: ['No experience needed. Sign up at the ranger station or call the ranger line, 555-0142.', {
      4: 'Volunteer days are cancelled until further notice.',
      5: 'Not taking names.',
    }],
    subTrail: 'Trail work days',
    trailUntil: 3,
    trail: ["Sam's crew runs one on the last Saturday of each month, June to September, 8 am to 2 pm. Brushing, clearing drains, carrying boardwalk planks. We supply tools, gloves and hard hats.", {
      3: "Lakeshore Loop and the lodge trailhead only. Stay within sight of a crew member.",
    }],
    subScience: 'Citizen science',
    science: [
      ['Loon watch, May to August. An hour at dawn on the lodge dock counting loons and chicks.', {
        2: 'Loon watch. Finished for the year. If you hear a third loon from the wrong side of the lake, write down the time and tell the front desk.',
      }],
      ["Fall wildlife count, Sept. 14. Teams walk set routes and record every bird and mammal. You don't need to know your birds. Every team has somebody who does.", {
        4: 'Fall wildlife count. Held Sept. 14.',
      }],
    ],
    subHost: 'Campground hosts',
    host: ['A host lives at site A1 at Cedar Flats for a month or more, May to October, in their own RV. The site is free. Apply by March 1.', {
      4: 'Cedar Flats is closed.',
    }],
    rows: [
      ['Bring', 'Boots, long pants, rain gear, water and lunch'],
      ['Minimum age', '16, or 12 with a parent. Trail days are 14 and up.'],
    ],
    more: 'Longer-term volunteering and seasonal jobs are on the',
    moreLink: 'About page',
  },

  know: {
    h2: 'Good to know',
    lede: ['This applies to every program on the page.', {
      4: 'All programs are cancelled until further notice.',
      5: 'No longer updated.',
    }],
    items: [
      "Programs are free and you don't need to book, except for groups.",
      'Programs can be cancelled for weather, usually wind or lightning at the pass. The lodge front desk posts changes by 6 am.',
      'Dress for it. The star talk is often near freezing, even in July.',
      'No pets. Service animals are welcome.',
      ['Children under 16 come with an adult.', { 3: "Children under 16 stay within arm's reach of an adult the whole time." }],
    ],
    subAccess: 'Getting to each program',
    access: [
      ['Canoe tour', 'The dock is level with the path from the lodge, and staff can help you in and out of a canoe.'],
      ['Echo Point talk', ['1.1 miles round trip on a dirt trail, 790 feet of climbing', { 4: 'Closed' }]],
      ['Star talk', "About five miles up the Echo Pass trail. There's no road."],
      ['Old-growth walk', ['Flat boardwalk, wheelchair accessible', { 4: 'Closed' }]],
    ],
    more: 'For the rest of the park, see',
    moreLink: 'Accessibility',
  },
};
