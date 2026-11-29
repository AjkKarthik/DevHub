module.exports = {
  slug: 'agile-testing',
  subtitle: 'In agile teams quality is a whole-team responsibility and testing happens inside every sprint, not after it. Learn how testers work in Scrum, the agile testing quadrants, a Definition of Done that includes testing, three amigos conversations and acceptance criteria written as Given/When/Then examples.',
  readingTime: 16,
  prerequisites: [{ label: 'QA Fundamentals & SDLC/STLC', route: '/qa/qa-fundamentals' }],
  apis: ['Whole-team quality', 'Agile testing quadrants', 'Definition of Done', 'Three amigos', 'Acceptance criteria', 'Given / When / Then', 'Shift left'],
  tip: 'Join refinement before the sprint starts. Asking "how will we test this?" and "what happens when ...?" while a story is still a conversation prevents more defects than any amount of testing after the code is written.',
  gotchas: [
    'A "testing sprint" after development sprints is a mini-waterfall: defects are found late and work piles up.',
    'Acceptance criteria are not test cases — they are examples of agreed behaviour; testers still explore beyond them.',
    'Definition of Done applies to every story; Definition of Ready is a team agreement for when a story can start.',
  ],
  quickRef: [
    { name: 'Whole-team approach', type: 'keyword', desc: 'Everyone owns quality; testers coach, design and explore' },
    { name: 'Agile testing quadrants', type: 'keyword', desc: 'Brian Marick’s model: technology/business facing x support team/critique product' },
    { name: 'Definition of Done (DoD)', type: 'keyword', desc: 'Shared checklist a story must meet to be "done"' },
    { name: 'Three amigos', type: 'keyword', desc: 'Business, development and testing perspectives discuss a story together' },
    { name: 'Acceptance criteria', type: 'keyword', desc: 'Conditions a story must satisfy to be accepted' },
    { name: 'Given / When / Then', type: 'syntax', desc: 'Structure for example-based acceptance criteria (Gherkin)' },
    { name: 'Shift left', type: 'keyword', desc: 'Move testing activities earlier in the lifecycle' },
  ],
  theory: [
    { heading: 'Testing inside the sprint', points: [
      'In Scrum the team delivers a potentially releasable increment every sprint, so testing must happen continuously within the sprint: refinement, development and testing overlap.',
      'Testers take part in refinement and planning (risks, testability, test data), pair with developers during implementation, test stories as soon as they are ready, and automate regression checks with the team.',
      'Small stories help: a story that takes the whole sprint to develop leaves no time to test it.',
      'Lisa Crispin and Janet Gregory’s "Agile Testing" describes the tester as a quality coach and questioner for the whole team, not a separate gate.',
    ] },
    { heading: 'Agile testing quadrants', points: [
      'Brian Marick’s quadrants, popularised by Crispin and Gregory, classify tests by two axes: technology-facing vs business-facing, and supporting the team vs critiquing the product.',
      'Q1 (technology-facing, support the team): unit and component tests, usually automated.',
      'Q2 (business-facing, support the team): functional tests, story tests, examples and prototypes, often automated.',
      'Q3 (business-facing, critique the product): exploratory testing, usability testing, user acceptance testing and demos, mostly manual.',
      'Q4 (technology-facing, critique the product): performance, load, security and other non-functional tests, tool-supported.',
      'The quadrants are a planning aid to make sure no kind of testing is forgotten, not a sequence.',
    ] },
    { heading: 'Definition of Done and acceptance criteria', points: [
      'The Definition of Done is the team’s shared quality standard for every increment, for example: code reviewed, unit tests passing, acceptance criteria verified, regression suite green, no open critical defects, documentation updated.',
      'Acceptance criteria are story-specific. Writing them as concrete examples in Given/When/Then form makes them unambiguous and easy to automate.',
      'The three amigos (product owner or BA, developer, tester) meet before development to explore examples, edge cases and questions — example mapping uses cards for rules, examples and questions.',
    ] },
    { heading: 'Metrics and continuous improvement', points: [
      'Useful signals: escaped defects found after release, cycle time, how often stories fail the Definition of Done, automated suite health and flakiness.',
      'Raise testing impediments in the retrospective: unstable environments, missing test data, stories too large to test in the sprint.',
      'Shift left (earlier reviews, examples, automation) and shift right (monitoring, feature flags, canary releases) both belong to agile quality.',
    ] },
  ],
  codeTabs: [
    { label: 'Acceptance criteria', language: 'gherkin', code: `Feature: Free delivery threshold

  Rule: Orders of 50.00 or more get free standard delivery

  Scenario: Order exactly at the threshold
    Given a basket worth 50.00
    When the customer chooses standard delivery
    Then the delivery cost is 0.00

  Scenario: Order just below the threshold
    Given a basket worth 49.99
    When the customer chooses standard delivery
    Then the delivery cost is 4.95

  Scenario: Express delivery is never free
    Given a basket worth 120.00
    When the customer chooses express delivery
    Then the delivery cost is 9.95` },
    { label: 'Definition of Done', language: 'yaml', code: `definition_of_done:
  - Acceptance criteria verified (automated where agreed)
  - Code peer reviewed and merged to main
  - Unit and component tests added; pipeline green
  - Regression suite green; no new flaky tests
  - Exploratory testing session completed for risky stories
  - Accessibility checks (keyboard + automated audit) for UI changes
  - No open critical or high defects for the story
  - Product owner has accepted the story` },
    { label: 'Quadrant planner', language: 'typescript', code: `type Quadrant = 'Q1' | 'Q2' | 'Q3' | 'Q4';
const plan: Record<Quadrant, string[]> = {
  Q1: ['unit tests for threshold calculation'],
  Q2: ['Given/When/Then acceptance tests for delivery cost'],
  Q3: ['exploratory session: basket edits at checkout', 'PO demo'],
  Q4: [],
};

const empty = (Object.keys(plan) as Quadrant[]).filter(q => plan[q].length === 0);
console.log(empty.length ? \`No tests planned for: \${empty.join(', ')}\` : 'All quadrants covered');
// No tests planned for: Q4` },
  ],
  mistakes: [
    { title: 'Testing one sprint behind', wrong: `Sprint N: develop stories. Sprint N+1: testers test sprint N stories.`, right: `Stories are tested and automated within the same sprint;
the Definition of Done includes testing.`, explanation: 'Lagging test sprints recreate waterfall: late feedback, growing defect backlogs and nothing truly "done".' },
    { title: 'Vague acceptance criteria', wrong: `"Delivery should be free for big orders."`, right: `Given a basket worth 50.00, when the customer chooses standard
delivery, then the delivery cost is 0.00 (and 49.99 -> 4.95).`, explanation: 'Concrete examples with boundaries remove ambiguity and become automated tests directly.' },
    { title: 'Tester excluded from refinement', wrong: `Stories arrive in the sprint with criteria written by PO and dev only.`, right: `Three amigos session per story: PO, developer and tester agree
examples, edge cases and open questions before development.`, explanation: 'Testers bring questions about edge cases and testability that are cheap to answer before coding.' },
    { title: 'Quality as the tester’s job only', wrong: `"QA will catch it."`, right: `Developers write unit and component tests, the team pairs on
automation, testers coach and explore.`, explanation: 'In agile teams quality is a whole-team responsibility; a single gatekeeper becomes a bottleneck.' },
  ],
  challenge: {
    title: 'Is the story done?',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'Write checkDone(story, dod). story is { id, checks: Record<string, boolean>, openDefects: { severity: "critical" | "high" | "medium" | "low" }[] }. dod is a list of check names that must be true. A story is done when every DoD check is present and true AND there are no open critical or high defects. Return { id, done, missing } where missing lists unmet DoD items plus "open critical/high defects: N" when applicable.',
    hints: ['A check that is absent counts as not met.', 'Count critical and high defects together.', 'done = missing.length === 0.'],
    starterCode: `interface Story { id: string; checks: Record<string, boolean>; openDefects: { severity: 'critical' | 'high' | 'medium' | 'low' }[] }

function checkDone(story: Story, dod: string[]) {
  return { id: story.id, done: false, missing: [] as string[] }; // TODO
}`,
    solution: `interface Story { id: string; checks: Record<string, boolean>; openDefects: { severity: 'critical' | 'high' | 'medium' | 'low' }[] }

function checkDone(story: Story, dod: string[]) {
  const missing = dod.filter(item => story.checks[item] !== true);
  const blocking = story.openDefects.filter(d => d.severity === 'critical' || d.severity === 'high').length;
  if (blocking) missing.push(\`open critical/high defects: \${blocking}\`);
  return { id: story.id, done: missing.length === 0, missing };
}

const dod = ['code reviewed', 'acceptance criteria verified', 'regression green', 'PO accepted'];
console.log(JSON.stringify(checkDone({
  id: 'SHOP-210',
  checks: { 'code reviewed': true, 'acceptance criteria verified': true, 'regression green': true, 'PO accepted': true },
  openDefects: [{ severity: 'low' }],
}, dod)));
console.log(JSON.stringify(checkDone({
  id: 'SHOP-211',
  checks: { 'code reviewed': true, 'acceptance criteria verified': false, 'regression green': true },
  openDefects: [{ severity: 'high' }, { severity: 'medium' }],
}, dod)));
// {"id":"SHOP-210","done":true,"missing":[]}
// {"id":"SHOP-211","done":false,"missing":["acceptance criteria verified","PO accepted","open critical/high defects: 1"]}`,
  },
  quiz: [
    { q: 'In the agile testing quadrants, where does exploratory testing belong?', options: ['Q1', 'Q2', 'Q3', 'Q4'], answer: 2, explanation: 'Q3 is business-facing and critiques the product: exploratory, usability and acceptance testing.' },
    { q: 'Performance and security testing belong to which quadrant?', options: ['Q1', 'Q2', 'Q3', 'Q4'], answer: 3, explanation: 'Q4: technology-facing tests that critique the product, usually tool-supported.' },
    { q: 'Who takes part in a "three amigos" conversation?', options: ['Three testers', 'Business (PO/BA), development and testing perspectives', 'Three managers', 'Customer, auditor and tester'], answer: 1, explanation: 'Three perspectives explore a story’s examples and edge cases before development.' },
    { q: 'What is the Definition of Done?', options: ['The release date', 'A shared checklist every increment/story must meet to be considered done', 'The list of user stories', 'The test plan'], answer: 1, explanation: 'The DoD is the team’s common quality standard.' },
  ],
  qna: [
    { q: 'How does a tester work in a Scrum team?', a: 'By taking part in every event: refinement (questions, risks, testability, examples), planning (test tasks and estimates), the sprint itself (pairing with developers, testing stories as soon as they are ready, exploratory sessions, automating regression checks), the review (demonstrating tested behaviour) and the retrospective (raising quality impediments). Quality is shared; the tester acts as quality coach and critical questioner.' },
    { q: 'Explain the agile testing quadrants.', a: 'Brian Marick’s model classifies tests by whether they are technology-facing or business-facing and whether they support the team or critique the product. Q1: unit and component tests. Q2: functional and story tests, examples. Q3: exploratory, usability, UAT and demos. Q4: performance, security and other non-functional tests. Teams use it to plan a balanced mix of testing, not as a sequence.' },
    { q: 'What makes good acceptance criteria?', a: 'They are concrete, testable examples agreed by the three amigos before development, covering the main rule, boundaries and important negative cases, ideally in Given/When/Then form so they can be automated. They describe behaviour, not UI clicks, and open questions are resolved before the story starts.' },
  ],
  revision: {
    oneLiner: 'Agile testing = whole-team quality inside every sprint, guided by the quadrants, a testing-aware DoD and example-based acceptance criteria.',
    mustKnow: [
      'Test within the sprint, not one sprint behind.',
      'Quadrants: Q1 unit, Q2 functional/examples, Q3 exploratory/UAT, Q4 non-functional.',
      'Definition of Done applies to every story and includes testing.',
      'Three amigos: business, development, testing.',
      'Given/When/Then examples with boundaries.',
      'Shift left and shift right.',
    ],
    interviewFocus: [
      'Your role as a tester in Scrum events.',
      'Explain the agile testing quadrants.',
      'Write acceptance criteria for a story.',
    ],
  },
};
