// Copy for the Park rules page (/rules/): the introduction, the orders in force, the general rules, permits, and
// enforcement and appeals, with the notice board picture's caption and alt text.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one. An order or a fine row is an object; `from` and `until` are the first and last
// stage it is on the page (absent means from 0, or to 6).
//
// What must agree with what:
// - Fees, hours, limits and distances are the brief's shared numbers, and must match the Plan, Lodging, Safety and
//   Wildlife pages: pass $30 (motorcycle $25, on foot or bicycle $15, under 16 free, annual $55), campsite rules
//   (six people, two tents, two vehicles, 14 nights in 30 days, generators 8 to 10 am and 4 to 6 pm, check-in 2 pm,
//   check-out 12 noon), quiet hours 10 pm to 6 am, leash 6 ft, 25 yards from elk and deer and 100 from bears, speed
//   limits 35 and 15 mph, chains November 1 to April 1, backcountry permit $12 a group.
// - The orders are the site's dated record. Each one restates something the site already says on that date: the
//   ticker, the Conditions log (src/content/conditions.mjs), `safety`, `stay` and `memo` in src/content.mjs, and
//   src/content/plan.mjs. Their words are the site's: "Not issued after 12 noon.", "Not being issued.", 0.4 mi NE.
//   Numbers run 9 to 27 and are never reused. Orders 9 to 12 are the summer's, 13 to 15 are Sept. 12 (stage 2),
//   16 to 21 Sept. 13 (stage 3), 22 and 23 Sept. 14 and 24 to 26 Sept. 16 (stage 4), and 27 is the last (stage 5).
// - The general rules do not change. Five provisions gain a bracketed cross-reference at the stage the order that
//   overrides them first appears: 1 hours (Order 16), 3 Cedar Flats (Order 24), 5 fires (Order 18), 13 quiet hours
//   (Order 14) and Echo Point (Order 17).
// - The notice board picture (src/scene-rules.mjs) letters each order's sheet from `no`, `kind` and `subject` here.
//   Which sheets are up at which stage is decided there, and must follow the list: a sheet goes up at the stage its
//   order first appears and comes down when it is rescinded or replaced. Keep subjects short enough for a sheet.
const ORD = 'Issued by I. Okafor, Chief Ranger';
const DIR = 'Issued by I. Okafor, Acting Director';
const sup = (text, stage, no) => [text, { [stage]: `${text} [Superseded by Order ${no}.]` }];

