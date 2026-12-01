// The short trail header for the Echo Point page (/trails/echo-point/). The rest of the page is the existing `echo`
// block in src/content.mjs, and the status box shows the trail table's row word for word.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one. Each stage agrees with that stage's `echo` heading: 0 to 2 'How the echo
// works', 3 'No shouting at Echo Point', 4 'Echo Point is closed', 5 'Nobody is shouting up there', 6 "It's using
// your voice now".
export const trailEchoPoint = {
  titles: [
    'Echo Point | Echo Basin National Park',
    'Echo Point | Echo Basin National Park',
    'Echo Point: Count the Echoes | Echo Basin National Park',
    'Echo Point: No Shouting | Echo Basin National Park',
    'Echo Point | Echo Basin',
    'Echo Point | Echo Basin',
    "Don't turn around",
  ],
  name: 'Echo Point',
  facts: [
    ['Start', 'Basin Lodge trailhead'],
    ['Terrain', 'Short and steep, through the trees to a rail at the top.'],
  ],
  intro: ["The shortest trail in the park, and the one almost everybody does. It climbs 790 feet through the trees from the lodge to a bluff at 4,330 feet with a rail along the edge. It's steep, but you're back in about an hour.", {
    2: "The shortest trail in the park, and the one almost everybody does. It's steep, but you're back in about an hour. While you're at the rail, count the echoes. You should hear four.",
    3: "There's no shouting from the rail until further notice. It's still about an hour there and back, and the trail closes at dusk.",
    4: 'Closed since Sept. 14. That afternoon the fifth echo came from the trees beside this trail, about 700 feet short of the rail.',
    5: "Closed. There's nobody on the trail.",
    6: "You're already at the rail.",
  }],
  mapCap: ['Echo Point, trail 3 on the park map, from the lodge up to the rail.', {
    4: 'Park map, reprinted Sept. 16. Trail 3 is crossed out.',
  }],
  // The practical sections, after the echo section at the end of the page (src/trail.mjs, details, end: true).
  // This trail has no walk of its own, so the first section is the route, by landmark. Must agree with the trail
  // row (no shouting at 3, closed at 4), with the Echo Point talk in src/content/programs.mjs (suspended at 3,
  // cancelled at 4), with the Lakeshore Loop walk (it goes down past the dock from the same trailhead) and with the
  // Halloran Meadows walk (it carries on uphill from the rail). History is the brief's: Halloran's 1887 note, the
  // CCC in 1935. The fork, the bench, the 80 ft drop, the cliff sign and the replaced rails are this page's own.
  details: {
    end: true,
    sections: [
      { id: 'route', h2: 'The route', body: [
        "It's a little over half a mile each way, and nearly all of it is uphill on the way out.",
        { sub: 'Basin Lodge trailhead' },
        ['Sign the register at the trailhead. A few yards past it the trail forks. The Lakeshore Loop goes downhill toward the dock, and Echo Point goes uphill.', {
          4: 'The trail is closed at the fork, a few yards past the register.',
        }],
        { sub: 'The switchbacks' },
        'From the fork the trail goes straight into the trees and switchbacks the rest of the way, 790 feet in about half a mile. The tread is packed dirt, with log steps on the steepest turns. Take it slowly. Everybody stops for breath on this one.',
        { sub: 'The bench', until: 4 },
        { text: "About halfway up there's a bench on a turn where the trees open out, and you can see the lodge roof and the dock below. It's the usual place to stop.", until: 4 },
        { text: 'Count your group at the bench before you go on, by touch.', from: 3, until: 3 },
        { sub: 'The top' },
        'The trail comes out of the trees onto the bluff at 4,330 feet. The rail runs along the edge, and the sign that names the four cliffs is at the middle of it. The Halloran Meadows trail carries on uphill from the north end of the rail.',
      ] },
      { id: 'rail', h2: 'The rail and the bluff', body: [
        "On the far side of the rail the bluff drops about 80 feet onto rock. Stay behind the rail. Don't sit on it, climb on it or lean out past it for a picture.",
        'Hold on to small children up here. The rail dates from 1935, and the gap under the bottom rail is wide enough for a small child to get through.',
        'Dogs are not allowed on this trail. Drones are not allowed anywhere in the park.',
      ] },
      { id: 'timing', h2: 'Timing and the echo talk', mark: true, body: [
        'Most people take 25 to 35 minutes to walk up and about 20 to come down. Allow an hour, and more if you want to stay at the rail for a while.',
        ["June gives a short echo talk at the rail at 10 am and 2 pm. It's free and you don't need to book. Leave the lodge by 9:30 or 1:30 to get up there in time.", {
          3: 'The echo talk is suspended until further notice.',
          4: 'The echo talk is cancelled.',
        }],
        ['The echoes are clearest on cool, still mornings. A west wind can drown out the last one.', {
          3: '',
        }],
        ["Sunset from the rail is worth staying for, but you'll be walking down in the dark, so bring a headlamp.", {
          3: 'Rangers sweep this trail at 6 pm.',
          4: '',
        }],
      ] },
      { id: 'history', h2: 'History', body: [
        'Amos Halloran led a government survey party through the basin in 1887. His notebook has the first written account of the echo, which he said gave "four distinct returns." The meadows, the creek and the farthest of the four cliffs are named after him.',
        'The trail came later. A Civilian Conservation Corps crew cut it in 1935, the same year they built the Pass Hut, and set the rail posts into the rock. The posts are the originals. The rails have been replaced twice.',
        { see: ['history/#timeline', 'park timeline'], pre: 'See the', post: ' for the rest.' },
      ] },
    ],
  },
};
