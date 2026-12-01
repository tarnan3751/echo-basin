// Copy for the plain reading under the park map on the Trails page (/trails/): choosing a trail, the two trailheads,
// what to bring, trail rules and overnight trips. Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A list entry that is only
// there for some stages is { text, from, until } (src/blocks.mjs).
// Must agree at every stage with `trails` in src/content.mjs: the intro (stage 3 "All trails close at dusk... Rangers
// sweep at 6 pm", stage 4 "One trail is open"), the status column (Cathedral Stand boardwalk only at 2, closes at
// 5 pm at 3, closed at 4; Echo Point no shouting at 3, closed at 4; Halloran Meadows closed at 4; Echo Pass closed
// for the season at 3) and the note under the table (the headlamp stays in the pack at stage 3).
// Also with the trail pages: the register for all five trails, Cathedral Stand included, is the box at the Basin
// Lodge trailhead (src/content/trail-cathedral.mjs). The hats at the Cathedral Stand trailhead on the 16th are on the
// Lost and found board (src/content/lost-found.mjs), as are the keys on the red carabiner (until stage 4).
// Shared numbers from the brief: dogs on a 6 ft leash, Lakeshore Loop only; backcountry permit $12 per group, in
// person at the ranger station, not issued after 12 noon at stage 3 and not at all at stage 4.
export const trailsMore = {
  choosing: {
    h2: 'Choosing a trail',
    intro: ["If you've got a couple of hours, do the Lakeshore Loop or Cathedral Stand. Echo Point is short but steep. Halloran Meadows takes most of a day and Echo Pass takes all of one.", {
      3: 'Pick something short. The Lakeshore Loop and Echo Point both get you back well before the sweep.',
      4: 'Lakeshore Loop is the only trail open.',
      5: 'Not open to visitors.',
    }],
    head: ['Trail', "What it's like", 'Rated', 'Season'],
    rows: [
      ['Lakeshore Loop', 'Flat along the north shore, then back on a shelf above the water. Good with kids, and the one trail where dogs are allowed.', 'Easy', ['All year. Muddy in spring.', { 4: 'Open until dusk. Stay on it.', 5: 'Closed' }]],
      ['Cathedral Stand', 'A level boardwalk through cedar and fir more than 600 years old, then a dirt loop up across Cathedral Creek. The boardwalk is wheelchair accessible.', ['Easy on the boardwalk, Moderate for the full loop', { 2: 'Easy (boardwalk only for now)' }], ['All year. Cool and damp under the trees, even in August.', { 3: 'Out by 5 pm', 4: 'Closed' }]],
      ['Echo Point', ['Switchbacks up through the forest to a bluff with a rail. Give it a shout from the rail and count the echoes.', { 1: 'Switchbacks up through the forest to a bluff with a rail. Call from the rail and count the answers.', 3: 'Switchbacks up through the forest to a bluff with a rail. No shouting at the rail.' }], 'Moderate', ["All year. Time it for June's talk at 10 or 2.", { 3: 'All year. The talks are off.', 4: 'Closed' }]],
      ['Halloran Meadows', 'A long, steady climb through forest to open meadows at 6,230 ft. The only place you can see the lake and the pass at once.', 'Strenuous', ['July to October. Flowers peak in July, and the elk come out toward evening.', { 3: 'Start by 1 pm to be down by 6.', 4: 'Closed' }]],
      ['Echo Pass', 'Past the Pass Hut and up onto snow and rock to 8,560 ft. Boots, an early start and some experience on snow.', 'Strenuous', ['Late July to September. Snow above 7,500 ft most of the year.', { 3: 'Closed for the season' }]],
    ],
    rating: "We rate a trail by how much it climbs and what the footing is like, not by how long it is. Easy means less than about 300 ft of climbing on a good surface. Moderate is up to about 1,000 ft, or less if it's steep or rough. Anything more than that is Strenuous.",
    times: ['The times in the table are round trip at a steady pace with a few short stops. Most people take longer than that. With small kids, add half again. The 9 hours for Echo Pass assumes you leave the trailhead by 7 am.', {
      2: "The times in the table are round trip at a steady pace with a few short stops. Most people take longer than that. With small kids, add half again. For Echo Pass, leave the trailhead by 7 am so you're down well before dusk.",
      3: 'The times in the table are round trip with short stops. Work back from 6 pm, not from dusk.',
      4: '',
    }],
  },

  trailheads: {
    h2: 'Trailheads and parking',
    intro: ['There are two trailheads. Both have a paved lot, a map board and a toilet. On summer weekends both lots are usually full by 10 am.', {
      4: "Lakeshore Rd is closed past the boat launch, staff vehicles only. There's no visitor parking at either trailhead.",
      5: 'The lots are empty.',
    }],
    lodge: {
      h3: 'Basin Lodge trailhead (trails 1, 3, 4 and 5)',
      rows: [
        ['Where', 'The east end of the lodge parking lot, uphill from the lodge.'],
        ['Parking', 'About 60 spaces, two of them accessible. Overnight parking is the top row only, with your permit on the dashboard.'],
        ['Restrooms', 'Flush toilets next to the map board, open all year.'],
        ['Water', "A drinking water tap by the restrooms, May to October. There's no other tap on trails 3, 4 and 5."],
        ['Trail register', ['In the box by the map board. Sign in here for any of the five trails, Cathedral Stand included.', {
          3: 'Rangers check the register at 6 pm and go looking for anyone who hasn\'t signed out.',
          4: 'Sign out when you get back. Staff read the page every hour until dusk.',
          5: 'Nobody is reading it.',
        }]],
      ],
    },
    stand: {
      h3: ['Cathedral Stand trailhead (trail 2)', { 4: 'Cathedral Stand trailhead (closed)' }],
      rows: [
        ['Where', ['Lakeshore Rd, 6.9 miles from the West Entrance, 3.6 west of the lodge. The turn comes right after a bend, so slow down at the sign.', {
          4: 'Closed since the 14th. The ranger hats found on the boards here on the 16th have been handed in to lost and found.',
          5: 'Closed.',
        }]],
        ['Parking', ['About 25 spaces, with four accessible spaces next to the boardwalk ramp. Long RVs and trailers can\'t turn around in this lot.', { 3: 'About 25 spaces. Be back at your car well before 5 pm.', 4: 'Closed with the trail.' }]],
        ['Toilet', 'One accessible vault toilet. No trash cans.'],
        ['Water', 'None. Fill up at the lodge.'],
        ['Trail register', 'None here. Sign in at the Basin Lodge trailhead before you drive over.'],
      ],
    },
    overflow: {
      h3: 'When the lots are full',
      text: ["Use the overflow lot on Lakeshore Rd, about a quarter mile west of the lodge. Please don't park along the road or in the lodge guest lot. Rangers do ticket, and they do tow.", {
        2: "Use the overflow lot on Lakeshore Rd, about a quarter mile west of the lodge. The Lakeshore Rd gate locks at 7:42, so a car left in overflow after that is there until morning.",
        4: 'Not needed.',
      }],
    },
  },

  bring: {
    h2: 'What to bring',
    intro: ["You don't need all of this for the Lakeshore Loop. For anything that climbs, carry most of it. Weather at the pass can turn in an hour, and there's no cell coverage past the lodge.", {
      2: "You don't need all of this for the Lakeshore Loop. For anything that climbs, carry most of it, and give yourself time to be back before dusk.",
      3: 'Carry most of this on anything longer than the Lakeshore Loop. Be back indoors by 7:42 pm whatever you carry.',
      4: 'For the Lakeshore Loop, carry water and a warm layer.',
    }],
    items: [
      'Water. A liter for every two hours, more in July. Stream water has to be filtered.',
      'A warm layer and a rain shell, even on a hot day. The pass usually runs about 20 degrees colder than the lake.',
      ["A headlamp, with fresh batteries, even if you plan to be back by lunch.", {
        3: "A headlamp, but leave it in your pack unless you're indoors. A phone screen counts as a light.",
        5: 'No lights.',
        6: 'Your screen counts.',
      }],
      "The paper park map. It's free at both entrance stations and it doesn't need a signal.",
      ['A whistle. Three blasts means you need help, and it carries farther than your voice.', {
        3: "No whistles for now, not even for help. If you're hurt, stay on the trail and wait for the sweep.",
      }],
      'Food, and a bit more than you think you need.',
      { text: 'Sunscreen, sunglasses and a hat. Snow glare above the meadows will burn you in August.', until: 4 },
      'A first-aid kit with blister pads. Most of what rangers treat on the trails is blisters.',
      ['Matches or a lighter, for an emergency only.', { 3: 'Matches stay in the pack. No fires anywhere in the park.' }],
      { text: 'A knife or multi-tool.', until: 4 },
      { text: 'An emergency blanket.', until: 4 },
      { text: "Your car keys, in a pocket that zips. Somebody's set on a red carabiner has been at the front desk since August.", until: 4 },
    ],
  },

  etiquette: {
    h2: 'On the trail',
    intro: ["On a Saturday in August the Lakeshore Loop alone gets a few hundred people. These rules are how it stays a trail and doesn't turn into a road.", {
      4: 'These still apply on the Lakeshore Loop.',
      5: 'The park is closed to the public.',
    }],
    items: [
      ["Stay on the trail, even where it's muddy. Walk through the puddle, not around it, because that's how a trail gets wide. A shortcut across Halloran Meadows this summer will still be there in twenty years.", {
        4: "Stay on the trail. The beaches and the bench edge count as off it.",
      }],
      ["Don't cut the switchbacks on the Echo Point trail. Every shortcut turns into a gully the first time it rains.", {
        4: 'The trail crew is off the trails until further notice.',
      }],
      'Pack out everything you bring in, orange peels too. There are no trash cans past the trailheads.',
      ["There are toilets at both trailheads and at the Pass Hut. Between them, get 200 feet from the trail and from water, dig a hole 6 inches deep and fill it in. Carry the paper out in a zip bag.", {
        3: "There are toilets at both trailheads and at the Pass Hut. On the trail, don't step out of sight of your group, even for this.",
        4: "Use the toilets at the lodge trailhead. Don't step out of sight of your group.",
      }],
      { text: 'Hikers going uphill have the right of way. On the boardwalk, keep right and leave room for wheelchairs and strollers.', until: 3 },
      ['Dogs are allowed on the Lakeshore Loop only, on a leash no longer than 6 ft. Not on the other four trails or the boardwalk. Service animals can go anywhere you can.', {
        3: 'Dogs on the Lakeshore Loop only, on a short leash, and indoors by dusk.',
      }],
      'No bikes on any trail, the Lakeshore Loop included. You can ride the park roads.',
      { text: ['Groups of more than 12 need to split up and start at least 15 minutes apart. Big groups trample the trail edges and scare off the elk.', {
        3: 'Count your group by touch at the trailhead and again before you head back.',
      }], until: 4 },
      ["Sign the trail register with your trail and the number in your group, and sign out when you're back. If you don't sign out, we come looking.", {
        4: 'Sign the register with your trail and the number in your group. Searches stop at dusk.',
      }],
      { text: "Don't feed anything, chipmunks included. They do fine without your trail mix.", until: 3 },
      ['Keep it down. A speaker carries a long way across the lake, so use headphones.', {
        3: 'No shouting, singing or whistling on any trail.',
        5: 'Quiet.',
      }],
    ],
    note: 'Most of this is the standard Leave No Trace advice, in our words. The official version is on the',
    link: 'Park rules page',
  },

  overnight: {
    h2: 'Overnight trips',
    text: ['You can camp overnight in the backcountry above Halloran Meadows. You need a backcountry permit, $12 per group, which you pick up in person at the ranger station on the south road. Site limits and food storage rules are on the permit.', {
      3: 'Backcountry permits are not issued after 12 noon. Pick one up in person at the ranger station.',
      4: 'Backcountry permits are not being issued.',
      5: 'Not being issued.',
    }],
    link: ['How to get a permit', { 4: 'Permit rules' }],
    reports: ['For snow, washouts and closures this week, see the', { 5: 'For what is open, see the' }],
    reportsLink: 'trail reports',
  },
};