export const rulesPage = {
  titles: [
    'Park Rules | Echo Basin National Park',
    'Park Rules | Echo Basin National Park',
    'Park Rules and Orders | Echo Basin National Park',
    'Park Rules: Indoors by 7:42 | Echo Basin National Park',
    'Park Rules: Closed Areas | Echo Basin',
    'Park Rules | Echo Basin',
    "Don't turn around",
  ],
  h1: 'Park rules',
  intro: ['These are the rules for Echo Basin National Park. The board of the Echo Basin Park Authority adopts the general rules and can amend them at any regular meeting. Between meetings the Chief Ranger may issue temporary orders that close an area or restrict an activity, at any time and without notice. Where an order in force and a general rule disagree, the order applies.', {
    1: 'These are the rules for Echo Basin National Park. The board of the Echo Basin Park Authority adopts the general rules and can amend them at any regular meeting. Between meetings the Chief Ranger may issue temporary orders that close an area or restrict an activity, at any hour and without notice. Where an order in force and a general rule disagree, the order applies.',
  }],
  copy: 'The general rules were adopted on March 12 and last amended on June 11. Where another page of this site gives a shorter version, this page is correct. The official copy is the printed one, kept in a binder at the ranger station and the lodge front desk.',

  pic: {
    // Lettering on the board itself: the header plank, the eight plaques of standing rules (two lines each), the slip
    // pasted over the quiet hours from stage 2, and the head of every order sheet. The sheets' own words are the
    // orders' `no`, `kind` and `subject` below.
    board: {
      head: 'BASIN LODGE TRAILHEAD',
      plaques: [
        ['Dogs on leash', '6 ft or shorter'],
        ['Fires in rings', 'only'],
        ['Pack it in,', 'pack it out'],
        ['Stay on', 'the trail'],
        ['No drones', ''],
        ['Quiet hours', '10 pm to 6 am'],
        ['Food in the', 'bear locker'],
        ['Speed limit', '35 mph'],
      ],
      slip: 'Dusk to 6 am',
      sheetHead: 'ECHO BASIN PARK AUTHORITY',
    },
    cap: ['Notice board at the Basin Lodge trailhead. Orders in force are pinned up on the right.', {
      2: 'Notice board at the Basin Lodge trailhead, Sept. 12.',
      3: 'Notice board at the Basin Lodge trailhead, Sept. 13. Read it before you set out.',
      4: 'Notice board at the Basin Lodge trailhead, Sept. 16.',
      5: 'Notice board at the Basin Lodge trailhead. Order 27 is the only one still up.',
      6: 'Notice board at the Basin Lodge trailhead. Nothing is posted.',
    }],
    label: ['The notice board at the Basin Lodge trailhead: eight plaques with the standing rules (dogs on a leash, fires in rings only, pack it out, stay on the trail, no drones, quiet hours 10 pm to 6 am, use the bear lockers, speed limit 35), and two orders pinned beside them, Order 11 on the Lakeshore Rd paving and Order 12, campfires in fire rings only.', {
      2: 'The notice board at the Basin Lodge trailhead. A slip reading "Dusk to 6 am" is pasted over the quiet hours on its plaque, and Order 13, Lakeshore Rd gate locks at dusk, is pinned up beside Orders 11 and 12.',
      3: 'The notice board at the Basin Lodge trailhead. Orders 16 to 19 are pinned over the plaques: all persons indoors by 7:42 pm, no shouting, singing or whistling, no campfires and no lights outside after dusk, and all ground above 7,500 ft closed. Order 12 has been taken down.',
      4: 'The notice board at the Basin Lodge trailhead, almost covered. Orders 22 to 26 are pinned over the plaques: Echo Point closed, all ground north of the lake above 3,760 ft closed, Cedar Flats closed, Lakeshore Rd closed past the boat launch, and a conditions advisory for the whole basin.',
      5: 'The notice board at the Basin Lodge trailhead. The orders have been taken down, leaving the pins and torn corners. One sheet is left up, Order 27, closing the park.',
      6: 'The notice board at the Basin Lodge trailhead. Every sheet has been taken down. Only pins and torn corners are left.',
    }],
  },

  orders: {
    h2: 'Orders in force',
    intro: ['Temporary orders issued by the Chief Ranger or the acting director. An order stays in force until the date it gives, or until it is rescinded. Orders are also posted at the trailheads. Newest first.', {
      5: 'No orders have been issued since Sept. 16.',
      6: 'None of these apply where you are.',
    }],
    // each: no, date, kind and subject (the title), text, by. board: stages its sheet is on the notice board.
    list: [
      { no: 27, date: 'Sept. 16', from: 5, kind: 'AREA CLOSURE', subject: 'The park', text: 'Closed.',
        by: 'Issued by I. Okafor, Acting Director. Witnessed by I. Okafor, Chief Ranger.' },
      { no: 26, date: 'Sept. 16', from: 4, kind: 'CONDITIONS ADVISORY', subject: 'Whole basin', by: DIR,
        text: 'A conditions advisory is in effect for the whole basin from dusk on September 16. All persons are to remain indoors. Conditions were last reported 0.4 mi northeast of the lodge. For the purposes of this order, "indoors" does not include a tent.' },
      { no: 25, date: 'Sept. 16', from: 4, kind: 'ROAD CLOSURE', subject: 'Lakeshore Rd past the boat launch', by: DIR,
        text: 'Lakeshore Rd is closed to all vehicles past the boat launch. Authority vehicles are exempt. This order replaces Order 13.' },
      { no: 24, date: 'Sept. 16', from: 4, kind: 'CAMPGROUND CLOSURE', subject: 'Cedar Flats', by: DIR,
        text: 'Cedar Flats Campground is closed, including group sites G1 and G2. Tents and other property at the sites are to be left where they are until further notice.' },
      { no: 23, date: 'Sept. 14', from: 4, kind: 'AREA CLOSURE', subject: 'All ground north of the lake above 3,760 ft', by: ORD,
        text: 'This order extends Order 19. All ground north of Echo Lake above 3,760 ft is closed, including the Cathedral Stand, Echo Point, Halloran Meadows and Echo Pass trails. The Lakeshore Loop remains open.' },
      { no: 22, date: 'Sept. 14', from: 4, kind: 'AREA CLOSURE', subject: 'Echo Point', by: ORD,
        text: 'Echo Point, the rail and the Echo Point trail are closed to all persons, staff included.' },
      { no: 21, date: 'Sept. 13', from: 3, kind: 'RESTRICTED ACTIVITY', subject: 'Paper maps with a straight line', by: ORD,
        text: 'Any paper map of the park with a straight line on it that is not on the Authority\'s map must be handed in at an entrance station, the ranger station or the lodge front desk. Staff will give you another map.' },
      { no: 20, date: 'Sept. 13', from: 3, until: 4, kind: 'RESTRICTED ACTIVITY', subject: 'Backcountry permits not issued after 12 noon', by: ORD,
        text: ['Backcountry permits are issued at the ranger station between 8 am and 12 noon only. A party must reach its first camp before dusk.', {
          4: 'Rescinded Sept. 16. Backcountry permits are not being issued.',
        }] },
      { no: 19, date: 'Sept. 13', from: 3, kind: 'AREA CLOSURE', subject: 'All ground above 7,500 ft', by: ORD,
        text: 'All ground in the park above 7,500 ft is closed to the public until further notice.' },
      { no: 18, date: 'Sept. 13', from: 3, kind: 'FIRE AND LIGHT RESTRICTION', subject: 'No campfires, no lights outside after dusk', by: ORD,
        text: 'Campfires are prohibited everywhere in the park, including in fire rings. Lanterns, headlamps, flashlights and other lights may not be used outside after dusk. For the purposes of this order, "light" includes the screen of a telephone. This order replaces Order 12.' },
      { no: 17, date: 'Sept. 13', from: 3, kind: 'RESTRICTED ACTIVITY', subject: 'No shouting, singing or whistling', by: ORD,
        text: 'Shouting, singing, whistling and calling out are prohibited everywhere in the park at all hours, including at Echo Point. Answering a voice calling from off the trail or from outside a tent is prohibited, including a voice that uses your name or sounds like someone you know.' },
      { no: 16, date: 'Sept. 13', from: 3, kind: 'RESTRICTED ACTIVITY', subject: 'All persons indoors by 7:42 pm', by: ORD,
        text: 'All persons in the park must be indoors from 7:42 pm until 7 am. All trails close at dusk, and rangers sweep the trails from 6 pm. For the purposes of this order, "indoors" means inside a building, a closed vehicle or a closed tent.' },
      { no: 15, date: 'Sept. 12', from: 2, until: 4, kind: 'AREA CLOSURE', subject: 'Cathedral Stand, boardwalk only', by: ORD,
        text: ['All ground in Cathedral Stand off the boardwalk loop is closed, including the dirt trail to the upper loop. The boardwalk remains open.', {
          3: 'All ground in Cathedral Stand off the boardwalk loop is closed. The boardwalk closes at 5 pm daily. Amended Sept. 13.',
          4: 'Superseded by Order 23, Sept. 14.',
        }] },
      { no: 14, date: 'Sept. 12', from: 2, kind: 'RESTRICTED ACTIVITY', subject: 'Quiet hours from dusk to 6 am', by: ORD,
        text: 'At Cedar Flats Campground and Basin Lodge, quiet hours begin at dusk instead of 10 pm and end at 6 am.' },
      { no: 13, date: 'Sept. 12', from: 2, until: 4, kind: 'RESTRICTED ACTIVITY', subject: 'Lakeshore Rd gate locks at dusk', by: ORD,
        text: ['The Lakeshore Rd gate is locked at dusk, 7:42 pm, and unlocked at 7 am. Vehicles inside the gate when it is locked stay inside until it is unlocked.', {
          4: 'Superseded by Order 25, Sept. 16.',
        }] },
      { no: 12, date: 'Aug. 28', until: 4, kind: 'FIRE RESTRICTION', subject: 'Campfires in fire rings only', by: ORD,
        text: ['Fire danger is moderate. Campfires are permitted only in the metal fire rings at Cedar Flats Campground, including the group sites. Fires on beaches, at trailheads, at picnic areas and in backcountry camps are prohibited.', {
          3: 'Superseded by Order 18, Sept. 13.',
        }] },
      { no: 11, date: 'Aug. 26', until: 4, kind: 'ROAD WORK', subject: 'Lakeshore Rd near mile 4', by: ORD,
        text: 'Lakeshore Rd is down to one lane between mile 3.5 and mile 4.5 for paving, 7 am to 5 pm on weekdays. Flaggers control traffic. Expect delays of up to 15 minutes. Stopping in the work zone is prohibited.' },
      { no: 10, date: 'July 30', until: 4, kind: 'RESTRICTED ACTIVITY', subject: 'Catch and release only, Cathedral Creek', by: ORD,
        text: 'Because of low summer flows, every fish caught in Cathedral Creek must be released at once. Bait is prohibited. Only artificial flies and lures with a single barbless hook may be used. In force until October 31.' },
      { no: 9, date: 'April 26', until: 4, kind: 'SEASONAL CLOSURE', subject: 'Loon nesting coves, Echo Lake', by: ORD,
        text: 'The two coves east of Cedar Flats marked with white buoys are closed to boats and swimmers from May 1 to September 30 while the loons nest. Entering the buoyed area is prohibited.' },
    ],
  },

  general: {
    h2: 'General rules',
    intro: 'Sections 1 to 18 apply throughout the park, at all hours, unless an order in force says otherwise. Anything prohibited here is prohibited without a permit or the written approval of the Chief Ranger.',
    // Sections 1 to 9 and 10 to 18 are read as two halves.
    sections: [
      { h: '1. Hours and closures', items: [
        ['The park is open 24 hours a day, all year, except where closed by order.', { 3: 'The park is open 24 hours a day, all year, except where closed by order. [Superseded by Order 16.]', 5: 'The park is open 24 hours a day, all year, except where closed by order. [Superseded by Order 27.]' }],
        'The Chief Ranger may close any area, trail, road or building for public safety or to protect park resources. Closures are posted at the site.',
        'Entering a closed area is prohibited.',
      ] },
      { h: '2. Entrance fees and passes', items: [
        'A pass is required for every vehicle and every person entering the park. Fees are $30 a vehicle, $25 a motorcycle, and $15 a person on foot or by bicycle. Children under 16 are free. The annual pass is $55.',
        'A vehicle pass is good for seven days and must be hung from the rearview mirror, printed side out.',
        'Passes are not transferable. Lost passes are not replaced.',
      ] },
      { h: '3. Camping and length of stay', items: [
        'Camping is permitted only at Cedar Flats Campground and, with a backcountry permit, at the designated camps above Halloran Meadows. Sleeping in a vehicle at a trailhead or pullout is prohibited.',
        sup('Cedar Flats is open May to October. Check-in is 2 pm and check-out is 12 noon.', 4, 24),
        'No more than six people, two tents and two vehicles to a site.',
        'Camping is limited to 14 nights in any 30 days.',
        'Generators may be run from 8 to 10 am and 4 to 6 pm only.',
      ] },
      { h: '4. Food storage', items: [
        'Food, coolers, cooking gear, garbage and scented items must be kept in the bear locker at your site when not in use. A tent or a vehicle is not a bear locker.',
        'Scented items include toothpaste, soap, sunscreen and pet food.',
        'Bear lockers must be kept closed and latched.',
        'Above Halloran Meadows, food must be kept in a bear canister.',
      ], see: ['wildlife/#food-storage', 'Food storage and bears'] },
      { h: '5. Fires and firewood', items: [
        sup('Campfires are permitted only in the fire rings at Cedar Flats Campground.', 3, 18),
        'A fire must be attended at all times and put out cold before you leave it.',
        'Firewood must be bought in the park. Bringing firewood into the park, or gathering it, is prohibited.',
        'Fireworks are prohibited.',
      ] },
      { h: '6. Pets', items: [
        'Pets must be on a leash no longer than 6 ft.',
        'Pets are allowed in the campground, on roads and parking areas, and on the Lakeshore Loop only. They are prohibited on other trails, on the boardwalk and in all buildings.',
        'Pets may not be left unattended or tied to a tree.',
        'Service animals are allowed anywhere visitors are allowed.',
      ] },
      { h: '7. Wildlife', items: [
        'Feeding, touching or disturbing wildlife is prohibited.',
        'Keep at least 25 yards from elk and deer and 100 yards from bears.',
        'Imitating animal calls, or using a call or recording to attract wildlife, is prohibited.',
        'Collecting antlers, including shed antlers, is prohibited. Hunting and trapping are prohibited.',
      ] },
      { h: '8. Fishing and boats', items: [
        'Fishing requires a valid state fishing license. State limits apply unless an order says otherwise.',
        'Only hand-launched boats and boats with electric motors are permitted on Echo Lake.',
        'Every person in a boat must have a life jacket.',
      ] },
      { h: '9. Vehicles, parking and bicycles', items: [
        'The speed limit is 35 mph on park roads and 15 mph at the lodge and in the campground.',
        'Park in marked spaces only. Tire chains must be carried from November 1 to April 1.',
        'Bicycles are permitted on roads only.',
      ] },
      { h: '10. Drones and aircraft', items: [
        'Operating a drone anywhere in the park is prohibited.',
        'Landing an aircraft, hang glider or paraglider is prohibited except in an emergency.',
      ] },
      { h: '11. Firearms', items: [
        'Possession of firearms is governed by state law.',
        'Firing a gun, bow or air gun is prohibited.',
      ] },
      { h: '12. Alcohol and smoking', items: [
        'Alcohol is permitted at campsites, in lodge rooms and cabins, and in the dining room.',
        'Smoking is prohibited in buildings, on trails and the boardwalk, and within 25 ft of a door.',
      ] },
      { h: '13. Noise and quiet hours', items: [
        sup('Quiet hours are 10 pm to 6 am at Cedar Flats Campground and Basin Lodge.', 2, 14),
        'During quiet hours, no noise may be heard outside your own site or room.',
        sup('Shouting and calling out are permitted at Echo Point, from the rail.', 3, 17),
      ] },
      { h: '14. Plants, rocks and historic objects', items: [
        'Picking or digging plants is prohibited. Berries may be picked by hand, up to one quart per person a day.',
        'Rocks, fossils and historic objects, including anything at the old mining claims below the pass, may not be disturbed or removed.',
      ] },
      { h: '15. Memorials and the scattering of ashes', items: [
        'Scattering ashes requires a free permit. Ashes must be scattered at least 100 yards from trails, roads, buildings and open water.',
        'Plaques, crosses and other memorials may not be left in the park.',
      ] },
      { h: '16. Lost property', items: [
        'Found property should be handed in at an entrance station, the ranger station or the lodge front desk. It is held for 60 days.',
        'Property left unattended for more than 24 hours may be impounded.',
      ], see: ['lost-and-found/#how', 'How to claim lost property'] },
      { h: '17. Commercial activity', items: [
        'Selling goods or services, guiding, and filming for sale require a special use permit.',
        'Leaflets may be handed out only at the entrance stations and trailhead parking areas.',
      ] },
      { h: '18. Penalties', items: [
        'Any person who breaks a general rule or an order in force may be fined and ordered to leave the park.',
        'Fines double for a second violation within twelve months.',
      ] },
    ],
    finesHead: ['Violation', 'Fine'],
    fines: [
      ['Entering a closed area, or any other violation of an order in force', '$150'],
      ['Pet off leash, or on a trail where pets are prohibited', '$75'],
      ['Food or scented items not stored', '$100'],
      ['Feeding or disturbing wildlife', '$150'],
      ['Fire outside a fire ring', '$150'],
      ['Operating a drone', '$250'],
      ['Removing plants, rocks, antlers or historic objects', '$100 to $1,000'],
      ['Any other violation', '$50'],
    ],
  },

  permits: {
    h2: 'Permits',
    intro: 'A backcountry permit is for camping overnight above Halloran Meadows. A special use permit is for events, business, filming and research.',
    back: {
      h: 'Backcountry permits',
      terms: [
        ['Who needs one', 'Every party camping overnight above Halloran Meadows'],
        ['Fee', '$12 per group, per trip'],
        ['Where', ['In person at the ranger station, 8 am to 5 pm. Not by phone or mail.', { 3: 'Not issued after 12 noon.', 4: 'Not being issued.' }]],
        ['Group size', 'No more than eight people in one party'],
      ],
      steps: [
        'Come to the ranger station on the day you start, or the day before. The trip leader must come in person.',
        'Fill in the permit form. It asks for the name of every person in the party, the make, color and plate number of each vehicle you will leave at the trailhead, your route, the camp for each night, and the date and time you expect to be back.',
        'Pay the $12 fee. A ranger will go over your route and lend you a bear canister if you need one.',
        'Camp only at the designated camps written on your permit. Campfires are prohibited above Halloran Meadows. Use a gas stove.',
        'Keep all food in the bear canister, at least 100 ft from your tent.',
        'Carry the permit with you. Put the tear-off vehicle tag on the dashboard of each car you leave at the trailhead.',
        'If you will be late, call the ranger line before the return time on your permit. If you are not back and have not called, we come looking.',
      ],
    },
    special: {
      h: 'Special use permits',
      intro: ['Apply at the ranger station or by mail to Echo Basin Park Authority, P.O. Box 40, Tolliver, allowing at least the notice shown. The Chief Ranger may refuse a permit or attach conditions to it.', {
        4: 'Special use permits are suspended until further notice.',
      }],
      head: ['Activity', 'Notice', 'Fee'],
      rows: [
        ['Weddings and other ceremonies, up to 50 guests', '30 days', '$100'],
        ['Filming and photography for sale', '30 days', '$150 a day'],
        ['Organized groups of more than 20 people', '14 days', 'No fee'],
        ['Guided trips, outfitting and other business', '60 days', '$250 a year'],
        ['Research and the collecting of specimens', '60 days', 'No fee'],
        ['Scattering of ashes', '3 days', 'No fee'],
      ],
      note: 'Photography for your own use needs no permit.',
    },
  },

  enforce: {
    h2: 'Enforcement and appeals',
    items: [
      ['These rules and the orders in force are enforced by the Authority\'s rangers. A ranger may issue a citation, take property used in a violation, or order any person to leave the park.', {
        5: 'These rules and the orders in force are enforced by the Chief Ranger.',
      }],
      'Fines are due within 30 days of the citation, at the ranger station or by check to Echo Basin Park Authority, P.O. Box 40, Tolliver.',
      'To contest a citation, write to the board within 30 days, giving the citation number and your reasons. Payment is not due until the board has decided. It hears contested citations at its next regular meeting, and you may attend and speak.',
    ],
    see: ['about/#board', 'The board and its meetings'],
  },
};
