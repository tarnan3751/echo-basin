// Copy for the About the Authority page (/about/). Same conventions as src/content.mjs: each piece is a string or
// [base, { stage: alternate }], and a stage with no alternate keeps the most recent one. A list entry or a table row
// that is only on the page for some stages is an object, { text, from, until } or { cells, from, until }
// (src/blocks.mjs). A piece with {link} in it has a link put there by the page module, to `link`: [address, words].
//
// What must agree with what:
//   - contact.rows follow the footer's contact lines (`foot.contact` in src/content.mjs) at the same stages: the
//     ranger line daylight only at 3, "Something has been answering it." at 4; the front desk "no answer" at 4 and
//     "something picks up" at 5. The mailing address is `site.address` (src/content/site.mjs).
//   - figures: visitors follow `glance` (stage 4 wording), tallest tree follows `glance` at 3, rangers follow the Plan
//     page's "Rangers on duty" row (src/content/plan.mjs) at 4 and 5, species follow the fall count (eleven, Sept. 14).
//   - The staff facts at 4 and 5 are the Rangers page's (`rangers.intro` in src/content.mjs).
//   - Board: second Tuesday of each month, 6 pm, ranger station. Sept. 11 is a Wednesday, so the meetings listed fall
//     on June 11, July 9, Aug. 13 and Sept. 10, and the next is Oct. 8. Paving started Aug. 26 (Conditions log).
//   - Summer head counts on the chart add up: rangers 31 (chief 1, front country 12, backcountry 4, interpretation 6,
//     trail crew 8), lodge and campground 38 (30 + 8), maintenance 9 (5 + 4), office 4. All staff 82 in summer,
//     "about 80" in the intro. Winter about 40, of whom about a dozen are rangers.
//   - Maintained trail: the Echo Pass trail (5.9 mi one way) takes in the Echo Point and Halloran Meadows trails, plus
//     the two loops, 4.2 and 2.8 mi: 12.9 mi. Roads: Lakeshore Rd 15 mi to Cedar Flats, south road 5 mi.
//   - privacy describes the save in src/runtime.js exactly. Change one and change the other.
//   - Words on the organization chart (chart, below) are lettered by src/scene-about.mjs and must match the page.
import { site } from './site.mjs';

