// Copy for the plainer sections under the Wildlife page's grid (src/pages/wildlife.mjs): keeping your distance, food
// storage, meeting an animal, and the checklists. The intro, the species entries and the fall count sheet above them
// are `wildlife` in src/content.mjs and `fallCount` in src/content/split.mjs, and are not in this file.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one. A list entry or table row that is on the page only for some stages is
// { text, from, until } or { cells, from, until } (src/blocks.mjs).
//
// Must agree at every stage with:
//   - wildlife.intro and wildlife.items (distances 25 and 100 yards, two pairs of loons, the owls), and fallCount:
//     214 in spring (141 birds, 48 mammals, 12 fish, 8 amphibians, 5 reptiles). Stage 2: the bulls haven't bugled, no
//     fresh bear sign since late August. Stage 3: the herd stands facing the east treeline, the owls are on the lodge
//     roof, the bears left in the last week of August. Stage 4: eleven species on Sept. 14, ten of them birds (nine
//     flying over, and the owls), no mammals, fish, amphibians or reptiles, no elk since.
//   - the safety rules (no shouting from stage 3, no lights after dusk, the bears are gone), the conditions log
//     ("keep using the lockers" at stage 2), the footer's ranger line (daylight only at 3, not after dark at 4).
//   - Cedar Flats closed from stage 4, permits not issued after 12 noon at 3 and not at all at 4, Halloran Meadows
//     open in daylight at 3 and closed at 4, the Echo Point talks stopped at 3 and programs cancelled at 4.
//   - pets (6 ft leash, campground, roads and parking areas, Lakeshore Loop) and drones (not allowed), as the Plan
//     and Park rules pages have them. The glance's tallest tree (top lost Sept. 12, from stage 3).
// The birds left on the list at stage 5 are the owls and the ones that fly over, which is what the fall count found.
// The food list, the flowers and the trees stay plain to the end.
export const wildlifeMore = {
  distance: {
    h2: 'Keeping your distance',
    lede: ['Stay at least 25 yards from elk and deer, about two bus lengths, and 100 yards from bears, about the length of a football field. That goes for the deer on the lodge lawn too.', {
      4: 'These distances were set for elk, deer and bears. None were counted on the 14th.',
      5: 'None of this applies now.',
    }],
    judge: {
      h: 'Judging the distance',
      body: "Hold your arm out straight and put your thumb up. If your thumb doesn't cover the whole animal, back up. In a car, pull all the way off at a pullout instead of stopping in the lane.",
    },
    feed: {
      h: "Don't feed anything",
      body: "Don't feed any animal, from a bear down to the chipmunks at the Echo Point rail, and don't leave food out for them.",
      reasons: [
        "Fed animals get bold. A deer that's been handed chips walks up to the next car, and sooner or later it kicks somebody.",
        "They hang around the road waiting for handouts, and that's where they get hit.",
        { until: 3, text: 'A bear that gets human food keeps coming back for more. Once it starts going into cars or tents, it usually has to be put down.' },
      ],
    },
    photos: {
      h: 'Photographs',
      body: ["Use a zoom lens or binoculars. Please don't call or whistle to make an animal look up.", {
        3: 'Daylight only. After dusk a phone screen counts as a light, and so does a flash.',
        5: 'No screens outside.',
      }],
    },
    dogs: {
      h: 'Dogs',
      body: ['On a leash no longer than 6 feet, and only in the campground, on roads and parking areas, and on the Lakeshore Loop. A cow elk will go after a dog.', {
        3: 'Indoors after dusk. If your dog stops and stares into the trees, turn it around and walk it back the way you came.',
        4: 'Lakeshore Loop only, on a short leash, in daylight.',
      }],
    },
    drones: {
      h: 'Drones',
      body: 'Not allowed anywhere in the park, including over the lake.',
    },
    rut: {
      h: 'Elk in September',
      body: ['September is the rut. Bulls will charge a person or a car that gets between them and the cows, so give them a lot more than 25 yards this month. You can hear them bugle from the lodge porch.', {
        2: "September is usually the rut, but this year the bulls haven't bugled. Give them a lot more than 25 yards anyway.",
        3: "There's been no rut this year. The herd stands for hours facing the east treeline. Keep your distance, and be off the meadow by dusk.",
        4: 'No rut this year.',
      }],
    },
  },

  food: {
    h2: 'Food storage',
    lede: ["Black bears can smell a granola bar in a closed glove box, and they'll pull a car door open by the window frame to get it.", {
      3: 'The bears left in the last week of August. Until the Authority changes the rules, food storage works the same as before.',
    }],
    what: {
      h: 'What counts as food',
      body: "Anything with a scent, sealed or not. That's a longer list than most people expect.",
      items: [
        'All food, canned and sealed food included',
        'Drinks in cans or bottles, the ones in the cup holders too',
        "Coolers and ice chests, even empty ones, and even if they're sold as bear resistant",
        'Toothpaste, deodorant, sunscreen, lip balm, bug spray and soap',
        'Baby wipes, diapers and baby food. Check the car seat for crumbs.',
        'Pet food and bowls',
        'Trash, including the wrappers and cups on the car floor',
        "Dishes and pots that haven't been washed",
        'Gum, mints and fishing bait',
      ],
    },
    places: [
      { h: 'In your car', body: 'In daylight, out of sight with the windows all the way up. Never in a pickup bed. After dark it goes in a bear locker. There are lockers at both trailheads and at the boat launch.' },
      { h: 'At a campsite', body: ["Every site at Cedar Flats has a bear locker. Keep it latched even while you're sitting next to it. Food, coolers and toiletries never go in your tent.", {
        2: "Every site at Cedar Flats has a bear locker. There's been no fresh bear sign since late August, but please keep using it.",
        3: "Get your cooking and dishes done before dusk. After dark, leave the locker shut. You'd need a light to use it.",
        4: "Cedar Flats is closed. We haven't been able to empty the lockers.",
      }] },
      { h: 'In a lodge room or cabin', body: ['Food can stay inside. Close the windows when you go out, and keep coolers off the cabin porch.', {
        3: 'Food can stay inside. Keep the windows shut, and the curtains on the lake side.',
      }] },
      { h: 'Picnicking and on the trail', body: "Keep food within arm's reach. Ravens can work a zipper. Pack out every scrap, orange peels and apple cores included." },
      { h: 'In the backcountry', body: ['Overnight trips need a hard-sided bear canister. We lend them free with your permit at the ranger station. Hanging food is not allowed.', {
        3: 'Canisters go out with backcountry permits, and permits are not issued after 12 noon.',
        4: 'Permits are not being issued, so neither are canisters.',
      }] },
    ],
    // a link to rules/#general sits between `pre` and `post`
    fines: { pre: 'Food left out can be taken by staff, and you can be fined. See ', link: 'Park rules', post: ' for the full text.' },
  },

  encounters: {
    h2: 'If you meet an animal',
    lede: ['Most people who see a bear here see it from the car. Meeting one on foot nearly always ends with the bear leaving.', {
      3: 'There have been no bears in the park since late August. The rest of this still applies.',
      4: 'Of the animals on this list, none has been seen since the 14th.',
    }],
    trail: {
      h: 'A bear on the trail',
      steps: [
        "Stop. Don't run, and don't climb a tree. Black bears climb better than you do.",
        'Pick up small children.',
        { until: 2, text: "Talk to it in a normal voice so it knows you're a person." },
        "If it hasn't noticed you, back away the way you came.",
        { until: 2, text: 'If it comes toward you, stand tall, wave your arms and yell.' },
        { from: 3, text: "Don't shout or clap to scare it off. Back away without talking." },
        "If a black bear makes contact, fight back with whatever you have. Don't play dead.",
      ],
    },
    camp: {
      h: 'A bear in camp',
      body: ['Yell and bang pots from a safe distance until it leaves. Then tell the camp host at site A1, even at 2 am.', {
        3: "If you hear something moving around camp after dark, stay in your tent with the light off and don't call out. Tell the camp host in the morning.",
        4: 'Cedar Flats is closed.',
      }],
    },
    elk: {
      h: 'An elk',
      body: ['Elk hurt more people in parks than bears do. If one walks toward you, back away. Ears pinned back or a lowered head means get a tree or a car between you.', {
        2: "If one walks toward you, back away. The bulls have been quiet this month, but don't count on it.",
        3: "The herd stands still for hours this month, all facing east. They aren't watching you. Don't try to see what they're watching.",
        4: 'None counted since the 14th.',
      }],
    },
    cougar: {
      h: 'A cougar',
      body: "Most of our rangers have never seen one. If you do, don't run. Pick up children, make yourself look big and back away slowly.",
    },
    report: {
      h: 'Report it',
      body: ['Tell us about any animal that comes up to people, looks hurt or has been hit on the road, and anybody feeding wildlife. A ranger will want to know these things.', {
        2: "Tell us about any animal acting out of the ordinary, and any call you couldn't place. A ranger will want to know these things.",
      }],
      items: [
        'The date and time.',
        'Where. A mile post or a campsite number is plenty.',
        ['What it was, if you know, and how many.', { 3: 'Which way the animals were facing.' }],
        ['What it was doing, and whether it saw you.', { 4: 'Whether it saw you.' }],
        ['Which way it went.', { 4: 'Which way it was heading. It walks in a straight line, so one direction is enough.' }],
        { from: 2, text: ['If you only heard it, where the sound came from.', {
          3: "If you heard a call, where it came from. Don't answer it to find out.",
        }] },
      ],
      where: ['Call the ranger line, 555-0142, from 6 am to 8 pm, or tell any ranger, the camp host or the lodge front desk at any time.', {
        1: 'Call the ranger line, 555-0142, from 6 am to 8 pm, or tell any ranger, the camp host or the lodge front desk at any hour.',
        3: "Call the ranger line in daylight, or tell the lodge front desk. Please don't go back for a better look.",
        4: 'Call the ranger line in daylight only.',
        5: 'Nobody is taking reports.',
      }],
    },
  },

  species: {
    h2: ['What lives here', { 5: 'What lived here' }],
    lede: ['The spring survey counted 214 species: 141 birds, 48 mammals, 12 fish, eight amphibians and five reptiles. These are the ones visitors ask about. A printed bird checklist is free at the ranger station.', {
      4: 'These lists are from the spring survey. The fall count on September 14 found eleven species.',
      5: 'Spring lists. Not current.',
    }],
    birds: {
      h: 'Birds',
      head: ['Bird', 'Where', 'When'],
      // The forest birds go at stage 5. The owls and the birds that fly over stay, as on the fall count.
      rows: [
        ['Common loon', 'Echo Lake, two pairs', ['April to October. Listen at dusk.', { 4: 'Heard, not seen' }]],
        ['Great horned owl', ['Cathedral Stand', { 3: 'Lodge roof' }], 'All year, after dark'],
        { until: 4, cells: ['Varied thrush', 'Cathedral Stand, Lakeshore Loop', ['All year. One long buzzy whistle.', { 4: 'Not seen since Sept. 14' }]] },
        { until: 4, cells: ["Steller's jay", 'Lodge, campground', ['All year', { 4: 'Not seen since Sept. 14' }]] },
        { until: 4, cells: ['Canada jay', 'Echo Point rail, Pass Hut', ['All year. Will land on your sandwich.', { 4: 'Not seen since Sept. 14' }]] },
        { until: 4, cells: ['American dipper', 'Cathedral Creek', ['All year', { 4: 'Not seen since Sept. 14' }]] },
        { until: 4, cells: ['Sooty grouse', 'Halloran Meadows trail', ['Hooting in May', { 4: 'Not seen since Sept. 14' }]] },
        ['Bald eagle', 'Over the lake', 'All year, most in late fall'],
        ['Osprey', 'Over the lake', 'April to September'],
        ['Common raven', 'Everywhere', 'All year'],
        ["Vaux's swift", 'Over the lake in the evening', 'May to September'],
      ],
      note: ["If you hear a bird you can't place, describe it to June after the Echo Point talk.", {
        3: "Please don't whistle back at birds, or at anything else.",
        4: 'The Echo Point talks are cancelled.',
      }],
    },
    mammals: {
      h: 'Mammals',
      body: ['Besides the elk, deer and bears, people mostly see snowshoe hares, Douglas squirrels, river otters at the west end of the lake, and marmots and pikas in the rocks above Halloran Meadows.', {
        4: 'None counted on the 14th.',
      }],
    },
    flowers: {
      h: 'Wildflowers',
      head: ['Flower', 'Where', 'Usually blooms'],
      rows: [
        ['Skunk cabbage', 'Along Cathedral Creek', 'Late March to April'],
        ['Western trillium', 'Cathedral Stand, Lakeshore Loop', 'April to early May'],
        ['Beargrass', 'Echo Point trail', 'Late June to July, some years'],
        ['Glacier lily', 'Halloran Meadows, by the snow', 'Late June to early July'],
        ['Avalanche lily', 'Halloran Meadows', 'First two weeks of July'],
        ['Subalpine lupine', 'Halloran Meadows', 'July to mid August'],
        ['Magenta paintbrush', 'Halloran Meadows and above', 'July to mid August'],
        ['Pink mountain heather', 'Echo Pass trail', 'Mid July to August'],
        ['Fireweed', 'Lakeshore Rd', 'July to early September'],
      ],
      note: 'No picking, roadsides included.',
    },
    trees: {
      h: 'Trees',
      rows: [
        ['Echo Lake, 3,540 ft', 'Western red cedar, western hemlock and Douglas fir, with red alder along the shore'],
        ['Cathedral Stand, 4,270 ft', ['Old-growth Douglas fir and western red cedar. The tallest is a 259 ft Douglas fir.', {
          3: 'Old-growth Douglas fir and western red cedar. The tallest, a 259 ft Douglas fir, lost its top on the 12th.',
        }]],
        ['Halloran Meadows, 6,230 ft', 'Subalpine fir, mountain hemlock and Alaska yellow cedar'],
        ['Echo Pass, 8,560 ft', 'Whitebark pine and subalpine fir, low and bent over'],
      ],
    },
    fish: {
      h: 'Fish',
      body: ['Anglers catch rainbow and cutthroat trout, kokanee in the deep water off the lodge, and whitefish. Bull trout are protected, so release one without lifting it out of the water. You need a state fishing license.', {
        4: 'The fall count found none. Please stay out of the lake.',
      }],
    },
    herps: {
      h: 'Amphibians and reptiles',
      body: ["Frogs, toads, newts and salamanders, three kinds of garter snake, a lizard and the rubber boa. Nothing venomous. Please don't pick up the newts, because their skin is toxic.", {
        2: 'Nothing venomous. The tree frogs, loud most summer nights, have been going quiet early this month.',
        4: 'None found on the 14th.',
      }],
    },
  },
};
