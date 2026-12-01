// Copy for the long sections under the Safety page's grid (src/pages/safety.mjs): water, weather, getting lost or
// hurt, roads, and emergencies. The rules, the trail register and the memo above them are in src/content.mjs
// (`safety`, `reg`, `memo`) and are not in this file.
// Same conventions as src/content.mjs: each piece is a string or [base, { stage: alternate }], and a stage with no
// alternate keeps the most recent one. A paragraph that is only there for some stages is { text, from, until }, as
// in src/blocks.mjs.
//
// These are the long form of the same office's advice as the six rules, so at every stage they must agree with
// `safety.rules` without repeating its sentences: lights off outside from stage 3 ("Carry water" becomes "Keep your
// light off outside"), quiet on the trail from 3, conditions asked for by location from 3, conditions advisory at 4.
// Each place where the ordinary advice runs into the stage 3 instructions is changed once, flatly: the whistle
// (lost.steps[2]), a light at night (lost.steps[3]), answering your name (lost.steps[4]), searches after dark
// (lost.time, as the memo's "That includes search teams"), the register checked on the 6 pm sweep (lost.register),
// and a group kept close enough to touch (weather.lightning).
// Must also agree with: the footer (ranger line daylight only from 3, "don't call after dark" at 4; lodge front desk
// no answer at 4), the ticker (Lakeshore Rd gate locks at dusk from 2, closed past the boat launch at 4), the Plan
// page (dock closed at 4, trails dawn to dusk at 2), the field note (front desk weather updated hourly in daylight
// at 3, last updated Sept. 16 at 4), and the fixed numbers in the brief (speed limits, chains, plowing, phones, first
// aid, Tolliver Community Hospital). Food storage and animal encounters belong to the Wildlife page.
// Facts first stated here: the lake in the 40s a few feet down, even in August; no bridge over Halloran Creek on the
// Echo Pass trail above the meadows; the register gone through at 8 pm; the rescue helicopter based in Tolliver;
// Tomás's avalanche report at the ranger station; the phone locations; about an hour and a half by road to the hospital.
export const safetyMore = {
  water: {
    h2: 'Water',
    lede: "Echo Lake is fed by snowmelt and stays cold all year. Even in August the surface only gets to the upper 50s, and below about 60 feet it's 39°F.",
    paras: [
      "Cold water makes you gasp when you go in. Keep your head up until your breathing settles. After about ten minutes your arms stop working well, so don't count on swimming to shore.",
      ['There are no lifeguards in the park. Swim close to shore, with somebody watching. Off the lodge dock the lake is 260 feet deep.', {
        4: 'Stay out of the lake. The line on the new map goes straight through it.',
      }],
      ['Wear a life jacket in any boat, and buckle it. Rentals come with them. Children wear one on the dock too.', {
        2: 'Rental canoes and kayaks stay in sight of the dock. Life jackets on and buckled.',
        4: 'The dock is closed and the rental boats are out of the water.',
      }],
    ],
    crossH: 'Stream crossings',
    cross: "Streams run high from late May into July, highest in the late afternoon. There's no bridge over Halloran Creek on the Echo Pass trail above the meadows. Cross in the morning, facing upstream, and if the water is over your knees, turn around.",
    drinkH: 'Drinking water',
    drink: "Tap water at the lodge, the ranger station and Cedar Flats is treated. There's none on the trails. Lake and stream water carries giardia, so filter it or boil it for a minute, three minutes above 6,500 feet.",
  },

  weather: {
    h2: 'Weather',
    lede: ["It's usually about 20 degrees colder at the pass than at the lake. Most summer afternoons, thunderheads build over Corrie Peak after about 1 pm. If you're going high, start early.", {
      2: "It's usually about 20 degrees colder at the pass than at the lake. If you're going high, start early and be back before dusk. Trails are open dawn to dusk for now.",
      3: 'Weather is posted every hour in daylight at the lodge front desk. For conditions, call the ranger line.',
      4: 'The weather board at the front desk was last updated on the 16th. There is a conditions advisory for the whole basin.',
      5: 'Not being updated.',
    }],
    coldH: 'Cold and rain',
    cold: "You can get hypothermia here in July, in a cold rain at the pass. Carry a rain shell and a warm layer even if it's 80 at the lodge. If someone can't stop shivering, or starts fumbling and goes quiet, get them out of the wind and into dry clothes.",
    lightningH: 'Lightning',
    lightning: ["If you can hear thunder, you're close enough to be hit. Get off the ridges and below the treeline, and stay off the rail at Echo Point. A group should spread out, at least 50 feet apart.", {
      3: 'If you hear thunder, get below the treeline. Keep your group close enough to touch.',
    }],
    snowH: 'Snow and avalanches',
    snow: [
      ["Above 7,500 feet there's snow most of the year, and parts of the Echo Pass trail stay buried into July.", {
        3: 'All ground above 7,500 feet is closed until further notice.',
        4: 'All ground north of the lake above 3,760 feet is closed.',
      }],
      ["From November to May the slopes below Corrie Peak slide. Carry a beacon, a probe and a shovel, and read Tomás's avalanche report at the ranger station before you go up.", {
        4: 'There has been no report from the pass since the 15th.',
      }],
    ],
    heatH: 'Heat and smoke',
    heat: 'August is hot at the lake, and some years smoky. Hike early and carry extra water. When there are fires in the region, smoke settles into the basin overnight and is worst in the morning. Air quality is posted at the lodge front desk.',
  },

  lost: {
    h2: 'If you get lost or hurt',
    lede: ['Most people who get lost here are found within a few hours, on a trail or close to one.', {
      6: 'Stay where you are.',
    }],
    steps: [
      "Stop as soon as you aren't sure where you are.",
      "If you're on a trail, stay on it. Trails are where we look first.",
      ["Blow three blasts on a whistle, wait a minute, and do it again. Three of anything is the call for help, but a whistle carries farther than your voice.", {
        3: "Don't whistle or shout, even for help. Stay put and stay quiet.",
      }],
      ['Make yourself easy to find. Sit in the open and spread out something bright so a ranger can see it. At night, switch your headlamp on every few minutes.', {
        1: 'Make yourself easy to find. Sit in the open and spread out something bright where it can be seen. At night, switch your headlamp on every few minutes.',
        3: 'After dusk, put away anything bright and keep your headlamp and phone screen off.',
        4: "Don't make yourself easy to find.",
      }],
      ["When you hear your name, answer. Searchers call out the name of the person they're looking for.", {
        3: "Searchers won't call your name.",
      }],
    ],
    reportH: 'Reporting someone missing',
    report: ["If someone in your group is missing, call the ranger line, 555-0142, or tell the lodge front desk right away. Don't go back out to look first. Have this ready.", {
      3: "If someone in your group is missing, tell the front desk before dusk. Don't go out to look, and don't call their name. Have this ready.",
      4: "If someone in your group is missing, call the ranger line in daylight. Don't go out to look for them. Have this ready.",
    }],
    ask: [
      'Their name and age, and what they look like',
      "What they're wearing. Jacket and pack color matter most, because that's what we see first.",
      'Where and when you last saw them, and which trail they were on',
      'What they have with them',
      'Medical conditions and medicines',
      'Shoe size and make, if you know it. Trackers look for the tread.',
    ],
    searchH: 'How a search starts',
    register: ["Most searches start with the trail register. A ranger goes through the day's page at 8 pm. If someone signed in and not out, we look for their car and check their site or room, and then we start searching. If you forget to sign out, call the ranger line and save us the trip.", {
      3: 'Rangers check the register on the 6 pm sweep.',
      4: 'The register is checked in daylight only.',
    }],
    time: ["On the Lakeshore Loop a ranger can usually reach you within an hour. Halloran Meadows takes two to three hours on foot, and the pass six or more. The helicopter is based in Tolliver and can't fly in cloud, so above the meadows carry enough to spend a night out.", {
      3: 'Searches stop at dusk and start again at first light.',
      4: "We are not sending teams out after dark. In daylight we're searching the Lakeshore Loop and nowhere else.",
      5: 'Nobody is searching.',
    }],
  },

  roads: {
    h2: 'On the road',
    lede: 'The speed limit is 35 mph on park roads and 15 mph at the lodge and in the campground. Lakeshore Rd is narrow and winding and has almost no shoulder.',
    paras: [
      "Elk and deer are on the road at dawn and dusk. If one crosses, slow down and wait, because there's usually another.",
      { text: ["To look at something, use a pullout and get all the way off the pavement. No parking on the shoulder. It's soft, and in places it drops to the lake.", {
        3: "If you see something in the lake or the trees, don't pull over. Keep driving.",
      }], until: 4 },
      'Carry tire chains from November 1 to April 1. In winter Lakeshore Rd is plowed as far as the lodge and the south road as far as the ranger station. The rest is closed.',
      ["There are no lights on park roads outside the lodge. Use your high beams when nobody's coming.", {
        2: 'The Lakeshore Rd gate locks at dusk now, 7:42 tonight.',
        3: 'Be parked and inside by 7:42.',
        4: 'Lakeshore Rd is closed past the boat launch, staff vehicles only. Staff drive it with the headlights off.',
      }],
    ],
    // the note's words around its link to the Park rules page
    note: ['The full traffic rules are on the ', 'Park rules', ' page.'],
  },

  emergencies: {
    h2: 'Emergencies and medical help',
    lede: ['Call the ranger line, 555-0142, from 6 am to 8 pm. After 8, call the lodge front desk, 555-0169, which is staffed around the clock.', {
      3: 'The ranger line is answered in daylight only. After dark, call the front desk from indoors.',
      4: "The ranger line is answered in daylight, by one ranger. Don't call it after dark. The front desk isn't answering.",
    }],
    phonesIntro: "There's no cell coverage past the lodge. You'll find a phone at these places.",
    phones: [
      ['Basin Lodge', ['Lobby and front porch, any hour', { 3: 'Lobby only after dusk', 5: 'Closed' }]],
      ['Ranger station', 'Outside the front door'],
      ['Entrance stations', ['Outside the booth, West and South', { 5: 'Nobody there' }]],
      ['Cedar Flats', ['Outside the shower building, by the entrance', { 4: 'Closed' }]],
      ['Pass Hut', ['Radio, daily through Sept. 30', { 3: 'Radio, daylight only', 4: 'No answer since Sept. 15' }]],
    ],
    paras: [
      'Every ranger is trained in first aid. There are first-aid rooms at the ranger station and the lodge.',
      'The nearest hospital is Tolliver Community Hospital, sixty miles south, about an hour and a half by road.',
      "A search or a rescue costs you nothing. We don't send a bill, so don't put off calling because of money. The ambulance or helicopter company does bill for the ride to the hospital.",
      'Echo Pass is at 8,560 feet. If you get a headache or feel sick up there, slow down and drink water. If it gets worse, go down.',
    ],
    // the note's words around its link to the Wildlife page
    note: ['What to do if you meet a bear or an elk is on the Wildlife page, under ', 'If you meet an animal', '.'],
  },
};
