// Copy for the Lodging page (/lodging/) below the dusk band (the `stay` block in src/content.mjs and `sitePlan` in
// src/content/split.mjs stay above it, unchanged): Basin Lodge, Cedar Flats Campground, Campground rules, Services,
// Backcountry camping and Staying outside the park. Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A list entry or a row that is
// only there for some stages is { text, from, until } or { cells, from, until } (src/blocks.mjs).
//
// Must agree with:
//   - the brief's shared numbers: lodge check-in 4 pm, check-out 11 am, front desk 24 hours (555-0169), store 7 am to
//     9 pm, no pets in rooms or cabins. Cedar Flats check-in 2 pm, check-out 12 noon, six people, two tents and two
//     vehicles a site, 14 nights in any 30 days, generators 8 to 10 am and 4 to 6 pm, no hookups, no dump station, RVs
//     and trailers up to 27 ft in Loop A only, Loop C tents only, camp host at site 1 (A1), group sites G1 and G2 behind
//     Loop C, 20 people, $60. Showers and laundry 6 am to 10 pm. Firewood $8 a bundle. Closed November to April.
//   - `stay` (content.mjs): quiet hours start at dusk from stage 2, guests inside by dusk and lake-side curtains closed
//     at stage 3, "don't unzip it" at stage 3, Cedar Flats closed with the tents standing and 23 of 24 rooms empty and
//     Cabin 3 out of service at stage 4, the lodge lights off at stage 5. The ticker's "No campfires. No lanterns or
//     headlamps outside after dusk" at stage 3 and "No lights" at stage 5. The footer's front desk line.
//   - `planPage` (content/plan.mjs): the two accessible rooms on the ground floor near the lobby, backcountry permits
//     not issued after 12 noon (3) and not issued at all (4), Cedar Flats "Closed" at 4, the gate locking at dusk (2).
//   - the lodge store's hours here and under Services, which must match each other at every stage.
// Links are [address, words] and go through to() in the page module: only the addresses the brief allows.
export const lodgingMore = {
  lodge: {
    h2: 'Basin Lodge',
    lede: ['Basin Lodge is on the north shore near the head of the lake, 11.5 miles from the West Entrance by road. The Authority runs it, along with the dock and Cedar Flats.', {
      5: 'Closed.',
    }],
    rows: [
      { cells: ['Rooms', '24 rooms on two floors, each with a private bath. Half face the lake. There are no TVs, and the room phone only calls the front desk and the ranger line.'], until: 4 },
      ['Cabins', ['Six cabins on the shore east of the lodge, numbered 1 to 6. Each sleeps four and has a wood stove, a kitchenette and a porch over the water. We restock the firewood every morning.', {
        4: 'The other five are empty.',
      }]],
      { cells: ['Dining room', ['Breakfast 7 to 10 am, dinner 5:30 to 8:30 pm. Dinner is first come, first served, so come early on summer weekends.', {
        3: 'Breakfast 7 to 10 am. Last seating for dinner is 7 pm, and the curtains are closed at 7.',
        4: 'Closed.',
      }]], until: 4 },
      { cells: ['Lodge store', ['Off the lobby, 7 am to 9 pm. See Services, below.', {
        3: 'Off the lobby, 7 am to 7:30 pm.',
        4: 'Closed.',
      }]], until: 4 },
      { cells: ['Check-in', ['Check-in is 4 pm and check-out is 11 am. The front desk is staffed 24 hours, so arriving late is fine.', {
        1: 'Check-in is 4 pm and check-out is 11 am. The front desk is occupied 24 hours, so arriving late is fine.',
        2: 'Check-in is 4 pm and check-out is 11 am. The Lakeshore Rd gate locks at dusk now, so please be here by 7:42.',
        4: "No new check-ins. If you're leaving, leave in daylight.",
      }]], until: 4 },
      ['Booking', ["Call the front desk at 555-0169. We book up to a year ahead. There's no online booking.", {
        4: 'Not taking bookings.',
        6: "You're already booked.",
      }]],
      ['Deposit and cancellation', ['The first night is the deposit. Cancel seven days or more before you arrive and we refund it, less $15. After that we keep it unless we can rebook the room.', {
        4: 'Deposits for any stay after Sept. 16 will be refunded in full.',
      }]],
      ['Accessible rooms', 'Rooms 104 and 105, on the ground floor near the lobby. Both have a roll-in shower, grab bars, and lights that flash for the door and the smoke alarm. Ask for one when you book.'],
      ['Pets', 'Not in lodge rooms or cabins. Service animals are welcome.'],
      ['Winter', ['Open all winter. Lakeshore Rd is plowed from the West Entrance to the lodge. Carry tire chains from November to April.', { 4: "We don't know yet." }]],
    ],
    history: {
      text: 'The lodge was built of cedar and stone from the basin and opened in 1927. The cabins were added in 1951. Most of the lobby furniture is original.',
      link: ['history/', 'More on the History page.'],
    },
  },

  campground: {
    h2: 'Cedar Flats Campground',
    lede: ["Cedar Flats is on the south shore at mile 16 of Lakeshore Rd, 4.5 miles past the lodge. It's open May to October, and sites are $28 a night.", {
      4: 'Closed Sept. 16.',
    }],
    head: ['Loop', 'Sites', 'Tents and RVs', 'Restrooms and water', 'Accessible sites', 'Booking'],
    rows: [
      ['Loop A', '1 to 28', 'Tents, RVs and trailers up to 27 ft', 'Flush toilets, taps', '4 and 6', ['Reservable', { 4: 'Closed' }]],
      ['Loop B', '29 to 54', 'Tents, vans and pickup campers. No RVs or trailers.', 'Flush toilets, taps', '31', ['Reservable', { 4: 'Closed' }]],
      ['Loop C', '55 to 80', 'Tents only', 'Flush toilets, taps', 'None', ['First come, first served', { 4: 'Closed' }]],
      ['Group sites', 'G1 and G2, behind Loop C', 'Tents only, up to 20 people a site. $60 a night.', 'Loop C restrooms. A tap at each site.', 'None', ['Reservation required', { 4: 'Closed' }]],
    ],
    note: 'Every site has a fire ring, a picnic table and a bear locker. No hookups. The camp host is at site A1.',
    reserveH: 'Reserving a site',
    reserve: [
      ['Call the lodge front desk at 555-0169. We start taking reservations for the season in early January, and summer weekends are usually gone by March.', {
        4: "We aren't taking reservations.",
      }],
      { text: 'The first night is the deposit. Cancel at least three days ahead and we refund it, less $10.', until: 3 },
    ],
    firstH: 'First-come sites',
    first: ['Loop C is first come, first served. On summer Fridays it is usually full by noon.', {
      3: 'Loop C is first come, first served. Claim a site by 6 pm so you are set up before dusk.',
      4: 'Closed. The envelopes from the 15th are still in the pay tube.',
    }],
    steps: [
      { text: "Find an open site on Loop C. A yellow tag on the post means it's taken, even if nobody is there.", until: 3 },
      { text: 'At the pay station by the entrance, fill out an envelope, put in $28 a night in cash or a check, and drop it in the tube.', until: 3 },
      { text: 'Clip the stub to your site post. The camp host checks stubs at 8 am and 6 pm.', until: 3 },
    ],
  },

  rules: {
    h2: 'Campground rules',
    lede: 'These apply at Cedar Flats, including the group sites.',
    groups: [
      { h: 'Campsite limits', items: [
        'No more than six people, two tents and two vehicles on a site.',
        'Camp only in a numbered site.',
        'Do not drive nails into trees or tie lines or hammocks to them.',
      ] },
      { h: 'Length of stay', items: [
        'Camping is limited to 14 nights in any 30-day period.',
        'Check-in time is 2 pm. Check-out time is 12 noon.',
      ] },
      { h: 'Quiet hours', items: [
        ['Quiet hours are 10 pm to 6 am.', { 2: 'Quiet hours are dusk to 6 am.', 3: 'No shouting, singing or whistling at any hour.' }],
        { text: 'From dusk until daylight, stay in your tent. Staff do not visit sites after dark.', from: 3, until: 3 },
        { text: 'Keep RV blinds on the lake side closed after dusk.', from: 3, until: 3 },
      ] },
      { h: 'Generators', items: [
        'Generators may be run 8 to 10 am and 4 to 6 pm only.',
        'Generators are not permitted in Loop B, Loop C or the group sites.',
      ] },
      { h: ['Fires and firewood', { 3: 'Fires and lights' }], items: [
        ['Fires are permitted only in the fire ring at your site. Keep them small and do not leave them unattended.', { 3: 'Campfires are not permitted.' }],
        { text: ['No lanterns, headlamps or flashlights outside after dusk. A phone screen counts as a light.', { 5: 'No lights.' }], from: 3 },
        ['Do not bring firewood into the park. Wood from outside can carry insects and tree diseases. Buy it at the lodge store or from the camp host.', { 3: 'Firewood is not being sold until further notice.' }],
        'Do not gather wood, cones or bark, standing or on the ground.',
      ] },
      { h: 'Food storage', items: [
        'Keep food, coolers, cooking gear, trash and anything with a smell in the bear locker unless you are using it. That includes toothpaste.',
        'Do not leave food in tents or vehicles.',
      ] },
      { h: 'Pets', items: [
        'Pets must be on a leash no longer than 6 feet.',
        'Pets may not be left unattended or tied to trees, and are not allowed in the restrooms or the shower building.',
        { text: 'Keep pets inside your tent or vehicle after dusk.', from: 3, until: 3 },
      ] },
      { h: 'Dishwater and trash', items: [
        'Do not wash dishes at the water taps. Strain dishwater and pour it in the gray water sink outside each restroom.',
        'Put trash in the bear-proof bins at each loop entrance.',
      ] },
      { h: 'Vehicles', items: [
        'Park on the gravel pad at your site, not on plants or past the barriers. The speed limit in the campground is 15 mph.',
      ] },
      { h: 'Thefts', items: [
        'Lock your vehicle and keep valuables out of sight. Report thefts to the camp host or the ranger line, 555-0142.',
      ] },
    ],
    official: {
      text: 'This is the short version.',
      link: ['rules/#general', 'The official text is on the Park rules page.'],
    },
  },

  services: {
    h2: 'Services',
    rows: [
      ['Showers and laundry', ['At the Cedar Flats entrance, 6 am to 10 pm. Showers are $1.50 for five minutes, in quarters. Washers and dryers are $2.50 a load. Lodge guests are welcome.', {
        2: 'At the Cedar Flats entrance, now 6 am to dusk to go with the new quiet hours.',
        4: 'Closed.',
      }]],
      ['Lodge store', ['Off the lodge lobby, 7 am to 9 pm. Groceries, ice, firewood, fuel canisters, bug spray and batteries. Prices are a little higher than in Tolliver.', {
        3: 'Off the lodge lobby, 7 am to 7:30 pm.',
        4: 'Closed.',
      }]],
      ['Firewood and ice', ['Firewood is $8 a bundle at the lodge store and from the camp host. Ice is $3 a bag at the store.', {
        3: 'Ice is $3 a bag at the store. No firewood.',
      }]],
      ['Camp host', ['Site A1, May to October. Sells firewood and makes change for the showers. Knock on the trailer door any time before 10 pm.', {
        2: 'Site A1, May to October. Sells firewood and makes change for the showers. Knock before dusk.',
        3: 'Site A1, daylight hours only. After dusk, stay at your own site.',
        4: 'Not on site.',
      }]],
      ['Drinking water', 'Treated water at the lodge, the ranger station and the Cedar Flats taps. Filter or boil water from the lake and creeks.'],
      ['Phones', ['No cell coverage past the lodge. Pay phones are in the lodge lobby and on the front porch, at the ranger station, at both entrance stations and at the Cedar Flats shower building. Calls to the ranger line are free.', {
        4: 'Use the phone in the lodge lobby. The Cedar Flats phone is out of service.',
      }]],
      ['Gas', 'None in the park. The nearest is in Tolliver, sixty miles south on the highway. Fill up before you come in.'],
      ['Dump station', 'None in the park, and no hookups at any site. The nearest is in Tolliver.'],
      ['Trash and recycling', ['Bear-proof bins at each Cedar Flats loop and behind the lodge, with recycling beside them. There is no trash service on the trails.', {
        4: 'Not being collected.',
      }]],
    ],
  },

  backcountry: {
    h2: 'Backcountry camping',
    body: ['Camping outside Cedar Flats is allowed only above Halloran Meadows, with a backcountry permit. Permits are $12 per group, picked up in person at the ranger station.', {
      3: 'Permits are issued for sites below 7,500 ft only, and not after 12 noon.',
      4: 'No backcountry camping. Permits are not being issued.',
    }],
    rule: 'There is no camping along Lakeshore Rd, at trailheads or in parking areas.',
    link: ['rules/#permits', 'See Park rules for how permits work.'],
  },

  outside: {
    h2: 'Staying outside the park',
    body: ["The nearest motels, and an RV park, are in Tolliver, sixty miles south on the highway. That's about an hour and a half from the lodge. We don't recommend particular businesses, but the front desk has a list of phone numbers.", {
      4: "If you're in Tolliver, stay there tonight.",
    }],
  },
};
