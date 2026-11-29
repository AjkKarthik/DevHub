import { Component } from '@angular/core';
import { PageMetaComponent } from '../../../shared/page-meta/page-meta';
import { PrerequisitesComponent, Prerequisite } from '../../../shared/prerequisites/prerequisites';
import { QuickRefComponent, QuickRefItem } from '../../../shared/quick-ref/quick-ref';
import { TheoryBlockComponent, TheoryPoint } from '../../../shared/theory-block/theory-block';
import { CodeBlockComponent, CodeTab } from '../../../shared/code-block/code-block';
import { CommonMistakesComponent, CommonMistake } from '../../../shared/common-mistakes/common-mistakes';
import { ChallengeBlockComponent, Challenge } from '../../../shared/challenge-block/challenge-block';
import { QuizBlockComponent, QuizQuestion } from '../../../shared/quiz-block/quiz-block';
import { QnaBlockComponent, QnaItem } from '../../../shared/qna-block/qna-block';
import { RevisionCardComponent, RevisionSummary } from '../../../shared/revision-card/revision-card';
import { PageCompleteComponent } from '../../../shared/page-complete/page-complete';

@Component({
  selector: 'app-qa-framework-design',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './framework-design.html',
  styleUrl: './framework-design.scss'
})
export class QaFrameworkDesign {
  readingTime = 19;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'advanced';
  since = "QA";
  route = 'qa-framework-design';
  nextRoute = '/qa/performance-testing-qa';
  nextLabel = "Performance & Load Testing for QA";

