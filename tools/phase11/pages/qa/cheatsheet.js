module.exports = {
  slug: 'cheatsheet',
  subtitle: 'One page of QA essentials: ISTQB-style glossary terms, test design techniques with when to use them, testing types at a glance, defect severity versus priority, the STLC and a bug report template you can copy.',
  readingTime: 12,
  apis: ['Glossary', 'Test design techniques', 'Testing types', 'Severity vs priority', 'STLC', 'Bug report template'],
  tip: 'When you cannot decide which technique to use, ask what kind of input you have: ranges -> boundary values, categories -> equivalence partitions, combinations of conditions -> decision table, states and events -> state transition, many parameters -> pairwise.',
  gotchas: [
    'Severity (impact on the system) and priority (urgency to fix) are independent — a typo in the logo can be low severity and high priority.',
    'Verification asks "did we build it right?"; validation asks "did we build the right thing?".',
    'Retesting re-runs the failed test after a fix; regression testing checks nothing else broke.',
  ],
  quickRef: [
    { name: 'Error -> Defect -> Failure', type: 'keyword', desc: 'Human mistake -> flaw in the work product -> observable wrong behaviour' },
    { name: 'Verification vs validation', type: 'keyword', desc: 'Built right (to spec) vs right thing built (meets user needs)' },
    { name: 'Equivalence partitioning', type: 'keyword', desc: 'One test per class of inputs expected to behave the same' },
    { name: 'Boundary value analysis', type: 'keyword', desc: 'Test at and around the edges of ranges (2-value or 3-value BVA)' },
    { name: 'Decision table', type: 'keyword', desc: 'All combinations of conditions mapped to actions' },
    { name: 'State transition', type: 'keyword', desc: 'Valid and invalid transitions between states' },
    { name: 'Pairwise testing', type: 'keyword', desc: 'Cover every pair of parameter values with few tests' },
    { name: 'Error guessing / exploratory', type: 'keyword', desc: 'Experience-based techniques' },
    { name: 'Smoke / sanity / regression / retest', type: 'keyword', desc: 'Build gate / focused change check / no side effects / confirm fix' },
    { name: 'Severity vs priority', type: 'keyword', desc: 'Impact vs urgency; set by tester vs product owner (usually)' },
    { name: 'Entry / exit criteria', type: 'keyword', desc: 'Conditions to start / finish a test level or cycle' },
    { name: 'RTM', type: 'keyword', desc: 'Requirements traceability matrix: requirements <-> tests <-> defects' },
  ],
  theory: [
    { heading: 'Seven testing principles (ISTQB)', points: [
      'Testing shows the presence, not the absence, of defects.',
      'Exhaustive testing is impossible — use risk and techniques to choose tests.',
      'Early testing saves time and money.',
      'Defects cluster together in a few modules.',
      'Tests wear out (the pesticide paradox) — review and update them.',
      'Testing is context dependent.',
      'Absence-of-defects fallacy: a defect-free system can still fail to meet user needs.',
    ] },
    { heading: 'STLC at a glance', points: [
      'Requirement analysis: understand what to test, raise questions, identify testable requirements.',
      'Test planning: scope, approach, resources, schedule, risks, entry and exit criteria.',
      'Test design: write test conditions, cases and data using design techniques; build the RTM.',
      'Environment setup: test environment and data ready; smoke test the build.',
      'Test execution: run tests, log defects, retest and run regression.',
      'Test closure: summary report, metrics, lessons learned, archive testware.',
    ] },
    { heading: 'Testing levels and types', points: [
      'Levels: component (unit), component integration, system, system integration, acceptance (UAT, operational, contractual, alpha/beta).',
      'Functional types: smoke, sanity, regression, retesting, end-to-end, exploratory.',
      'Non-functional types: performance (load, stress, spike, soak), security, usability, accessibility, compatibility (cross-browser, mobile), reliability.',
      'Static testing (reviews, static analysis) finds defects without executing code; dynamic testing runs the software.',
    ] },
    { heading: 'Severity vs priority examples', points: [
      'High severity, high priority: checkout crashes for every customer.',
      'High severity, low priority: crash in a rarely used admin export with an easy workaround.',
      'Low severity, high priority: company name misspelt on the home page before a launch.',
      'Low severity, low priority: misaligned icon on a settings page.',
    ] },
  ],
  codeTabs: [
    { label: 'Bug report template', language: 'yaml', code: `id: DEF-1234
title: Promo code stays applied after emptying the cart   # what + where
environment: staging, build 2411, Chrome 131 / Windows 11
severity: high        # impact
priority: P2          # urgency (agreed with PO)
preconditions:
  - Logged in as test customer qa+promo@example.com
steps:
  1. Add any product to the cart
  2. Apply promo code SAVE10
  3. Remove the product (cart is empty)
  4. Add a different product
expected: Promo code is removed when the cart becomes empty; total has no discount
actual: SAVE10 still applied; 10% discount on the new product
frequency: 5/5
attachments: [screenshot.png, har-file.har]
links: [STORY-781, TC-1042]` },
    { label: 'Pick a technique', language: 'typescript', code: `type Input = 'range' | 'categories' | 'condition combinations' | 'states and events' | 'many parameters';

const technique: Record<Input, string> = {
  'range': 'Boundary value analysis (+ equivalence partitions)',
  'categories': 'Equivalence partitioning',
  'condition combinations': 'Decision table',
  'states and events': 'State transition testing',
  'many parameters': 'Pairwise / combinatorial testing',
};

for (const [input, t] of Object.entries(technique)) console.log(input.padEnd(24), '->', t);` },
    { label: 'Boundary values', language: 'typescript', code: `// Age field accepts 18..65 inclusive
function boundaryValues(min: number, max: number, threeValue = false): number[] {
  const values = threeValue
    ? [min - 1, min, min + 1, max - 1, max, max + 1]
    : [min - 1, min, max, max + 1];
  return values;
}
console.log(boundaryValues(18, 65).join(', '));        // 17, 18, 65, 66
console.log(boundaryValues(18, 65, true).join(', '));  // 17, 18, 19, 64, 65, 66` },
  ],
  qna: [
    { q: 'What is the difference between a test scenario, a test case and a test script?', a: 'A test scenario is a high-level thing to test ("customer applies a promo code"). A test case is a specific, repeatable check with preconditions, steps, data and expected result. A test script is an automated implementation of a test case, or in some organisations a detailed manual procedure.' },
    { q: 'What is the difference between retesting and regression testing?', a: 'Retesting (confirmation testing) re-runs the tests that failed to confirm a defect is fixed. Regression testing re-runs a wider set of tests to check that the change did not break anything else.' },
    { q: 'What are entry and exit criteria?', a: 'Entry criteria are the conditions that must be met before a test activity starts (for example a build that passes smoke, test data ready). Exit criteria define when it can finish (for example planned tests executed, no open critical defects, coverage target met). They are agreed in the test plan.' },
    { q: 'What is the pesticide paradox?', a: 'Running the same tests repeatedly finds fewer new defects over time, just as insects become resistant to the same pesticide. Tests must be reviewed and new ones added, and exploratory testing helps find what existing tests no longer catch.' },
  ],
};
