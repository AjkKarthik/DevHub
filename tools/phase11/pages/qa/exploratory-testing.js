module.exports = {
  slug: 'exploratory-testing',
  subtitle: 'Exploratory testing is simultaneous learning, test design and execution. Learn how to steer it with charters, time-box it as sessions (SBTM), use heuristics and tours to find what scripted tests miss, and report it so the work is visible and repeatable.',
  readingTime: 18,
  prerequisites: [{ label: 'Test Case Design Techniques', route: '/qa/test-case-design' }],
  apis: ['Charter', 'Session (SBTM)', 'TBS metrics', 'Heuristic', 'Tour', 'Debrief', 'Session notes'],
  tip: 'Write the charter before you start and keep it to one sentence: "Explore <target> with <resources> to discover <information>". A charter that tries to cover the whole app is not a charter.',
  gotchas: [
    'Exploratory is not "ad hoc": without a charter, a time box and notes, nobody can tell what was covered.',
    'Bugs found during exploration still need clear reproduction steps — write them while the details are fresh.',
    'Exploration complements scripted regression; it does not replace checks that must run every release.',
  ],
  quickRef: [
    { name: 'Exploratory testing', type: 'keyword', desc: 'Learning, test design and execution happening at the same time' },
    { name: 'Charter', type: 'keyword', desc: 'Mission for a session: target, resources, information sought' },
    { name: 'Session-based test management (SBTM)', type: 'keyword', desc: 'Time-boxed, chartered sessions with notes and a debrief' },
    { name: 'TBS metrics', type: 'keyword', desc: 'Time split into Test design/execution, Bug investigation, Setup' },
    { name: 'Heuristic', type: 'keyword', desc: 'Fallible rule of thumb that suggests what to try, e.g. SFDIPOT, CRUD' },
    { name: 'Tour', type: 'keyword', desc: 'Themed route through the product, e.g. data tour, money tour' },
    { name: 'Debrief', type: 'keyword', desc: 'Short review of a session with a lead: findings, coverage, next charters' },
  ],
  theory: [
    { heading: 'What exploratory testing is', points: [
      'Exploratory testing means the tester designs and runs tests at the same time, using what each result teaches them to choose the next test. The term was coined by Cem Kaner and developed by James Bach and others.',
      'It is strongest where scripted tests are weak: new or poorly specified features, complex interactions, error handling, and anything a requirement never imagined.',
      'It is a skilled, structured activity. Structure comes from the charter, the time box, the notes and the debrief — not from pre-written steps.',
      'ISTQB lists it as an experience-based technique, alongside error guessing and checklist-based testing.',
    ] },
    { heading: 'Charters and sessions (SBTM)', points: [
      'Session-based test management (Jonathan and James Bach, 2000) organises exploration into uninterrupted sessions, typically 60-120 minutes, each with one charter.',
      'A common charter template (Elisabeth Hendrickson, <em>Explore It!</em>): Explore <code>target</code> with <code>resources</code> to discover <code>information</code>.',
      'Session notes record what was tested, data used, questions, bugs and issues. They are the evidence of coverage.',
      'SBTM splits session time into Test design and execution, Bug investigation and reporting, and Session setup (TBS). Lots of setup or bug time means less actual testing — a useful signal for the lead.',
      'A short debrief after each session (often using PROOF: Past, Results, Obstacles, Outlook, Feelings) turns notes into decisions and new charters.',
    ] },
    { heading: 'Heuristics and tours', points: [
      'Heuristics are rules of thumb that suggest test ideas. SFDIPOT (Structure, Function, Data, Interfaces, Platform, Operations, Time) from James Bach’s Heuristic Test Strategy Model prompts you to look at a product from many angles.',
      'Data heuristics: zero, one, many; empty, very long, unicode and emoji; boundaries; invalid formats; duplicates.',
      'CRUD: for every entity, try create, read, update and delete, and combinations such as deleting something that is still referenced.',
      'Tours (James Whittaker, <em>Exploratory Software Testing</em>) give a theme: the money tour follows features customers pay for, the landmark tour jumps between key features, the back-alley tour visits rarely used ones.',
      'Interrupt and recover: refresh mid-flow, use the back button, lose the network, open two tabs, let the session time out.',
    ] },
    { heading: 'Reporting and fitting it into a process', points: [
      'Report coverage by charter area and the information found (bugs, risks, questions), not by test-case counts.',
      'Convert valuable discoveries into scripted or automated regression checks so they are not lost.',
      'Plan exploration in the test strategy: which areas, how many sessions, who reviews the notes.',
      'Pair exploration (tester with developer or product owner) spreads product knowledge and finds different bugs.',
    ] },
  ],
  codeTabs: [
    { label: 'Session sheet (SBTM)', language: 'yaml', code: `charter: >
  Explore the checkout discount field with expired, stacked and unicode codes
  to discover how invalid input is rejected and reported to the user.
tester: priya
start: 2026-11-28T10:00
duration_minutes: 90
breakdown:            # TBS, percent of session time
  test: 60
  bug: 25
  setup: 15
charter_vs_opportunity: 85/15   # 15% spent on things found off-charter
data_files:
  - promo-codes.csv
test_notes: |
  - Valid code SAVE10 applied once; applying twice shows "already applied". OK.
  - Expired code shows generic "Something went wrong" (BUG-812).
  - Code with trailing space rejected; copy-paste from email adds one (BUG-813).
  - Two codes stacked via two tabs: both discounts applied (BUG-814, high).
bugs: [BUG-812, BUG-813, BUG-814]
issues:
  - Need a list of business rules for stacking codes (question for PO).` },
    { label: 'Charter examples', language: 'typescript', code: `// Explore <target> with <resources> to discover <information>
const charters = [
  'Explore account sign-up with very long, unicode and duplicate e-mail addresses to discover validation gaps',
  'Explore the order history page with a customer that has 10,000 orders to discover performance and paging problems',
  'Explore password reset with expired and reused links to discover security weaknesses',
  'Explore checkout with the network throttled and dropped to discover how failures are recovered',
];

for (const c of charters) {
  const ok = /^Explore .+ with .+ to discover .+/.test(c);
  console.log(ok ? 'OK  ' : 'BAD ', c.slice(0, 60) + '...');
}
// OK   Explore account sign-up with very long, unicode and duplicat...
// OK   Explore the order history page with a customer that has 10,0...
// OK   Explore password reset with expired and reused links to disc...
// OK   Explore checkout with the network throttled and dropped to d...` },
    { label: 'Data heuristics', language: 'typescript', code: `// Quick generator for "interesting" text input during a session
function interestingStrings(maxLen: number): string[] {
  return [
    '',                          // empty
    ' ',                         // whitespace only
    'a',                         // one character
    'a'.repeat(maxLen),          // at the limit
    'a'.repeat(maxLen + 1),      // just over the limit
    'O\\'Brien',                  // apostrophe
    '<b>bold</b>',               // markup
    'Zoë Ångström',              // accented characters
    '日本語',                     // non-Latin script
    '🙂🙂',                       // emoji (2 code points, 4 UTF-16 units)
    ' leading and trailing ',    // padding
  ];
}

for (const s of interestingStrings(10)) console.log(JSON.stringify(s), s.length);` },
  ],
  mistakes: [
    { title: 'Exploring without a charter', wrong: `"I spent the afternoon clicking around the app."`, right: `Charter: Explore bulk user import with malformed CSV files to discover
how errors are reported. 90-minute session, notes and debrief.`, explanation: 'Without a mission and a time box, exploration drifts and nobody can say what was covered or what to do next.' },
    { title: 'No notes, so no evidence', wrong: `Session ends; tester remembers "it looked fine".`, right: `Session notes list areas, data, bugs, questions and the TBS split,
attached to the charter in the test management tool.`, explanation: 'Notes are what make exploratory testing auditable and repeatable. They also feed the debrief and new charters.' },
    { title: 'Treating exploration as the whole strategy', wrong: `"We do exploratory testing instead of regression."`, right: `Exploration for new and risky areas; scripted/automated regression
for behaviour that must not break; findings become new regression checks.`, explanation: 'Exploration finds new information; regression protects known behaviour. A good strategy uses both.' },
    { title: 'Vague bug reports from sessions', wrong: `"Discount stacking is weird sometimes."`, right: `Steps: open checkout in two tabs, apply SAVE10 in tab 1 and WELCOME5 in tab 2,
pay in tab 1. Expected: one code. Actual: both applied (15% off).`, explanation: 'A bug found by exploring still needs precise steps, data and expected versus actual results.' },
  ],
  challenge: {
    title: 'Session metrics',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'Write summarize(sessions). Each session is { charter, minutes, test, bug, setup, bugs } where test/bug/setup are percentages of that session. Return totalMinutes, the minute-weighted average split as whole-number percentages { test, bug, setup }, totalBugs, and a warning list naming every charter whose setup share is above 30%.',
    hints: ['Convert each percentage to minutes before summing, so long sessions count more.', 'Round only at the end.', 'Filter sessions with setup > 30 for the warnings.'],
    starterCode: `interface Session { charter: string; minutes: number; test: number; bug: number; setup: number; bugs: number }

function summarize(sessions: Session[]) {
  return { totalMinutes: 0, split: { test: 0, bug: 0, setup: 0 }, totalBugs: 0, warnings: [] as string[] }; // TODO
}`,
    solution: `interface Session { charter: string; minutes: number; test: number; bug: number; setup: number; bugs: number }

function summarize(sessions: Session[]) {
  const totalMinutes = sessions.reduce((n, s) => n + s.minutes, 0);
  const share = (k: 'test' | 'bug' | 'setup') =>
    Math.round(sessions.reduce((n, s) => n + s.minutes * s[k] / 100, 0) / totalMinutes * 100);
  return {
    totalMinutes,
    split: { test: share('test'), bug: share('bug'), setup: share('setup') },
    totalBugs: sessions.reduce((n, s) => n + s.bugs, 0),
    warnings: sessions.filter(s => s.setup > 30).map(s => \`high setup: \${s.charter}\`),
  };
}

console.log(JSON.stringify(summarize([
  { charter: 'discount codes', minutes: 90, test: 60, bug: 25, setup: 15, bugs: 3 },
  { charter: 'bulk import', minutes: 60, test: 40, bug: 20, setup: 40, bugs: 1 },
  { charter: 'password reset', minutes: 120, test: 75, bug: 15, setup: 10, bugs: 2 },
])));
// {"totalMinutes":270,"split":{"test":62,"bug":19,"setup":18},"totalBugs":6,"warnings":["high setup: bulk import"]}`,
  },
  quiz: [
    { q: 'Which best describes exploratory testing?', options: ['Random clicking without a plan', 'Simultaneous learning, test design and test execution', 'Executing pre-written test cases faster', 'Testing done only by developers'], answer: 1, explanation: 'The defining feature is that design and execution happen together, guided by what the tester learns.' },
    { q: 'In SBTM, what does a high "setup" share in the TBS breakdown suggest?', options: ['The product has many bugs', 'Testers spend a lot of the session preparing environments or data rather than testing', 'The charter was too narrow', 'The session was too short'], answer: 1, explanation: 'Setup time is time not spent testing; a high share points at environment or test data problems.' },
    { q: 'Which is a well-formed charter?', options: ['Test the app', 'Explore the search filters with combinations of empty and conflicting criteria to discover incorrect result counts', 'Run all regression cases for search', 'Find all bugs in checkout'], answer: 1, explanation: 'It names a target, resources and the information sought, and is small enough for one session.' },
    { q: 'What is SFDIPOT?', options: ['A defect severity scale', 'A heuristic for product elements: Structure, Function, Data, Interfaces, Platform, Operations, Time', 'A bug tracking workflow', 'A performance metric'], answer: 1, explanation: 'It is part of James Bach’s Heuristic Test Strategy Model and prompts test ideas from different angles.' },
  ],
  qna: [
    { q: 'How is exploratory testing different from ad hoc testing?', a: 'Ad hoc testing is unstructured and usually undocumented. Exploratory testing is structured by a charter, a time box, session notes and a debrief, and it is a deliberate technique that adapts test design to what the tester learns. The result is evidence of coverage and a list of findings, not just an impression.' },
    { q: 'How do you measure and report exploratory testing?', a: 'With session-based test management: count sessions and charters per area, report the TBS split (test, bug, setup), the bugs and issues found, and the charter-versus-opportunity ratio. Coverage is reported by product area and risk, and the debrief decides the next charters. Test-case counts are not meaningful here.' },
    { q: 'When would you choose exploratory over scripted testing?', a: 'When requirements are incomplete or changing, for new features and risky areas, under tight time constraints, and to find problems no one thought to script. Scripted and automated tests are better for repeatable regression, compliance evidence and checks that must run every release. Most teams use both and turn good exploratory findings into regression tests.' },
  ],
  revision: {
    oneLiner: 'Exploratory testing = learning, designing and executing at once, structured by charters, time-boxed sessions, notes and debriefs.',
    mustKnow: [
      'Charter: Explore <code>target</code> with <code>resources</code> to discover <code>information</code>.',
      'SBTM: 60-120 minute uninterrupted sessions with one charter each.',
      'TBS split: test design and execution, bug investigation, setup.',
      'Heuristics (SFDIPOT, CRUD, data heuristics) and tours generate test ideas.',
      'Debrief after each session; findings become new charters or regression tests.',
      'Complements, never replaces, scripted regression.',
    ],
    interviewFocus: [
      'Write a charter for a feature you know.',
      'Explain SBTM and the TBS metrics.',
      'How do you show the value of exploratory testing to managers?',
    ],
  },
};
