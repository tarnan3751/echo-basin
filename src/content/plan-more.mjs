// More copy for the Plan your visit page: the planning detail between its existing sections (src/content/plan.mjs,
// which this file does not change). Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A table row or list entry
// that is only there for some stages is { cells, until } or { text, until } (src/blocks.mjs).
//
// What must agree with what:
// - All fees: the vehicle row with `glance` and the fee rows in plan.mjs ($30, "Waived" at 5, "No charge to leave." at
//   4), the campsite ("Closed." at 4) and the permit ("Not issued after 12 noon." at 3, "Not being issued." at 4).
//   From stage 5 the motorcycle, on-foot and annual pass rows are gone, as the entrance fee is waived.
// - Driving times: the mile posts count from the West Entrance (Cathedral Stand trailhead mile 6.5, lodge 10.5,
//   Cedar Flats 15). The lodge row is closed past the boat launch at 4, as the ticker and Getting here say. The gate
//   at 2 locks at 7:42, as in Getting here.
// - Services: hours from the brief's shared numbers (entrance stations 7 am to 7 pm, ranger station 8 am to 5 pm and
//   weekdays only November to April, store 7 am to 9 pm, dining room 7 to 10 and 5:30 to 8:30, showers and laundry
//   6 am to 10 pm). Nobody at the entrance stations at 5, as the access list and the closing screen say.
// - Seasons: the pass about 20 degrees colder than the lake (`field` in content.mjs). Cedar Flats May to October,
//   Pass Hut staffed through Sept. 30, chains November 1 to April 1.
// - Maps: agree with the note under Getting here (straight line at 3, reprinted on the 16th at 4, out of date at 5).
// `link` pairs are [address, words] for a "see also" line under a section; the page makes them links.
export const planMore = {
  feeTable: {
    h2: 'All fees',
    head: ['Pass or permit', 'Cost', 'Notes'],
    rows: [
      ['Vehicle pass', ['$30', { 5: 'Waived' }], ['Any private vehicle and everyone in it. Good for seven days.', { 4: 'No charge to leave.' }]],
      { cells: ['Motorcycle', '$25', 'Good for seven days.'], until: 4 },
      { cells: ['On foot or by bicycle', '$15 a person', 'Under 16 free. Good for seven days.'], until: 4 },
      { cells: ['Annual pass', '$55', 'Echo Basin only. Good for 12 months from the month you buy it.'], until: 4 },
      ['Cedar Flats campsite', '$28 a night', ['Up to six people. Entrance pass not included.', { 4: 'Closed.' }]],
      ['Group site, G1 or G2', '$60 a night', ['Up to 20 people.', { 4: 'Closed.' }]],
      ['Backcountry permit', '$12 per group', ['In person at the ranger station.', { 3: 'Not issued after 12 noon.', 4: 'Not being issued.' }]],
    ],
    paras: [
      ["Kids under 16 get in free on foot or by bike, and one vehicle pass covers everybody in the car. Ranger programs are free.", {
        5: 'Entry is free. Nobody is checking.',
      }],
      ["Entrance stations take cards and cash, 7 am to 7 pm in summer. After hours, use the self-pay box beside the station. Put exact cash in an envelope and hang the stub from your mirror. We can't make change.", {
        3: "Entrance stations take cards and cash, 7 am to 7 pm. Please don't stop at the self-pay box after dusk. Pay on your way out.",
        5: 'There is nobody at the stations to take it.',
      }],
      { text: 'The annual pass is also sold at the lodge front desk.', until: 4 },
      ["Firewood isn't a park fee. It's $8 a bundle at the lodge store and from the camp host at A1.", {
        3: 'The lodge store has stopped selling firewood.',
      }],
    ],
  },

  drive: {
    h2: 'Driving times',
    intro: 'One way, by road, in summer.',
    head: ['From', 'To', 'Distance', 'Time'],
    rows: [
      ['West Entrance', 'Cathedral Stand trailhead', '6.9 mi', '15 min'],
      ['West Entrance', 'Basin Lodge', '10.5 mi', ['25 min', { 4: 'Closed past the boat launch' }]],
      ['South Entrance', 'Ranger station', '3.5 mi', '10 min'],
      ['South Entrance', 'Cedar Flats', '5 mi', '12 min'],
      ['South Entrance', 'Basin Lodge', '9.5 mi', '25 min'],
      ['West Entrance', 'South Entrance, through the park', '20 mi', '45 min'],
      ['Tolliver', 'Basin Lodge', '60 mi', '1 hr 30 min'],
      ['The city', 'Basin Lodge', '136 mi', '2 hr 30 min'],
    ],
    paras: [
      ["GPS sends a lot of people to the West Entrance when they want the ranger station, and in winter it'll try to take you around the head of the lake on a road we don't plow. Follow the park signs once you leave the highway.", {
        3: "Follow the park signs, not your phone. If your directions show a road that isn't on our paper map, don't take it.",
        4: "Lakeshore Rd is closed past the boat launch. Your GPS doesn't know that.",
      }],
      ['Mile posts on Lakeshore Rd count from the West Entrance. If you call us from the road, tell us the nearest one. The speed limit is 35 mph, and 15 mph at the lodge and in the campground.', {
        2: 'Mile posts on Lakeshore Rd count from the West Entrance. The gate on Lakeshore Rd locks at dusk now, 7:42 tonight, so leave yourself time.',
      }],
      'Carry tire chains from November 1 to April 1. Rangers do check. In winter we plow Lakeshore Rd from the West Entrance to the lodge, and the south road as far as the ranger station, and nothing else.',
      ["There's no gas in the park. The nearest is in Tolliver, sixty miles south.", {
        4: "If you've already got as far as Tolliver, please stay there tonight.",
      }],
    ],
  },

  services: {
    h2: 'Services in the park',
    intro: 'Summer hours unless it says otherwise.',
    rows: [
      ['Entrance stations', ['Staffed 7 am to 7 pm, with a self-pay box after hours. Passes, paper maps and the Basin Bulletin.', {
        1: 'Occupied 7 am to 7 pm, with a self-pay box after hours. Passes, paper maps and the Basin Bulletin.',
        4: 'South Entrance staffed in daylight. West Entrance not staffed.',
        5: 'Empty.',
      }]],
      ['Ranger station', "8 am to 5 pm daily. November to April, weekdays only. Permits, first aid, lost and found, and the Authority's office."],
      ['Lodge front desk', ['Staffed 24 hours.', { 4: 'Not answering the phone.' }]],
      ['Lodge store', ['7 am to 9 pm. Groceries, ice, firewood and fuel canisters.', {
        3: '7 am to 7:30 pm. No firewood.',
        4: 'Closed.',
      }]],
      ['Dining room', ['Breakfast 7 to 10, dinner 5:30 to 8:30. If you aren\'t staying at the lodge, call the front desk by 4 for dinner.', {
        3: 'Breakfast 7 to 10. Last seating for dinner is 7 pm. The lake-side curtains stay closed.',
        4: 'Closed.',
      }]],
      ['Showers and laundry', ['At the Cedar Flats entrance. Coin operated, 6 am to 10 pm. The camp host has quarters.', {
        2: 'At the Cedar Flats entrance. Closes at dusk.',
        4: 'Closed.',
      }]],
      ['Phones and wifi', ["Pay phones at the lodge, the ranger station and the Cedar Flats shower building. Free wifi in the lodge lobby only, and it's slow when the lodge is full. No cell coverage past the lodge.", {
        4: "Use the pay phone in the lodge lobby. Don't call the ranger line after dark.",
      }]],
      ['Drinking water', 'Taps at the lodge, the lodge trailhead, the ranger station and Cedar Flats.'],
      ['Trash', 'Bear-proof bins behind the lodge and at each Cedar Flats loop. None on the trails. Pack it out.'],
    ],
    link: ['lodging/#services', 'More about the lodge and campground'],
  },

  seasons: {
    h2: 'Weather and seasons',
    intro: ['The weather at the lake and the weather at the pass are two different things. The pass runs about 20 degrees colder, and it can snow up there in any month.', {
      1: 'The conditions at the lake and the conditions at the pass are two different things. The pass runs about 20 degrees colder, and it can snow up there in any month.',
    }],
    head: ['', 'Echo Lake', 'Echo Pass', 'What to expect'],
    rows: [
      ['Dec to Feb', '36° / 25°', '16° / 5°', 'Lodge open, road plowed. Cedar Flats closed. Skis or snowshoes above Halloran Meadows.'],
      ['Mar to May', '52° / 32°', '32° / 12°', 'Snow off the Lakeshore Loop and Cathedral Stand by mid April, Echo Point by early May. Cedar Flats opens in May.'],
      ['June to Aug', '75° / 47°', '55° / 27°', 'Halloran Meadows trail clear by early July. Pass Hut staffed daily. Smoke some years in August.'],
      ['September', '66° / 41°', '46° / 21°', ['Pass Hut staffed through Sept. 30. First snow at the pass by the end of the month, most years.', {
        4: 'Lakeshore Loop is the only trail open.',
      }]],
      ['Oct to Nov', '54° / 34°', '34° / 14°', 'Cedar Flats closes at the end of October. Chains from November 1.'],
    ],
    note: 'Typical highs and lows, °F. Echo Pass has snow above 7,500 ft most of the year.',
    pack: ['Pack for both. Even in August, bring a warm layer, a hat and gloves for anything above Halloran Meadows, and sunglasses for the snow. Bug spray helps at the lake in June and July.', {
      3: 'Pack a warm layer, a rain jacket, and enough food that you can stay in after 7:42.',
    }],
    link: ['safety/#weather', 'Mountain weather'],
  },

  pets: {
    h2: 'Pets',
    intro: ['Keep pets on a leash no longer than 6 feet, and pick up after them.', {
      2: 'Keep pets on a leash no longer than 6 feet. Quiet hours start at dusk now, and that includes barking.',
      3: "Keep pets indoors after 7:42. Please don't walk a dog after dusk, even round the campground loop.",
    }],
    can: {
      h3: 'Where pets can go',
      items: [
        ["Cedar Flats Campground. Don't leave a pet tied up or alone at your site.", { 4: 'Cedar Flats is closed.' }],
        'Park roads and parking areas',
        'The Lakeshore Loop',
      ],
    },
    cant: {
      h3: "Where they can't",
      items: [
        'The other four trails and the Cathedral Stand boardwalk',
        'Any building, including lodge rooms and cabins. The nearest kennel is in Tolliver.',
        'The dock and the rental boats',
      ],
    },
    paras: [
      "Don't leave a pet in a parked car, even with the windows down. On a 70 degree day it gets hot enough in there to kill a dog.",
      'Service animals can go anywhere visitors go.',
    ],
    link: ['rules/#general', 'The full pet rule is in Park rules'],
  },

  accessMore: {
    h2: 'Accessible facilities',
    items: [
      'Accessible restrooms at both entrance stations, the ranger station, the lodge lobby, the Cathedral Stand trailhead and all three loops at Cedar Flats. The one on Loop B has a roll-in shower.',
      ['Accessible parking at the lodge, by the front door, and at the Cathedral Stand trailhead and the ranger station.', {
        3: 'Accessible parking at the lodge and the ranger station. The Cathedral Stand trailhead lot is cleared at 5 pm.',
        4: 'Accessible parking at the lodge and the ranger station.',
      }],
      ['Sites 4, 6 and 31 at Cedar Flats are accessible, with a paved pad and a raised fire ring.', {
        4: 'Cedar Flats is closed.',
      }],
      { text: 'We have one adaptive canoe seat, with a back support. Ask for it at the dock.', until: 3 },
      ['The canoe tour and the old-growth walk are on level ground. The Echo Point talk is at the top of a steep trail.', {
        4: 'Programs are cancelled.',
      }],
      { text: 'Both entrance stations have the park map in large print. Ask at the window.', until: 4 },
      ['If you need help with any of this, call the ranger line at 555-0142.', {
        4: 'If you need help, call the ranger line in daylight, 555-0142.',
      }],
    ],
  },

  medical: {
    h2: 'If you need a doctor',
    intro: ["There's no doctor in the park. The nearest hospital is Tolliver Community Hospital, sixty miles south, about an hour and a half from the lodge.", {
      5: 'Tolliver Community Hospital, sixty miles.',
    }],
    rows: [
      ['First aid', ['Every ranger is trained in first aid, and there are first-aid rooms at the ranger station and the lodge. In an emergency call 555-0142 or use any lodge or station phone.', {
        4: 'One ranger on duty, at the ranger station.',
        5: 'The first-aid room at the lodge is locked.',
      }]],
      ['Ambulance', ['It comes from Tolliver, so allow an hour and a half. Longer in snow.', {
        4: 'Ambulances from Tolliver are running in daylight only.',
      }]],
      ['Prescriptions', "Bring enough for the whole trip and a few days extra. The nearest pharmacy is in Tolliver."],
      ['Altitude', ["Echo Pass is 8,560 ft. If you came up from near sea level, take it slow and drink more water than you think you need. If you get a bad headache, go down.", {
        3: "All ground above 7,500 ft is closed, so altitude isn't a concern this week.",
      }]],
      ['Smoke', 'Wildfire smoke from outside the park can sit in the basin for days in August. If you have asthma, keep your inhaler on you.'],
    ],
    link: ['safety/#emergencies', 'What to do in an emergency'],
  },

  maps: {
    h2: 'Maps and publications',
    intro: ['The free park map is the one to carry. You can get it at both entrance stations, the lodge front desk and the ranger station.', {
      3: 'The free park map is the only one to carry. Check yours against the copy at the entrance station.',
      4: 'The straight line on the new map is not a trail.',
      5: 'Out of date.',
    }],
    paras: [
      ['The Basin Bulletin is our free park newspaper, out in May and again in August. It has the program schedule, trail notes and a Junior Ranger page.', {
        4: "The Bulletin's program schedule is out of date.",
      }],
      ['Every trailhead has a box of leaflets for its trail. Put yours back on the way out if you\'re done with it.', {
        4: 'The leaflet boxes at the closed trailheads have been emptied.',
      }],
      { text: 'The lodge store sells a waterproof topographic map for $12 and a trail guide for $14.95. The money goes to the Friends of Echo Basin.', until: 3 },
      "There's nothing to download. Pick up paper copies when you get here.",
    ],
  },
};