export const aboutPage = {
  titles: [
    'About the Authority | Echo Basin National Park',
    'About the Authority | Echo Basin National Park',
    'About the Authority | Echo Basin National Park',
    'About the Authority | Echo Basin National Park',
    'About the Authority | Echo Basin',
    'About the Authority | Echo Basin',
    "Don't turn around",
  ],
  h1: 'About the Authority',
  intro: ['The Echo Basin Park Authority is the public body that runs Echo Basin National Park. It was set up in 1964 and answers to a board of seven members. About 80 people work for it in summer and about 40 in winter.', {
    5: 'The Echo Basin Park Authority was set up in 1964 to run the park.',
  }],

  // The organization chart. Every word lettered on it is here. Names are replaced by post numbers at 3 (the memo's
  // "No names on the radio, post numbers only"), the three missing leads are marked by date at 4 and struck at 5,
  // when every staff box but the chief ranger's is struck through. At 6 a box is added at the foot.
  pic: {
    cap: ["The Authority's organization chart. Head counts are for summer.", {
      3: 'Organization chart, amended Sept. 13. Staff use post numbers on the radio, not names.',
      4: 'Organization chart, amended Sept. 16.',
      5: 'Organization chart. No longer amended.',
      6: 'Organization chart. Updated just now.',
    }],
    label: ['Organization chart of the Echo Basin Park Authority. The seven-member board is at the top and the director under it, a post that is vacant, with I. Okafor acting. Under the director are four divisions with their summer head counts: rangers 31, lodge and campground 38, maintenance 9 and the office 4. The rangers are split into front country, backcountry, interpretation and trail crew, with T. Reyes, J. Halvorsen and S. Whitlow named as leads.', {
      3: 'Organization chart of the Echo Basin Park Authority, amended Sept. 13. The names of staff have been covered over and post numbers typed in their place.',
      4: 'Organization chart of the Echo Basin Park Authority, amended Sept. 16. Three ranger posts are marked in pen as out of contact since Sept. 14, 15 and 16, and the ranger head count is changed from 31 to 1.',
      5: 'Organization chart of the Echo Basin Park Authority. Every box is struck through except the chief ranger, post 1.',
      6: 'Organization chart of the Echo Basin Park Authority. Every box is struck through except the chief ranger, post 1. A new box at the foot reads visitor no. 412,001.',
    }],
  },
  chart: {
    title: 'Echo Basin Park Authority',
    sub: 'Organization chart',
    rev: 'Revised June 28',
    board: { name: 'Board of Directors', line: 'Seven members. Meets 2nd Tuesday, 6 pm', pen: ['', { 4: 'Oct. 8 cancelled' }] },
    director: { name: 'Director', line: 'Vacant', who: ['I. Okafor, acting', { 3: '' }], post: 'Post 1, acting' },
    divisions: [
      { name: 'Rangers', line: 'Chief Ranger', who: ['I. Okafor', { 3: '' }], post: 'Post 1', count: '31', amended: '1', units: [
        { name: 'Front country', line: 'Patrol, entrance stations', count: '12' },
        { name: 'Backcountry', line: ['T. Reyes, lead', { 3: '' }], post: 'Post 7', count: '4', pen: ['', { 4: 'no contact since 9/15', 5: 'Not on current staff list' }] },
        { name: 'Interpretation', line: ['J. Halvorsen, lead', { 3: '' }], post: 'Post 12', count: '6', pen: ['', { 4: 'no contact since 9/14', 5: 'Not on current staff list' }] },
        { name: 'Trail crew', line: ['S. Whitlow, lead', { 3: '' }], post: 'Post 9', count: '8', pen: ['', { 4: 'no contact since 9/16', 5: 'Not on current staff list' }] },
      ] },
      { name: 'Lodge and campground', line: 'Manager', count: '38', units: [
        { name: 'Lodge and dock', line: 'Rooms, kitchen, store', count: '30' },
        { name: 'Cedar Flats', line: 'Campground', count: '8' },
      ] },
      { name: 'Maintenance', line: 'Facilities manager', count: '9', units: [
        { name: 'Roads', line: 'Plowing in winter', count: '5' },
        { name: 'Buildings', line: 'Water and power', count: '4' },
      ] },
      { name: 'Office', line: 'Business manager', count: '4', units: [] },
    ],
    note: 'Head counts are summer staff. Winter: about 40.',
    total: { name: 'All divisions, summer', count: '82', amended: '1' },
    // a typed slip pasted on from stage 3, and retyped at 4
    slip: [['', { 3: 'AMENDED SEPT. 13', 4: 'AMENDED SEPT. 16' }], ['', { 3: 'Radio: post numbers only.' }], ['', { 3: 'No names.' }]],
    you: ['', { 6: 'Visitor no. 412,001' }],
  },

  board: {
    h2: 'The board',
    intro: 'Board members are unpaid, and none of them lives in the park.',
    head: ['Member', 'Seat', 'Term'],
    rows: [
      ['Ruth Ashby, chair', 'Appointed by the governor', 'Year 3 of 4'],
      ['Walter Pruett, vice chair', 'Town of Tolliver', 'Year 2 of 4'],
      ['Linda Farris', 'Appointed by the governor', 'Year 1 of 4'],
      ['Harold Beck', 'County commission', 'Year 4 of 4'],
      ['Carmen Ruiz', 'County commission', 'Year 2 of 4'],
      ['Gordon Haskell', 'Appointed by the governor', 'Year 4 of 4'],
      ['Patricia Nyberg', 'Public member, elected by the board', 'Year 1 of 4'],
    ],
    terms: 'Terms are four years and end on June 30.',
    director: ['The board hires the director, who runs the park day to day. The post has been vacant since June. Chief Ranger Ines Okafor is acting director.', {
      4: "Ines Okafor is acting director. As of September 16 she's the one ranger who answers the radio.",
    }],
    meetingsH: 'Meetings',
    meetings: [
      'The board meets on the second Tuesday of each month at 6 pm at the ranger station. Meetings are open to the public, and the agenda is posted at the ranger station a week ahead.',
      "To speak, sign the sheet by the door before the meeting starts. Each speaker gets three minutes. If you can't come, send your comment in writing and the clerk will read it out.",
    ],
    next: ['Next meeting: Tuesday, Oct. 8, 6 pm, at the ranger station.', {
      3: 'Next meeting: Tuesday, Oct. 8, at 12 noon, at the ranger station. Moved from 6 pm so that it ends in daylight.',
      4: 'The October meeting is cancelled. The board has been informed.',
      5: 'No meetings scheduled.',
    }],
    recentH: 'Recent meetings',
    recent: [
      { date: 'Sept. 10', text: 'Approved winter staffing: twelve rangers, the same as last winter. Heard a report on the Lakeshore Rd paving, which is on schedule.' },
      { date: 'Aug. 13', text: 'Kept all fees the same for next year. Accepted the Cathedral Stand boardwalk as finished.' },
      { date: 'July 9', text: 'Awarded the Lakeshore Rd paving contract, mile 3 to mile 5, to Harlan Brothers Paving of Tolliver, the lowest of three bids.' },
      { date: 'June 11', text: "Accepted the director's retirement, effective June 28, and named Ines Okafor acting director." },
    ],
  },

  plans: {
    h2: 'Plans and reports',
    intro: "Our plans and reports are printed, not posted online. Copies are free at the ranger station, or write and we'll mail you one.",
    items: [
      ['Management plan', 'The Echo Basin Management Plan says what can be built in the park, and where. The current plan was adopted in 2006 and is due for review, starting next spring.'],
      ['Annual report', 'Published each April: visitor numbers, money in and out, staffing, and the work that got done.'],
    ],
    budgetH: 'Budget',
    budgetIntro: 'This year the Authority expects to take in and spend about $9.4 million.',
    budget: [
      ['Passes and permits', '$3.9 million'],
      ['Basin Lodge, cabins, Cedar Flats and the store', '$3.1 million'],
      ['State operating grant', '$2.4 million'],
    ],
    budgetNote: 'About 60 cents of every dollar goes on staff. Most of the rest goes on roads, trails and buildings.',
    commentH: 'Commenting on a plan',
    comment: 'When a plan is open for comment, a notice goes up at the ranger station and under Notices on this page. Send comments in writing, or speak at a board meeting.',
  },

  figures: {
    h2: 'The park in figures',
    intro: 'Figures are for last year unless they say otherwise.',
    head: ['', 'Figure'],
    rows: [
      ['Area', '186,000 acres'],
      ['Visitors last year', ['412,000', { 4: '412,000. This September, 6 unaccounted for.' }]],
      ['Visitors, the four years before', '398,700, 371,200, 389,900 and 356,400, newest first'],
      ['Highest point', 'Mt. Tolliver, 9,650 ft'],
      ['Lowest point', 'Echo River at the park boundary, 3,470 ft'],
      ['Maintained trail', '12.9 mi on five trails (the Echo Pass trail takes in trails 3 and 4)'],
      ['Paved road', '20 mi: Lakeshore Rd 15 mi, south road 5 mi'],
      ['Campsites', '80 at Cedar Flats, plus two group sites'],
      ['Basin Lodge', '24 rooms and 6 cabins'],
      ['Rangers', ['31 in summer, about a dozen in winter', { 4: 'One who answers the radio', 5: 'One' }]],
      ['Species recorded', ['214 at the spring survey', { 4: '11 at the fall count, Sept. 14' }]],
      ['Tallest tree', ['259 ft Douglas fir, Cathedral Stand', { 3: '259 ft Douglas fir (top section lost Sept. 12)' }]],
      ['Most snow in one winter', '58 ft at Echo Pass, winter of 1971 to 1972'],
    ],
    note: 'Visitors are counted at the entrance stations, at 2.7 people a vehicle.',
  },

  news: {
    h2: 'Notices from the Authority',
    intro: 'Office notices, newest first. For trail and road conditions, see {link}.',
    stopped: { from: 5, text: 'No longer updated.' },
    link: ['conditions/', 'Conditions'],
    entries: [
      { date: 'Sept. 16', from: 4, text: 'Basin Lodge is not taking new bookings. Guests with bookings after Sept. 16 will be refunded in full by mail.' },
      { date: 'Sept. 16', from: 4, text: 'The park map has been reprinted. Older copies can be swapped at either entrance station.' },
      { date: 'Sept. 13', from: 3, text: 'The ranger line is staffed in daylight only, until further notice.' },
      { date: 'Sept. 13', from: 3, text: 'The October board meeting moves to 12 noon. It will be held at the ranger station as usual.' },
      { date: 'Sept. 12', from: 2, text: 'The Lakeshore Rd gate is now locked at dusk. Lodge guests arriving in the evening, please plan to be through it by 7:42.' },
      { date: 'Aug. 14', text: 'Fees unchanged next year. The vehicle pass stays at $30 and the annual pass at $55.' },
      { date: 'Aug. 2', until: 4, text: 'The Cathedral Stand boardwalk rebuild is finished. The last section, between posts 4 and 5, opened Aug. 1.' },
      { date: 'July 10', text: 'Paving contract awarded to Harlan Brothers Paving of Tolliver. Work starts in late August.' },
      { date: 'June 20', until: 4, text: 'New accessible fishing platform at the boat launch, level with the parking area. You still need a state fishing license.' },
      { date: 'May 15', text: 'Board summer schedule: June 11, July 9, Aug. 13 and Sept. 10, all at 6 pm at the ranger station.' },
      { date: 'April 30', text: 'Summer hiring is closed. All seasonal posts are filled.' },
    ],
  },

  jobs: {
    h2: 'Jobs and volunteering',
    intro: 'Most of our jobs are seasonal.',
    seasonalH: 'Seasonal jobs',
    seasonal: [
      ['Each summer we hire about 40 seasonal staff: entrance station attendants, lodge and campground staff, trail crew and seasonal rangers. Applications open January 15 and close March 15. Most jobs run mid-May to early October.', {
        4: 'We are not hiring at present.',
      }],
      { until: 3, text: 'Staff housing is limited: 22 beds in shared rooms behind the lodge, $70 a week. They go first to staff from more than an hour away.' },
      { until: 3, text: "To apply, pick up a form at the ranger station or write and we'll mail you one. Return it by mail or in person." },
    ],
    yearH: 'Year-round posts',
    year: ["Year-round jobs are posted at the ranger station and the Tolliver post office when they come open. The director's post has been vacant since June and will be advertised this fall.", {
      4: "The director's post is vacant. Applications are not being taken.",
      5: "One ranger. Please don't ask her about the others.",
    }],
    volunteerH: 'Volunteering',
    volunteer: [
      ['Volunteers host at Cedar Flats and turn out for trail work days. Camp hosts stay a month at a time and get their site free.', {
        4: 'Volunteer programs are cancelled.',
      }],
    ],
    volunteerSee: { until: 3, text: 'See {link} for dates and how to sign up.' },
    volunteerLink: ['programs/#volunteer', 'Volunteering on the Programs page'],
    friendsH: 'Friends of Echo Basin',
    friends: [
      "The Friends of Echo Basin is the park's supporters' group, run by volunteers. It pays for the Junior Ranger booklets, the star talk telescopes and most of the benches on the Cathedral Stand boardwalk.",
      'Membership is $25 a year, or $40 for a household. To join or give, mail a check to Friends of Echo Basin, P.O. Box 118, Tolliver.',
    ],
  },

  contact: {
    h2: 'Contact us',
    intro: "The Authority doesn't have a public email address. Call us or write.",
    rows: [
      ['By mail', site.address],
      ['Ranger line', ['555-0142, 6 am to 8 pm daily. For an emergency at night, call the lodge front desk.', {
        3: '555-0142, daylight only.',
        4: "Please don't call the ranger line after dark. Something has been answering it.",
      }]],
      ['Lodge front desk', ['555-0169, staffed 24 hours. Room and cabin bookings, the dock and the dining room.', {
        4: 'No answer.',
        5: 'Something picks up.',
      }]],
      ['Ranger station', ['Office hours 8 am to 5 pm daily, May to October. November to April, weekdays only.', {
        5: 'Closed to the public.',
      }]],
    ],
    complaintsH: 'Comments and complaints',
    complaints: [
      'Write to us at the address above. Tell us what happened, when and where, and how we can reach you.',
      ["We answer every letter within 20 working days. If you aren't happy with the answer, ask for your letter to go to the board.", {
        4: 'We answer every letter within 20 working days. Letters received since Sept. 16 have not been opened.',
      }],
    ],
    pressH: 'Press',
    press: [
      ['Reporters, call the ranger line and ask for the acting director. Commercial filming and photography need a special use permit.', {
        4: 'The Authority has no comment at present.',
      }],
    ],
    pressSee: { until: 3, text: 'See {link}.' },
    pressLink: ['rules/#permits', 'Permits in Park rules'],
  },

  access: {
    h2: 'Accessibility statement',
    intro: 'This statement covers the website. For getting around the park itself, see {link}.',
    link: ['plan/#access', 'Accessibility on the Plan page'],
    items: [
      'Every page is plain HTML. The words can be read with scripts turned off.',
      'You can use the whole site with a keyboard. The first link on each page, Skip to content, jumps past the menu.',
      'It works with screen readers. Headings are in order and tables have row and column headings.',
      "Text can be made bigger with your browser's zoom. The page rearranges into one column as it grows.",
      'The pictures are drawings. Each has a written description for screen readers.',
      'If your device is set to reduce motion, the alerts along the top stop scrolling.',
      ['The site has background sound. It is off unless you press the Sound off button at the top of the page.', {
        3: 'The site has background sound. Until further notice, please leave it off.',
      }],
    ],
    help: "If you can't use something on this site, call the ranger line or write. We'll read it to you over the phone or mail it in large print.",
    checked: 'This statement was last checked in May.',
  },

  privacy: {
    h2: 'Privacy',
    intro: ["This website doesn't use cookies. It has no analytics or tracking, and it doesn't send anything about you to us or to anyone else.", {
      5: 'This site has kept a record since you arrived.',
      6: 'You got here {m} ago.',
    }],
    record: ["So that the pages agree with each other as you move between them, your browser keeps a small record for the length of your visit. It's kept in what browsers call session storage, and it holds:", {
      1: "So that the pages agree with each other as you move between them, your browser keeps a small record for the length of your stay. It's kept in what browsers call session storage, and it holds:",
      5: 'It has:',
      6: 'The record has each page you opened and how long you looked at each picture.',
    }],
    items: [
      { until: 5, text: ["The pages of this site you've opened, and when.", { 5: 'The pages you opened.' }] },
      { until: 5, text: ["Which sections of each page you've scrolled past.", { 5: 'The sections you read.' }] },
      { until: 5, text: ['How long each picture has been on your screen.', { 5: 'How long you looked at each picture.' }] },
      { until: 5, text: ['The time you first arrived.', { 5: 'When you arrived.' }] },
      { until: 5, text: ['One number, for how far through the site you are.', { 4: 'One number. It has gone up since you arrived.', 5: 'How far you got.' }] },
    ],
    kept: ["The record stays in your browser. It isn't sent to us and we can't see it. It's deleted when you close the tab or refresh the page.", {
      5: "It's deleted when you close the tab.",
      6: "You haven't closed the tab.",
    }],
    more: [
      { until: 4, text: "We don't collect names or anything else that identifies you. The fonts and pictures come from this website, not from another company's servers." },
    ],
  },

  terms: {
    h2: 'Terms and disclaimer',
    paras: [
      'This website is provided by the Echo Basin Park Authority as a public service. The Authority makes no warranty, express or implied, as to the accuracy, completeness or timeliness of the information on it, and accepts no liability for any loss, injury or damage arising from its use.',
      'Conditions in the park can change more quickly than this website is updated. Visitors are responsible for confirming current conditions with a ranger before setting out.',
      'Maps and diagrams on this website are for general reference only and are not to be used for navigation.',
      'Reference on this website to any business, product or service is for the convenience of the public and does not constitute an endorsement by the Authority.',
      'Unless otherwise noted, the text, photographs, maps and drawings on this website are the property of the Authority. They may be reproduced for noncommercial purposes with credit to the Authority. Commercial use requires written permission.',
      'The Authority is not responsible for the content of other websites that link to this one.',
      'Use of this website is governed by the laws of the state in which the park is located. These terms may be changed at any time without notice.',
    ],
  },

  records: {
    h2: 'Public records',
    intro: "Most of the Authority's records are open to the public.",
    publicH: 'Already public',
    publicIntro: 'Ask at the ranger station for these.',
    public: [
      'Board agendas and minutes',
      'The budget and the annual reports',
      'The management plan, and the comments received on it',
      'The park rules',
    ],
    askH: 'Asking for a record',
    ask: [
      'Write to the Echo Basin Park Authority, P.O. Box 40, Tolliver. Mark the envelope "Records request."',
      'Describe the record as closely as you can, with the dates it covers.',
      'Say if you want copies mailed, or would rather look at it at the ranger station.',
      'Include your name and a mailing address or phone number.',
    ],
    answer: "We reply within 10 working days with the record, a date when it will be ready, or the reason it's withheld. Looking is free. Copies are 25 cents a page plus postage.",
    withheldH: 'What we withhold',
    withheld: [
      'Personnel files',
      'Medical information about staff or visitors',
      'The names of people in incident, accident and search reports',
    ],
  },

  index: {
    h2: 'Site index',
    // Each group is [heading, [[address, words], ...]]. Pages go under the names they are called by everywhere else.
    groups: [
      ['Visiting', [['', 'Home'], ['plan/', 'Plan your visit'], ['lodging/', 'Lodging and camping'], ['conditions/', 'Conditions'], ['safety/', 'Safety'], ['lost-and-found/', 'Lost and found']]],
      ['Trails', [['trails/', 'Trails'], ['trails/lakeshore-loop/', 'Lakeshore Loop'], ['trails/cathedral-stand/', 'Cathedral Stand'], ['trails/echo-point/', 'Echo Point'], ['trails/halloran-meadows/', 'Halloran Meadows'], ['trails/echo-pass/', 'Echo Pass']]],
      ['The park', [['explore/', 'Explore'], ['wildlife/', 'Wildlife'], ['history/', 'History'], ['programs/', 'Ranger programs'], ['rangers/', 'Meet the rangers']]],
      ['The Authority', [['about/', 'About the Authority'], ['rules/', 'Park rules'], ['credits/', 'Site credits']]],
    ],
  },
};
