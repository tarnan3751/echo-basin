// Copy for the plain sections under the four people on the Rangers page (/rangers/): where to find staff, what the
// rangers do, and how to reach one. Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A row or paragraph that is
// only on the page for some stages is { cells, until } or { text, until }.
// Must agree at every stage with:
//   C.rangers.intro (31 rangers, then one who answers the radio at 4, then one at 5),
//   C.foot.contact (ranger line 6 am to 8 pm, daylight only at 3, "don't call after dark" at 4; front desk no
//   answer at 4), the ticker and plan hours (Pass Hut not staffed after dark at 3, door found open 9/15 at 4),
//   the memo (no names on the radio, knock at door height and say the room number, from stage 3),
//   src/content/plan.mjs (entrance stations empty at 5, maps there out of date at 5, permits not issued at 4),
//   and src/content/lost-found-more.mjs (valuables are kept in the safe at the ranger station).
// Shared facts used: ranger station 8 am to 5 pm, weekdays only November to April. Entrance stations 7 am to 7 pm
// in summer with a self-pay box. Front desk staffed 24 hours. Camp host at site A1. Firewood $8 a bundle.
export const rangersMore = {
  stations: {
    h2: 'Where to find a ranger',
    lede: "Rangers spend most of the day out in the park, so the quickest way to find one is to go to a place that's staffed.",
    head: ['Place', 'Hours', 'What you can do there'],
    rows: [
      ['Ranger station', ['8 am to 5 pm daily. November to April, weekdays only.', { 5: 'Closed to the public' }],
        ["Permits, passes, maps, first aid and lost and found. Report wildlife, trail damage or anything else you've seen. It's also the Authority's office.", {
          2: 'Permits, passes, maps, first aid, lost and found. Tell us about anything that seemed off, however small.',
          3: 'Backcountry permits until 12 noon. Passes, maps, first aid, lost and found.',
          4: 'First aid. Permits are not being issued.',
          5: 'Nothing.',
        }]],
      ['Entrance stations, West and South', ['7 am to 7 pm in summer. Self-pay box after hours.', { 3: 'Daylight only', 5: 'Nobody there' }],
        ['Vehicle passes, free paper maps, the Basin Bulletin, and road and weather updates for the day.', {
          3: 'Passes and paper maps. Hand in any map with a straight line on it here.',
          4: 'Passes. Staff will swap your old map for the reprint.',
          5: 'The maps there are out of date.',
        }]],
      { cells: ['Basin Lodge front desk', ['24 hours', { 4: 'Not answering' }],
        ["Lost and found pickup, canoe rental, program sign-up, and the lodge's first-aid room. Desk staff aren't rangers, but they can radio one.", {
          3: 'They can radio a ranger and tell you where conditions were last reported.',
          4: 'Canoe rental and programs cancelled.',
        }]], until: 4 },
      { cells: ['Pass Hut', ['Daily through Sept. 30. A ranger stays overnight.', { 1: 'Occupied daily through Sept. 30. A ranger stays overnight.', 3: 'Not staffed after dark', 4: 'Door found open 9/15' }],
        ['First aid, a wood stove, and the latest on snow and weather at the pass.', {
          3: 'Nobody is to knock.',
          4: 'Do not go in.',
        }]], until: 4 },
      { cells: ['Cedar Flats camp host', ["Site A1, May to October. Not during quiet hours, 10 pm to 6 am, unless it's an emergency.", {
        2: "Site A1, May to October. Not after dusk unless it's an emergency.",
        4: 'Closed Sept. 16',
      }],
        ['Firewood at $8 a bundle, campground questions, and a radio to the rangers. Hosts are volunteers, not rangers.', {
          3: 'No firewood sales. No campfires.',
        }]], until: 4 },
    ],
    note: ['Hours are summer hours unless the table says otherwise.', { 4: 'As of Sept. 16.' }],
  },

  work: {
    h2: 'What the rangers do',
    lede: ['Most of our rangers do one of four jobs, though everybody covers for everybody in a busy week. The numbers are for this summer, out of 31.', {
      3: 'Until further notice, every ranger on duty helps with the 6 pm trail sweep, whatever their usual job.',
      4: 'The head count on the evening of Sept. 16 was one.',
    }],
    jobs: [
      ['Patrol and backcountry, about ten', 'Patrol rangers drive the park roads, walk the trails, check the trail registers and take most of the calls on the ranger line. They also do search and rescue, which in a normal summer means sprained ankles and people who took a wrong turn below the pass. Two of them are based at the Pass Hut and cover the backcountry above Halloran Meadows.'],
      ['Interpretation, six', 'The interpretive rangers give the talks and walks on the Programs page, run the Junior Ranger program for kids 6 to 12 and put together the Basin Bulletin. Ask them about any bird call you hear.'],
      ['Trail crew, eight', 'The crew keeps the five trails open. That means clearing downed trees, fixing steps and drainage, and rebuilding boardwalk. If you come up on them working, wait until somebody waves you through.'],
      ['Entrance stations and the ranger station desk, about seven', "They sell passes, hand out maps and the Basin Bulletin, and answer the same few questions all day, mostly where to park and whether the lake is warm (it isn't)."],
    ],
    winter: ['In winter', 'From November to April there are about a dozen rangers, mostly on patrol. The ranger station is open weekdays only, and one backcountry ranger patrols the pass on skis.'],
    uniform: ['Uniforms', "Rangers wear a gray shirt with the park patch on both sleeves, green trousers, a name tag and, in summer, a flat-brimmed hat. Lodge, store and dock staff work for the Authority too, but they wear a green Basin Lodge shirt instead of a uniform. All staff carry a photo ID card and will show it if you ask."],
  },

  contact: {
    h2: 'Getting hold of a ranger',
    paras: [
      ['The ranger line is 555-0142, answered from 6 am to 8 pm every day. During office hours it rings at the ranger station, and after 5 pm it goes to the evening patrol ranger.', {
        3: 'The ranger line, 555-0142, is answered in daylight only.',
        4: "Call 555-0142 in daylight only. After dark it isn't a ranger who answers.",
        5: "Don't call the ranger line.",
      }],
      { text: ["Every ranger carries a radio, and so do the lodge front desk, both entrance stations, the Pass Hut and the camp host. There's no cell coverage past the lodge, so finding one of them is usually quicker than finding a phone.", {
        3: "Rangers use post numbers on the radio now, not names. Staff don't know your name, so if somebody off the trail calls you by it, that isn't us.",
        4: "One radio is still being answered. It's at the ranger station.",
      }], until: 4 },
      { text: ["When the line is closed, call the lodge front desk at 555-0169. They answer at any time and can radio the ranger on call. For an emergency, use any lodge or station phone. The nearest hospital is Tolliver Community Hospital, sixty miles south.", {
        1: 'When the line is closed, call the lodge front desk at 555-0169. They answer at any hour and can radio the ranger on call. For an emergency, use any lodge or station phone. The nearest hospital is Tolliver Community Hospital, sixty miles south.',
        3: 'After dark, stay where you are and call the front desk, 555-0169. Staff doing rounds knock at door height and say your room number.',
        4: "The front desk isn't answering. Stay inside until daylight.",
      }], until: 4 },
      { text: ["When you report something, tell us where you were, what time it was, what you saw or heard, and how many are in your group. If somebody's hurt, say that first.", {
        2: 'When you report something, tell us where you were and what time it was. If it was the echo, tell us how many you counted.',
        3: 'Count your group by touch before you call, and tell us the number.',
      }], until: 4 },
      { text: ["Rangers patrol the trails every day. From October to March, when the days are short, they sweep each trail before dark and check the register for anybody who hasn't signed out. If you're still out at dusk, they'll come and find you.", {
        3: 'Rangers sweep the trails at 6 pm. Trails close at dusk.',
        4: "There's no evening sweep. Be off the Lakeshore Loop well before dusk.",
      }], until: 4 },
    ],
    // a sentence with a link in it: before, the link's words, after. The link goes to about/#jobs.
    jobs: ['Jobs and seasonal hiring are on the ', 'About page', '.'],
  },
};
