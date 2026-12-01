// Copy for the plain sections of the Conditions page: trail reports, roads, what's open, and how we post conditions.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one. A dated entry or a row with `from` is not on the page before that stage, and
// one with `until` is gone after it.
//
// What must agree with what, at every stage:
// - Trail reports: each trail's newest dated line starts with that trail's status in `trails.rows` (src/content.mjs),
//   word for word, from the stage it changes. Dates come from the log (src/content/conditions.mjs) and the ticker:
//   9/12 boardwalk only and the unidentified tracks (stage 2); 9/13 closures above 7,500 ft, the 6 pm sweep, treetops
//   behind the lodge, conditions near the pass (stage 3); 9/14 closure above 3,760 ft, Echo Point closed, no elk;
//   9/15 last radio call from the Pass Hut at 5:30 am, door found open, the track through the meadow flowers (the
//   wildlife caption: it wasn't there on the 14th); 9/16 Sam in to measure at 7 am (the trail
//   register) (stage 4). Nothing is reported after the 16th. The Echo Pass line dated 9/2 is the log's 9/2 entry and
//   swaps good for fair at stage 1 as that entry does.
//   Elevations: trailhead to top. Lakeshore Loop tops out at 3,740 ft, under the 3,760 ft line, which is why it stays
//   open at stage 4. The Cathedral Stand trailhead is 300 ft below the stand.
// - Roads: the ticker's Lakeshore Rd item and the log's Aug. 26, Sept. 12 and Sept. 16 entries. The gate line at
//   stage 5 is the `plan` block's stage 5 words (open since the 15th).
// - What's open: the hours rows on the Plan page (src/content/plan.mjs) for the lodge, Cedar Flats, trails and the
//   Pass Hut; `stay` and `access` there for the dock (closed at stage 4) and the lobby light; the glance's "No charge
//   to leave" at stage 4; the map's "Ranger station (1 staff)" at stage 5.
// - How we post conditions: `field.note` (6 am at the front desk, hourly in daylight from stage 3, last Sept. 16) and
//   the safety rule "Check conditions" (a direction and a distance, half a mile) at stage 3.
export const conditionsMore = {
  reports: {
    h2: 'Trail reports',
    intro: ['Rangers and the trail crew report on a trail whenever they walk it, which in summer is once or twice a week for most of them. The front desk posts each report here with the date it came in.', {
      3: 'Rangers report on every open trail each day now, and sweep them at 6 pm.',
      4: 'Reports as of Sept. 16.',
      5: 'No reports since Sept. 16.',
    }],
    caveat: "If there's no recent report, go by the General line, which is what the trail is usually like. A tree down or a high creek can change a hike overnight, so treat any report more than a few days old as a rough guide.",
    head: ['Trail', 'Elevation', 'Reported'],
    general: 'General:',
    rows: [
      {
        n: '1', trail: 'Lakeshore Loop', elev: '3,540 ft to 3,740 ft',
        reports: [
          { from: 4, date: '9/14', text: "Open. Don't step off it." },
          { from: 3, date: '9/13', text: "Open until dusk. Treetops down along the bench where it comes out behind the lodge. Don't stop under them." },
          { date: '9/9', text: 'Good condition. Muddy in a few spots along the shore west of the dock.' },
        ],
        general: ['Flat along the shore, with one short climb to the bench. Pets on a leash are allowed on this trail only.', {
          5: 'In use (not by visitors).',
        }],
      },
      {
        n: '2', trail: 'Cathedral Stand', elev: '3,970 ft to 4,270 ft',
        reports: [
          { from: 4, date: '9/16', text: 'Trail crew in at 7 am to measure the marks. No report back.' },
          { from: 4, date: '9/14', text: 'Closed. A pack and a trekking pole left on the boardwalk. Owner signed in 6:20 am, not signed out.' },
          { from: 3, date: '9/13', text: "Closes at 5 pm. Big fir at post 1 lost its top section 9/12. Don't stop under it. Upper loop closed until further notice." },
          { from: 2, date: '9/12', text: 'Open, boardwalk only. Upper loop closed while crew checks damaged trees. Bark missing on some trunks about 40 ft up. Forester says wind.' },
          { date: '9/8', text: 'Boardwalk in good condition. New bench at post 3. Upper loop dry.' },
        ],
        general: ['Boardwalk is flat and wheelchair accessible. Past it the upper loop is dirt, with roots and a few steps. No pets.', {
          5: 'No longer maintained.',
        }],
      },
      {
        n: '3', trail: 'Echo Point', elev: '3,540 ft to 4,330 ft',
        reports: [
          { from: 4, date: '9/14', text: 'Closed.' },
          { from: 3, date: '9/13', text: 'Open, no shouting. Echo talks suspended until further notice.' },
          { date: '9/10', text: 'Good condition. Some loose rock on the last switchback. Take it slow coming down.' },
        ],
        general: 'Short and steep, 790 ft in a little over half a mile. Stay behind the rail at the top. No pets.',
      },
      {
        n: '4', trail: 'Halloran Meadows', elev: '3,540 ft to 6,230 ft',
        reports: [
          { from: 4, date: '9/15', text: 'Straight track through the flowers in the meadows. Not cut by trail crew.' },
          { from: 4, date: '9/14', text: 'Closed. No elk.' },
          { from: 3, date: '9/13', text: 'Open in daylight. Start down from the meadows by 3 pm to make the 6 pm sweep.' },
          { date: '9/7', text: 'Good condition. Halloran Creek is low and easy to cross on the rocks. Flowers mostly done.' },
        ],
        general: 'Long steady climb past Echo Point. Halloran Creek can run high in June. No pets.',
      },
      {
        n: '5', trail: 'Echo Pass', elev: '3,540 ft to 8,560 ft',
        reports: [
          { from: 4, date: '9/15', text: 'No report from the pass. Last radio call from the Pass Hut 5:30 am. Hut door found open. Do not go in.' },
          { from: 3, date: '9/13', text: 'Closed for the season. All ground above 7,500 ft closed. Conditions last reported near the pass, heading downhill.' },
          { from: 2, date: '9/12', text: 'Snow above 7,500 ft. Unidentified tracks in the snow above the hut. If you see them, tell a ranger where.' },
          { date: '9/2', text: ['Good condition. Snow above 7,500 ft. Poles help.', { 1: 'Fair condition. Snow above 7,500 ft. Poles help.' }] },
          { date: '8/23', text: 'Two trees down below the Pass Hut, cleared by trail crew.' },
        ],
        general: ['Snow above 7,500 ft most of the year. Bring poles. Overnight trips above Halloran Meadows need a backcountry permit.', {
          6: "It isn't up there now.",
        }],
      },
    ],
    tell: ['If you find a tree down, a washed-out step or a big animal on the trail, please tell us. Stop at the ranger station or the lodge front desk and say which trail, about where, and what time.', {
      4: "If you saw something on the trail, tell staff at the lodge. Please don't go back out to check.",
      5: 'Nobody is taking reports.',
    }],
  },

  roads: {
    h2: 'Roads',
    intro: 'Park roads only. The speed limit is 35 mph, and 15 mph at the lodge and in the campground. There is no gas in the park, so fill up in Tolliver.',
    entries: [
      { date: ['Aug. 26', { 4: 'Sept. 16' }], text: ['Lakeshore Rd: open. Paving near mile 4 through the end of September, one lane at a time. Expect short delays on weekdays.', {
        4: 'Lakeshore Rd: closed past the boat launch, staff vehicles only.',
      }] },
      { date: ['Sept. 9', { 2: 'Sept. 12', 5: 'Sept. 15' }], text: ['Lakeshore Rd gate: open 24 hours. We only close it for snow or an accident on the road.', {
        2: 'Lakeshore Rd gate: locks at dusk, 7:42 pm, starting tonight.',
        5: "Gate: open. We didn't open it.",
      }] },
      { date: 'Sept. 9', text: 'South road: open from the South Entrance through Cedar Gap to Lakeshore Rd at Cedar Flats. No work planned.' },
      { date: 'Winter', text: 'Carry tire chains from November to April. We plow Lakeshore Rd from the West Entrance to the lodge, and the south road as far as the ranger station.' },
    ],
  },

  open: {
    h2: "What's open",
    intro: ['Status as of 6 am today. Usual hours are summer hours.', {
      4: 'Status as of Sept. 16.',
    }],
    head: ['Facility', 'Today', 'Usual hours'],
    rows: [
      ['Basin Lodge', ['Open', { 3: 'Open. All guests inside by dusk.', 4: 'Open. One light on in the lobby.', 5: 'Closed' }], ['Front desk 24 hours. Check-in 4 pm, check-out 11 am.', {
        4: 'Front desk 24 hours. Not answering the phone.',
      }]],
      ['Lodge dining room', ['Open', { 3: 'Open. Last dinner seating 7 pm.', 4: 'Closed' }], ['Breakfast 7 to 10 am, dinner 5:30 to 8:30 pm', { 3: 'Breakfast 7 to 10 am. Last seating for dinner 7 pm.' }]],
      ['Lodge store', ['Open', { 3: 'Open until 7:30 pm. No firewood.', 4: 'Closed' }], ['7 am to 9 pm. Groceries, ice, firewood, fuel canisters.', { 3: '7 am to 7:30 pm. Groceries, ice, fuel canisters.' }]],
      ['Lodge dock', ['Open', { 2: 'Open. Stay in sight of the dock.', 4: 'Closed' }], 'Canoe and kayak rental by the hour, 8 am to 6 pm. Life jackets included.'],
      ['Cedar Flats Campground', ['Open. 82% full this weekend.', { 3: 'Open. Everyone in tents by 7:42 pm.', 4: 'Closed Sept. 16. Tents still standing.' }], ['Check-in 2 pm, check-out 12 noon. Quiet hours 10 pm to 6 am.', {
        2: 'Check-in 2 pm, check-out 12 noon. Quiet hours start at dusk.',
      }]],
      ['Showers and laundry, Cedar Flats', ['Open', { 4: 'Closed' }], ['Coin-operated, 6 am to 10 pm', { 2: 'Coin-operated, 6 am to dusk', 3: 'Coin-operated, 6 am to 7:42 pm' }]],
      ['Entrance stations, West and South', ['Open', { 4: 'Open. No charge to leave.', 5: 'Empty' }], 'Staffed 7 am to 7 pm. Self-pay box after hours.'],
      ['Ranger station', ['Open', { 3: 'Open. Permits until 12 noon.', 4: 'Open. Not issuing permits.', 5: 'One ranger' }], '8 am to 5 pm daily. Backcountry permits, first aid.'],
      ['Pass Hut', ['Staffed', { 3: 'Not staffed after dark', 4: 'Door found open 9/15. Do not go in.' }], ['Warming hut. Staffed daily through Sept. 30.', { 3: 'Warming hut.' }]],
      ['Cathedral Stand boardwalk', ['Open', { 3: 'Closes at 5 pm', 4: 'Closed' }], ['Open all the time. Accessible parking at the trailhead.', { 2: 'Dawn to dusk' }]],
    ],
  },

  posting: {
    h2: 'How we post conditions',
    paras: [
      ['The lodge front desk updates this page every morning by 6 am. Rangers call in trail and road changes during the day, and the desk adds them as they come in.', {
        3: 'The lodge front desk updates this page every hour during daylight.',
        4: 'Nothing has been posted since Sept. 16.',
      }],
      "The same notices go up on paper at both entrance stations, the lodge front desk and the board at each trailhead. If the paper and this page don't match, go by whichever has the later date.",
      ['Conditions on this page means trails, roads, closures, fire danger and the weather at the lake and the pass. For a forecast, call the ranger line at 555-0142, 6 am to 8 pm.', {
        3: "Since Sept. 13 a conditions report also gives a location. Ask the ranger line, 555-0142, or the front desk for a direction and a distance from where you are. If it's under half a mile, stay inside.",
        4: "Call the ranger line in daylight and ask where conditions were last reported. Please don't call after dark.",
      }],
    ],
  },
};