  prerequisites: Prerequisite[] = [
    {
      "label": "Selenium WebDriver",
      "route": "/qa/selenium"
    },
    {
      "label": "Playwright & Cypress for QA",
      "route": "/qa/playwright-cypress-qa"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Test layer",
      "type": "keyword",
      "desc": "Readable scenarios and assertions"
    },
    {
      "name": "Business / flow layer",
      "type": "keyword",
      "desc": "Reusable user actions such as placeOrder()"
    },
    {
      "name": "Page / API client layer",
      "type": "keyword",
      "desc": "Locators and HTTP calls for one page or service"
    },
    {
      "name": "Data-driven",
      "type": "keyword",
      "desc": "Same test logic executed with rows from a table or file"
    },
    {
      "name": "Keyword-driven",
      "type": "keyword",
      "desc": "Tests written as sequences of action keywords plus data, e.g. Robot Framework"
    },
    {
      "name": "BDD / Gherkin",
      "type": "keyword",
      "desc": "Given / When / Then scenarios bound to step definitions (Cucumber, SpecFlow/Reqnroll)"
    },
    {
      "name": "Hybrid framework",
      "type": "keyword",
      "desc": "Combination, e.g. page objects + data-driven + BDD on top"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Layering",
      "points": [
        "A typical layered framework: tests (what is checked) -&gt; flows or tasks (reusable business actions) -&gt; page objects and API clients (how to talk to the system) -&gt; drivers and utilities (browser, HTTP, database, logging).",
        "Each layer only calls the layer below. Tests never contain raw locators or URLs; page objects never contain assertions about business outcomes.",
        "Cross-cutting concerns — configuration, test data builders, reporting, screenshots on failure, retries — live in shared fixtures or hooks, not copied into each test.",
        "The Screenplay pattern is an alternative to page objects that models actors performing tasks with abilities; it scales well for large suites but has a steeper learning curve."
      ]
    },
    {
      "heading": "Data-driven and keyword-driven",
      "points": [
        "Data-driven testing separates test data from logic: one test runs for each row of a CSV, JSON or table (for example JUnit @ParameterizedTest, pytest.mark.parametrize, Playwright loops over data).",
        "Use it for validation rules, calculations and permission matrices where only inputs and expected outputs change.",
        "Keyword-driven testing describes tests as sequences of keywords (Open Browser, Input Text, Click Button) with arguments. Robot Framework is the best-known example. It lets non-programmers assemble tests from a library of keywords that engineers maintain."
      ]
    },
    {
      "heading": "BDD with Gherkin",
      "points": [
        "Behaviour-driven development uses examples agreed by business, development and QA (the three amigos) written in Gherkin: Feature, Scenario, Given, When, Then, And, Scenario Outline with Examples.",
        "Step definitions (Cucumber for Java/JavaScript, Reqnroll — the community successor of SpecFlow — for .NET, behave for Python) map each step to code, usually calling the flow layer.",
        "Write declarative steps (\"When the customer checks out\") rather than imperative UI steps (\"When I click the Pay button\"), so scenarios survive UI changes."
      ]
    },
    {
      "heading": "Configuration and environments",
      "points": [
        "Keep environment-specific values (base URLs, feature flags, test accounts) in configuration files or environment variables selected at run time, e.g. ENV=staging.",
        "Secrets come from the CI secret store or a vault, never from committed config files.",
        "Make test data independent: builders or factories create what each test needs through APIs, with unique values so parallel runs do not collide.",
        "Standardise reporting (JUnit XML plus an HTML report), naming conventions and folder structure, and document how to add a new test."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Layered structure",
      "code": "tests/\n  checkout/\n    guest-checkout.spec.ts      # test layer: scenarios + assertions\nflows/\n  checkout.flow.ts              # business actions: placeOrder(), applyCoupon()\npages/\n  cart.page.ts                  # locators + page actions\n  checkout.page.ts\napi/\n  orders.client.ts              # HTTP calls for setup and verification\ndata/\n  builders/customer.builder.ts  # test data factories\n  coupons.csv                   # data-driven inputs\nsupport/\n  config.ts                     # reads ENV, baseUrl, flags\n  fixtures.ts                   # shared setup/teardown, screenshots on failure\nreports/                        # generated, not committed",
      "language": "bash"
    },
    {
      "label": "Data-driven test",
      "code": "// Same logic, many rows - coupon rules\ninterface Row { code: string; subtotal: number; expectedDiscount: number }\nconst rows: Row[] = [\n  { code: 'SAVE10', subtotal: 100, expectedDiscount: 10 },\n  { code: 'SAVE10', subtotal: 40, expectedDiscount: 0 },   // below 50 minimum\n  { code: 'HALF', subtotal: 80, expectedDiscount: 40 },\n  { code: 'BOGUS', subtotal: 80, expectedDiscount: 0 },\n];\n\nfunction discount(code: string, subtotal: number): number {\n  if (code === 'SAVE10' && subtotal >= 50) return subtotal * 0.1;\n  if (code === 'HALF') return subtotal * 0.5;\n  return 0;\n}\n\nfor (const r of rows) {\n  const actual = discount(r.code, r.subtotal);\n  console.log(actual === r.expectedDiscount ? 'PASS' : 'FAIL', r.code, r.subtotal, actual);\n}",
      "language": "typescript"
    },
    {
      "label": "BDD feature",
      "code": "Feature: Coupon codes at checkout\n\n  Scenario Outline: Applying a coupon\n    Given a cart with a subtotal of <subtotal>\n    When the customer applies the coupon \"<code>\"\n    Then the discount is <discount>\n\n    Examples:\n      | code   | subtotal | discount |\n      | SAVE10 | 100      | 10       |\n      | SAVE10 | 40       | 0        |\n      | HALF   | 80       | 40       |",
      "language": "gherkin"
    },
    {
      "label": "Step definitions",
      "code": "// steps/coupon.steps.ts (Cucumber.js) - steps call the flow layer\nimport { Given, When, Then } from '@cucumber/cucumber';\nimport assert from 'node:assert/strict';\nimport { checkout } from '../flows/checkout.flow';\n\nGiven('a cart with a subtotal of {int}', async function (subtotal: number) {\n  this.cart = await checkout.createCartWithSubtotal(subtotal);\n});\n\nWhen('the customer applies the coupon {string}', async function (code: string) {\n  this.result = await checkout.applyCoupon(this.cart.id, code);\n});\n\nThen('the discount is {int}', function (expected: number) {\n  assert.equal(this.result.discount, expected);\n});",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Locators in test files",
      "wrong": "test('checkout', async ({ page }) => {\n  await page.click('#root > div:nth-child(3) .btn-primary');\n  ...\n});",
      "right": "test('checkout', async ({ page }) => {\n  await new CartPage(page).proceedToCheckout();\n  ...\n});",
      "explanation": "Tests should describe behaviour. Locators belong in page objects so a UI change is fixed in one place."
    },
    {
      "title": "Imperative Gherkin",
      "wrong": "When I click \"#pay-button\"\nAnd I wait 3 seconds",
      "right": "When the customer pays with a valid card",
      "explanation": "Gherkin is for shared understanding of behaviour. UI details and waits belong in step definitions and lower layers."
    },
    {
      "title": "Hard-coded environment and secrets",
      "wrong": "const baseUrl = 'https://staging.shop.example';\nconst password = 'Summer2024!';",
      "right": "const baseUrl = process.env.BASE_URL!;\nconst password = process.env.QA_PASSWORD!; // from CI secret store",
      "explanation": "Config selected at run time lets the same suite run against any environment; secrets must never be committed."
    },
    {
      "title": "Shared, mutable test data",
      "wrong": "All tests log in as qa1@example.com and edit the same order #1001.",
      "right": "Each test creates its own customer/order through API builders\nwith unique values, and cleans up afterwards.",
      "explanation": "Shared data causes order-dependent failures and makes parallel runs impossible."
    }
  ];

  challenge: Challenge = {
    "title": "Keyword runner",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Implement a tiny keyword-driven runner. run(steps) receives rows like [\"Set\", \"qty\", \"3\"], [\"Set\", \"price\", \"4.5\"], [\"Multiply\", \"total\", \"qty\", \"price\"], [\"Should Be\", \"total\", \"13.5\"]. Variables are numbers. \"Set\" stores a value, \"Multiply\" stores the product of two variables, \"Should Be\" compares a variable with an expected value. Return \"PASS\" or \"FAIL: <keyword> at step <n>\" (n starting at 1) for the first failing assertion or unknown keyword.",
    "hints": [
      "Use a Map<string, number> for variables.",
      "Use a switch on the keyword.",
      "Parse numbers with Number()."
    ],
    "starterCode": "function run(steps: string[][]): string {\n  return 'PASS'; // TODO\n}",
    "solution": "function run(steps: string[][]): string {\n  const vars = new Map<string, number>();\n  for (let i = 0; i < steps.length; i++) {\n    const [keyword, ...args] = steps[i];\n    switch (keyword) {\n      case 'Set':\n        vars.set(args[0], Number(args[1]));\n        break;\n      case 'Multiply':\n        vars.set(args[0], (vars.get(args[1]) ?? NaN) * (vars.get(args[2]) ?? NaN));\n        break;\n      case 'Should Be':\n        if (vars.get(args[0]) !== Number(args[1])) return `FAIL: ${keyword} at step ${i + 1}`;\n        break;\n      default:\n        return `FAIL: ${keyword} at step ${i + 1}`;\n    }\n  }\n  return 'PASS';\n}\n\nconsole.log(run([['Set', 'qty', '3'], ['Set', 'price', '4.5'], ['Multiply', 'total', 'qty', 'price'], ['Should Be', 'total', '13.5']]));\nconsole.log(run([['Set', 'qty', '2'], ['Should Be', 'qty', '3']]));\nconsole.log(run([['Set', 'qty', '2'], ['Divide', 'x', 'qty', 'qty']]));\n// PASS\n// FAIL: Should Be at step 2\n// FAIL: Divide at step 2"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "In a layered framework, where should locators live?",
      "options": [
        "In every test",
        "In page objects (or screen/component classes)",
        "In Gherkin feature files",
        "In the CI config"
      ],
      "answer": 1,
      "explanation": "Page objects encapsulate locators so tests stay readable and changes are made once."
    },
    {
      "q": "Which approach runs the same test logic with many rows of inputs and expected results?",
      "options": [
        "Keyword-driven",
        "Data-driven",
        "Exploratory",
        "Record and playback"
      ],
      "answer": 1,
      "explanation": "Data-driven testing separates data from logic."
    },
    {
      "q": "Which Gherkin step is best written?",
      "options": [
        "When I click #submit and wait 2 seconds",
        "When the customer submits the order",
        "When the test calls POST /orders",
        "When button 3 is pressed"
      ],
      "answer": 1,
      "explanation": "Declarative steps describe behaviour and survive implementation changes."
    },
    {
      "q": "Robot Framework is primarily an example of...",
      "options": [
        "BDD only",
        "Keyword-driven testing",
        "Load testing",
        "Mutation testing"
      ],
      "answer": 1,
      "explanation": "Robot Framework tests are written as keywords with arguments, backed by keyword libraries."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How would you design a test automation framework from scratch?",
      "a": "Start from the needs: application types (web, API, mobile), team skills, CI and reporting. Choose tools, then define layers — tests, business flows, page objects and API clients, drivers and utilities — plus shared fixtures for setup, data builders and failure artefacts. Add environment configuration via variables, secrets from CI, independent test data, tagging for smoke and regression, standard reports, coding conventions and documentation. Start small with a few valuable tests and evolve."
    },
    {
      "q": "When does BDD with Cucumber make sense?",
      "a": "When business stakeholders actively take part in writing or reviewing examples, and the Gherkin scenarios become living documentation of agreed behaviour. If only engineers ever read the feature files, BDD tooling adds an extra layer (feature files plus step definitions) without the collaboration benefit, and plain readable tests are often better."
    },
    {
      "q": "What is a hybrid framework?",
      "a": "A framework combining approaches to use each where it fits — for example page objects and API clients for structure, data-driven tests for rule-heavy checks, and a BDD or keyword layer on top for business-readable acceptance scenarios. Most real-world frameworks are hybrids."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Layer the framework (tests -&gt; flows -&gt; pages/clients -&gt; drivers), separate data and config, and add BDD or keywords only when they serve real readers.",
    "mustKnow": [
      "Layers call only the layer below; no locators in tests.",
      "Data-driven: one logic, many data rows.",
      "Keyword-driven: action keywords plus arguments (Robot Framework).",
      "BDD: declarative Given/When/Then with step definitions.",
      "Config via environment; secrets from CI/vault.",
      "Independent, generated test data for parallel runs."
    ],
    "interviewFocus": [
      "Describe a framework you built or would build.",
      "Page Object vs Screenplay.",
      "When not to use Cucumber."
    ]
  };
}
