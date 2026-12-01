// Copy for the background reading under the four landscapes on the Explore page (/explore/): how the basin was made,
// climate by elevation, questions about the lake, and the park through the year. It sits under `zones` in
// src/content.mjs and must agree with it at every stage.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one.
// Must agree with:
//   the fixed figures: lake 3,540 ft, eleven miles long, 260 ft deep off the lodge dock (the depth diagram on the
//     Lakeshore Loop page, src/content/trail-lakeshore.mjs), Cathedral Stand 4,270 ft, Halloran Meadows 6,230 ft,
//     Echo Pass 8,560 ft, snow above 7,500 ft, the four cliffs at 600, 1,300, 2,100 and 3,000 ft (`echo`)
//   "the pass usually runs about 20 degrees colder than the lake" (`field`, split.mjs, the Echo Pass trail page),
//     so the table's July highs and January lows keep the lake and the pass about 20 degrees apart
//   the lodge 61°F and pass 38°F on the conditions card (src/scene-trailcards.mjs)
//   Plan page `hours` and `faq` (src/content/plan.mjs): Cedar Flats May to October, Pass Hut staffed through Sept. 30,
//     Tomás on skis November to May, "We don't know yet." for winter at stage 4, the lake out of bounds at stage 4
//   the Echo Lake entry in `zones` for the reflection (2 doesn't match, 3 don't stare, 4 standing in the trees), Dana's
//     account in `voice` (stage 4, "up to about its knees", reported on the 15th), the hero caption at stage 5
//   the Cathedral Stand entry in `zones` for the marks (2 bark missing at forty feet, 4 every trunk marked)
//   the fifth echo in `echo` at stage 2 (a cliff 3,800 ft out, and it's all trees): referred to here, not retold
//   the wildlife count on the 14th (`wildlife`: eleven species, nine of them birds flying over), for the fish
// History and place names belong to the History page and are not written here.
export const exploreMore = {
  geology: {
    h2: 'How the basin was made',
    lede: 'Echo Basin is a glacial trough, a valley dug out by a glacier and left behind when the ice melted.',
    paras: [
      'During the last ice age the ice reached from the pass to past the west end of the lake, and over the lodge it was more than 2,000 feet thick. It melted back about 15,000 years ago and left the valley with steep sides and a wide, flat floor. You can see the shape best from the end of the lodge dock, looking west down the lake.',
      "Where the ice stopped, it dropped what it had been carrying, rock and gravel and boulders the size of a cabin. That ridge across the west end of the valley is a moraine, and it's the dam that holds Echo Lake in. Lakeshore Rd crosses it just inside the West Entrance.",
      "The glacier dug deepest in the middle of the valley, well below the top of the moraine, so the lake is deep. It's eleven miles long, 260 feet deep off the lodge dock and 418 feet at the deepest spot on our chart. That's too much water for one summer to warm up, and snowmelt comes down from the pass the whole time, so below about 60 feet it stays near 39°F all year.",
      ["The four cliffs you hear from Echo Point are rock steps. On the slope below Halloran Meadows the glacier plucked out the softer bands of rock and left the hard ones standing. That's why the cliffs face the point one behind the other, at 600, 1,300, 2,100 and 3,000 feet, and why you get four separate echoes instead of one long one.", {
        2: "The four cliffs you hear from Echo Point are rock steps. On the slope below Halloran Meadows the glacier plucked out the softer bands of rock and left the hard ones standing. That's why the cliffs face the point one behind the other, at 600, 1,300, 2,100 and 3,000 feet, with nothing past the last one but trees.",
      }],
      "Above about 7,500 feet the snow stays most of the year, and in a cool summer it doesn't all melt at the pass. The snowfields on the north side of Corrie Peak are the last of the ice in the basin. They still feed Halloran Creek in August, when every other creek is low.",
    ],
  },

  climate: {
    h2: 'Climate by elevation',
    lede: 'It gets about 4 degrees colder for every thousand feet you climb, so the pass usually runs about 20 degrees colder than the lake. Figures are 30-year averages.',
    head: ['', 'July high', 'January low', 'Snowfall a year', 'Usually free of snow', 'What grows there'],
    rows: [
      ['Echo Lake, 3,540 ft', '77°F', '24°F', '9 ft', 'April to November', 'Western red cedar, Douglas fir and hemlock right down to the water. Alder and willow where the creeks come in.'],
      ['Cathedral Stand, 4,270 ft', '74°F', '21°F', '14 ft', 'May to October', ['Old-growth cedar and Douglas fir, some over 600 years old. Sword fern and moss underneath.', {
        2: 'Old-growth cedar and Douglas fir. Bark missing from some trunks about forty feet up.',
        4: 'Old-growth cedar and Douglas fir. Every trunk is marked at forty feet.',
      }]],
      ['Halloran Meadows, 6,230 ft', '64°F', '12°F', '32 ft', 'Late June to early October', 'Lupine, paintbrush and heather. Clumps of subalpine fir around the edges.'],
      ['Echo Pass, 8,560 ft', '55°F', '3°F', '45 ft', 'None. Some snow lasts all summer.', 'Rock, lichen and low mats of heather. Nothing taller than your knee.'],
    ],
    note: 'Snowfall is the total that falls in a year, not the depth on the ground.',
    paras: [
      'Storms come in from the west, so the West Entrance gets about 90 inches of rain and snow a year and the head of the lake about 60. Nearly all of it falls between November and April. July and August are dry.',
      ["Weather at the pass can change in an hour, even in summer. Call the ranger line for the day's weather before you head up.", {
        1: "Conditions at the pass can change in an hour, even in summer. Call the ranger line for the day's conditions before you head up.",
        3: "The ranger line gives the day's weather, and where conditions were last reported.",
      }],
      ["The park is busiest in July and August and on September weekends. Midweek in late September is quieter, and the weather's usually still good.", {
        4: "September is usually one of our busiest months. As of the 16th, 23 of the lodge's 24 rooms are empty.",
      }],
    ],
  },

  lake: {
    h2: 'About the lake',
    items: [
      ['How deep is Echo Lake?', ['260 feet off the end of the lodge dock. The deepest spot on our chart is 418 feet, about three miles west of the lodge.', {
        4: '260 feet off the lodge dock. A guest reported it standing there on the 15th, in water up to about its knees.',
      }]],
      ['How cold is the water?', ["About 58°F at the surface in August, the warmest it gets. Below about 60 feet it's 39°F all year. Most swimmers last a few minutes.", {
        3: 'Cold. Swim in daylight only, and stay close to shore.',
        4: 'Please stay out of the lake.',
      }]],
      ['Why is it that color?', 'Snowmelt brings very fine rock dust down Halloran Creek. It hangs in the water and turns it green. By September most of it has settled, and off the dock you can see about 25 feet down.'],
      ['When is it like a mirror?', ['Most mornings before about 10, when the wind comes up the valley. Try the end of the dock or the bench on the Lakeshore Loop.', {
        2: "Most mornings before about 10. A few guests say the reflection doesn't always match the shoreline. It's probably the light, but if you see it, note the time and where you were standing.",
        3: "Please don't stare at the reflection.",
        4: "It shows up in the reflection, standing in the trees. It isn't in the trees when you look at them.",
        5: 'Look at the trail instead.',
      }]],
      ['Does it freeze?', "The bays at the west end and around the boat launch freeze most winters. The middle of the lake hasn't frozen all the way across since 1985. Stay off the ice. It's thinnest where the creeks come in."],
      ['Are there fish?', ['Yes. Rainbow and cutthroat trout, kokanee and whitefish, and a few big bull trout in the deep water. Bull trout are protected and have to go back. You need a state fishing license. Boats have to be hand-launched or electric.', {
        4: "The fall count on the 14th didn't find any.",
      }]],
      ['Can I drink it?', "Not without treating it. Filter or boil lake and creek water, even when it looks clean. There's tap water at the lodge, the ranger station and Cedar Flats."],
      ['Where does the water go?', 'Out the west end as the Echo River, through a gap in the moraine. It comes in down Halloran Creek, Cathedral Creek and about thirty smaller streams.'],
    ],
  },

  seasons: {
    h2: 'Through the year',
    lede: ["Dates move a week or two either way with the snow. The Plan page has this year's hours.", { 5: 'Closed to the public.' }],
    rows: [
      ['Spring', 'Snow is off the lake shore by mid-April but deep at Halloran Meadows until late June. The road around the head of the lake to Cedar Flats opens in late April, and the campground in May. Carry chains until April 1.'],
      ['Summer', 'Everything is open, and busy. Wildflowers peak in Halloran Meadows in July. Star talks outside the Pass Hut on Friday and Saturday nights. Snow on the pass trail above 7,500 ft even in August.'],
      ['Fall', ['The elk bulls bugle through September. The Pass Hut is staffed through Sept. 30, about when the first snow comes to the pass. Vine maple turns red along the lake in early October, and Cedar Flats closes at the end of the month.', {
        2: "The elk bulls usually bugle through September. This year they haven't. The Pass Hut is staffed through Sept. 30, about when the first snow comes to the pass. Vine maple turns red along the lake in early October, and Cedar Flats closes at the end of the month.",
        3: 'Trails close at dusk, and dusk comes about two minutes earlier every day.',
        4: 'Lakeshore Loop is the only trail open. Cedar Flats closed on the 16th.',
      }]],
      ['Winter', ["The lodge stays open, and Lakeshore Rd is plowed from the West Entrance to the lodge. The south road is plowed as far as the ranger station, which is open weekdays only. Tomás patrols the pass on skis from November to May. Above Halloran Meadows you'll need skis or snowshoes.", {
        4: "We don't know yet.",
      }]],
    ],
  },

  // the last line on the page, with its link to the History page
  end: { before: "For the park's history and where the names on the map come from, see ", link: 'History', after: '.' },
};
