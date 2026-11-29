module.exports = {
  slug: 'framework-design',
  subtitle: 'A test automation framework is the structure around your tests: layers, data, configuration, reporting and conventions. Compare Page Object, data-driven, keyword-driven, BDD and hybrid approaches, see how to layer a framework so tests stay readable, and keep environments and secrets out of the test code.',
  readingTime: 19,
  prerequisites: [{ label: 'Selenium WebDriver', route: '/qa/selenium' }, { label: 'Playwright & Cypress for QA', route: '/qa/playwright-cypress-qa' }],
  apis: ['Layered architecture', 'Page Object / Screenplay', 'Data-driven', 'Keyword-driven', 'BDD / Gherkin', 'Fixtures', 'Config per environment'],
  tip: 'Design so a test reads like the manual test case it replaces. If a reviewer needs to read locators or HTTP code to understand what a test checks, that detail belongs in a lower layer.',
  gotchas: [
    'Gherkin is only valuable if business people read or write the scenarios; otherwise it adds a translation layer for nothing.',
    'Keyword-driven frameworks grow their own mini-language; keep the keyword set small and documented.',
    'A "framework" that wraps every tool API in custom code becomes a second product to maintain — wrap only what adds meaning.',
  ],
  quickRef: [
    { name: 'Test layer', type: 'keyword', desc: 'Readable scenarios and assertions' },
    { name: 'Business / flow layer', type: 'keyword', desc: 'Reusable user actions such as placeOrder()' },
    { name: 'Page / API client layer', type: 'keyword', desc: 'Locators and HTTP calls for one page or service' },
    { name: 'Data-driven', type: 'keyword', desc: 'Same test logic executed with rows from a table or file' },
    { name: 'Keyword-driven', type: 'keyword', desc: 'Tests written as sequences of action keywords plus data, e.g. Robot Framework' },
    { name: 'BDD / Gherkin', type: 'keyword', desc: 'Given / When / Then scenarios bound to step definitions (Cucumber, SpecFlow/Reqnroll)' },
    { name: 'Hybrid framework', type: 'keyword', desc: 'Combination, e.g. page objects + data-driven + BDD on top' },
  ],
  theory: [
    { heading: 'Layering', points: [
      'A typical layered framework: tests (what is checked) -> flows or tasks (reusable business actions) -> page objects and API clients (how to talk to the system) -> drivers and utilities (browser, HTTP, database, logging).',
      'Each layer only calls the layer below. Tests never contain raw locators or URLs; page objects never contain assertions about business outcomes.',
      'Cross-cutting concerns — configuration, test data builders, reporting, screenshots on failure, retries — live in shared fixtures or hooks, not copied into each test.',
      'The Screenplay pattern is an alternative to page objects that models actors performing tasks with abilities; it scales well for large suites but has a steeper learning curve.',
    ] },
    { heading: 'Data-driven and keyword-driven', points: [
      'Data-driven testing separates test data from logic: one test runs for each row of a CSV, JSON or table (for example JUnit @ParameterizedTest, pytest.mark.parametrize, Playwright loops over data).',
      'Use it for validation rules, calculations and permission matrices where only inputs and expected outputs change.',
      'Keyword-driven testing describes tests as sequences of keywords (Open Browser, Input Text, Click Button) with arguments. Robot Framework is the best-known example. It lets non-programmers assemble tests from a library of keywords that engineers maintain.',
    ] },
    { heading: 'BDD with Gherkin', points: [
      'Behaviour-driven development uses examples agreed by business, development and QA (the three amigos) written in Gherkin: Feature, Scenario, Given, When, Then, And, Scenario Outline with Examples.',
      'Step definitions (Cucumber for Java/JavaScript, Reqnroll — the community successor of SpecFlow — for .NET, behave for Python) map each step to code, usually calling the flow layer.',
      'Write declarative steps ("When the customer checks out") rather than imperative UI steps ("When I click the Pay button"), so scenarios survive UI changes.',
    ] },
    { heading: 'Configuration and environments', points: [
      'Keep environment-specific values (base URLs, feature flags, test accounts) in configuration files or environment variables selected at run time, e.g. ENV=staging.',
      'Secrets come from the CI secret store or a vault, never from committed config files.',
      'Make test data independent: builders or factories create what each test needs through APIs, with unique values so parallel runs do not collide.',
      'Standardise reporting (JUnit XML plus an HTML report), naming conventions and folder structure, and document how to add a new test.',
    ] },
  ],
  codeTabs: [
    { label: 'Layered structure', language: 'bash', code: `tests/
  checkout/
    guest-checkout.spec.ts      # test layer: scenarios + assertions
flows/
  checkout.flow.ts              # business actions: placeOrder(), applyCoupon()
pages/
  cart.page.ts                  # locators + page actions
  checkout.page.ts
api/
  orders.client.ts              # HTTP calls for setup and verification
data/
  builders/customer.builder.ts  # test data factories
  coupons.csv                   # data-driven inputs
support/
  config.ts                     # reads ENV, baseUrl, flags
  fixtures.ts                   # shared setup/teardown, screenshots on failure
reports/                        # generated, not committed` },
    { label: 'Data-driven test', language: 'typescript', code: `// Same logic, many rows - coupon rules
interface Row { code: string; subtotal: number; expectedDiscount: number }
const rows: Row[] = [
  { code: 'SAVE10', subtotal: 100, expectedDiscount: 10 },
  { code: 'SAVE10', subtotal: 40, expectedDiscount: 0 },   // below 50 minimum
  { code: 'HALF', subtotal: 80, expectedDiscount: 40 },
  { code: 'BOGUS', subtotal: 80, expectedDiscount: 0 },
];

function discount(code: string, subtotal: number): number {
  if (code === 'SAVE10' && subtotal >= 50) return subtotal * 0.1;
  if (code === 'HALF') return subtotal * 0.5;
  return 0;
}

for (const r of rows) {
  const actual = discount(r.code, r.subtotal);
  console.log(actual === r.expectedDiscount ? 'PASS' : 'FAIL', r.code, r.subtotal, actual);
}` },
    { label: 'BDD feature', language: 'gherkin', code: `Feature: Coupon codes at checkout

  Scenario Outline: Applying a coupon
    Given a cart with a subtotal of <subtotal>
    When the customer applies the coupon "<code>"
    Then the discount is <discount>

    Examples:
      | code   | subtotal | discount |
      | SAVE10 | 100      | 10       |
      | SAVE10 | 40       | 0        |
      | HALF   | 80       | 40       |` },
    { label: 'Step definitions', language: 'typescript', run: false, code: `// steps/coupon.steps.ts (Cucumber.js) - steps call the flow layer
import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { checkout } from '../flows/checkout.flow';

Given('a cart with a subtotal of {int}', async function (subtotal: number) {
  this.cart = await checkout.createCartWithSubtotal(subtotal);
});

When('the customer applies the coupon {string}', async function (code: string) {
  this.result = await checkout.applyCoupon(this.cart.id, code);
});

Then('the discount is {int}', function (expected: number) {
  assert.equal(this.result.discount, expected);
});` },
  ],
  mistakes: [
    { title: 'Locators in test files', wrong: `test('checkout', async ({ page }) => {
  await page.click('#root > div:nth-child(3) .btn-primary');
  ...
});`, right: `test('checkout', async ({ page }) => {
  await new CartPage(page).proceedToCheckout();
  ...
});`, explanation: 'Tests should describe behaviour. Locators belong in page objects so a UI change is fixed in one place.' },
    { title: 'Imperative Gherkin', wrong: `When I click "#pay-button"
And I wait 3 seconds`, right: `When the customer pays with a valid card`, explanation: 'Gherkin is for shared understanding of behaviour. UI details and waits belong in step definitions and lower layers.' },
    { title: 'Hard-coded environment and secrets', wrong: `const baseUrl = 'https://staging.shop.example';
const password = 'Summer2024!';`, right: `const baseUrl = process.env.BASE_URL!;
const password = process.env.QA_PASSWORD!; // from CI secret store`, explanation: 'Config selected at run time lets the same suite run against any environment; secrets must never be committed.' },
    { title: 'Shared, mutable test data', wrong: `All tests log in as qa1@example.com and edit the same order #1001.`, right: `Each test creates its own customer/order through API builders
with unique values, and cleans up afterwards.`, explanation: 'Shared data causes order-dependent failures and makes parallel runs impossible.' },
  ],
  challenge: {
    title: 'Keyword runner',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'Implement a tiny keyword-driven runner. run(steps) receives rows like ["Set", "qty", "3"], ["Set", "price", "4.5"], ["Multiply", "total", "qty", "price"], ["Should Be", "total", "13.5"]. Variables are numbers. "Set" stores a value, "Multiply" stores the product of two variables, "Should Be" compares a variable with an expected value. Return "PASS" or "FAIL: <keyword> at step <n>" (n starting at 1) for the first failing assertion or unknown keyword.',
    hints: ['Use a Map<string, number> for variables.', 'Use a switch on the keyword.', 'Parse numbers with Number().'],
    starterCode: `function run(steps: string[][]): string {
  return 'PASS'; // TODO
}`,
    solution: `function run(steps: string[][]): string {
  const vars = new Map<string, number>();
  for (let i = 0; i < steps.length; i++) {
    const [keyword, ...args] = steps[i];
    switch (keyword) {
      case 'Set':
        vars.set(args[0], Number(args[1]));
        break;
      case 'Multiply':
        vars.set(args[0], (vars.get(args[1]) ?? NaN) * (vars.get(args[2]) ?? NaN));
        break;
      case 'Should Be':
        if (vars.get(args[0]) !== Number(args[1])) return \`FAIL: \${keyword} at step \${i + 1}\`;
        break;
      default:
        return \`FAIL: \${keyword} at step \${i + 1}\`;
    }
  }
  return 'PASS';
}

console.log(run([['Set', 'qty', '3'], ['Set', 'price', '4.5'], ['Multiply', 'total', 'qty', 'price'], ['Should Be', 'total', '13.5']]));
console.log(run([['Set', 'qty', '2'], ['Should Be', 'qty', '3']]));
console.log(run([['Set', 'qty', '2'], ['Divide', 'x', 'qty', 'qty']]));
// PASS
// FAIL: Should Be at step 2
// FAIL: Divide at step 2`,
  },
  quiz: [
    { q: 'In a layered framework, where should locators live?', options: ['In every test', 'In page objects (or screen/component classes)', 'In Gherkin feature files', 'In the CI config'], answer: 1, explanation: 'Page objects encapsulate locators so tests stay readable and changes are made once.' },
    { q: 'Which approach runs the same test logic with many rows of inputs and expected results?', options: ['Keyword-driven', 'Data-driven', 'Exploratory', 'Record and playback'], answer: 1, explanation: 'Data-driven testing separates data from logic.' },
    { q: 'Which Gherkin step is best written?', options: ['When I click #submit and wait 2 seconds', 'When the customer submits the order', 'When the test calls POST /orders', 'When button 3 is pressed'], answer: 1, explanation: 'Declarative steps describe behaviour and survive implementation changes.' },
    { q: 'Robot Framework is primarily an example of...', options: ['BDD only', 'Keyword-driven testing', 'Load testing', 'Mutation testing'], answer: 1, explanation: 'Robot Framework tests are written as keywords with arguments, backed by keyword libraries.' },
  ],
  qna: [
    { q: 'How would you design a test automation framework from scratch?', a: 'Start from the needs: application types (web, API, mobile), team skills, CI and reporting. Choose tools, then define layers — tests, business flows, page objects and API clients, drivers and utilities — plus shared fixtures for setup, data builders and failure artefacts. Add environment configuration via variables, secrets from CI, independent test data, tagging for smoke and regression, standard reports, coding conventions and documentation. Start small with a few valuable tests and evolve.' },
    { q: 'When does BDD with Cucumber make sense?', a: 'When business stakeholders actively take part in writing or reviewing examples, and the Gherkin scenarios become living documentation of agreed behaviour. If only engineers ever read the feature files, BDD tooling adds an extra layer (feature files plus step definitions) without the collaboration benefit, and plain readable tests are often better.' },
    { q: 'What is a hybrid framework?', a: 'A framework combining approaches to use each where it fits — for example page objects and API clients for structure, data-driven tests for rule-heavy checks, and a BDD or keyword layer on top for business-readable acceptance scenarios. Most real-world frameworks are hybrids.' },
  ],
  revision: {
    oneLiner: 'Layer the framework (tests -> flows -> pages/clients -> drivers), separate data and config, and add BDD or keywords only when they serve real readers.',
    mustKnow: [
      'Layers call only the layer below; no locators in tests.',
      'Data-driven: one logic, many data rows.',
      'Keyword-driven: action keywords plus arguments (Robot Framework).',
      'BDD: declarative Given/When/Then with step definitions.',
      'Config via environment; secrets from CI/vault.',
      'Independent, generated test data for parallel runs.',
    ],
    interviewFocus: [
      'Describe a framework you built or would build.',
      'Page Object vs Screenplay.',
      'When not to use Cucumber.',
    ],
  },
};
