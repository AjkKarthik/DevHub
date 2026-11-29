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
  selector: 'app-qa-playwright-cypress-qa',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './playwright-cypress-qa.html',
  styleUrl: './playwright-cypress-qa.scss'
})
export class QaPlaywrightCypressQa {
  readingTime = 17;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-playwright-cypress-qa';
  nextRoute = '/qa/api-testing-qa';
  nextLabel = "API Testing for QA";

  prerequisites: Prerequisite[] = [
    {
      "label": "Test Automation Fundamentals",
      "route": "/qa/automation-fundamentals"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "test / it",
      "type": "function",
      "desc": "Defines one automated test case"
    },
    {
      "name": "test.describe / describe",
      "type": "function",
      "desc": "Groups related tests, often one feature or page"
    },
    {
      "name": "--grep @smoke",
      "type": "syntax",
      "desc": "Run only tests whose title or tags match"
    },
    {
      "name": "retries",
      "type": "keyword",
      "desc": "Re-run failed tests; Playwright marks pass-on-retry as flaky"
    },
    {
      "name": "trace: on-first-retry",
      "type": "keyword",
      "desc": "Record a Playwright trace when a test is retried"
    },
    {
      "name": "cy.intercept",
      "type": "method",
      "desc": "Stub or spy on network requests in Cypress"
    },
    {
      "name": "Test case ID mapping",
      "type": "keyword",
      "desc": "Link automated tests to manual cases and requirements"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "From manual case to automated spec",
      "points": [
        "Do not translate every manual step one to one. Automate the intent: set up state through APIs, perform the user action in the UI, and assert the outcome the case cares about.",
        "Keep one behaviour per test, independent data per test and no reliance on test order, so tests can run in parallel and be retried safely.",
        "Use stable, user-facing locators: Playwright’s getByRole, getByLabel and getByTestId; in Cypress, cy.get on data-cy or data-testid attributes or cy.contains for visible text.",
        "Record the mapping (test case ID in the title or in an annotation) so coverage reports and traceability matrices can be generated."
      ]
    },
    {
      "heading": "Organising runs with tags",
      "points": [
        "Tag tests by purpose: @smoke for the build gate, @regression for the full suite, @critical for release blockers, and feature tags for selective runs.",
        "Run the smoke subset on every pull request, the full regression nightly or before release, and cross-browser projects on a schedule.",
        "In Playwright use --grep and --grep-invert; in Cypress tag filtering comes from a plugin such as @cypress/grep or from separate spec folders."
      ]
    },
    {
      "heading": "Reports, traces and failures",
      "points": [
        "Playwright’s HTML report shows each test with steps, attachments, screenshots and videos; the trace viewer replays a failing run step by step with DOM snapshots, console and network logs.",
        "Cypress shows command logs in the runner, records screenshots and videos in run mode, and Cypress Cloud adds history and flake detection.",
        "Publish JUnit XML or similar reports to CI so failures appear in pull requests and test management tools.",
        "Triage every failure: product bug (raise a defect), test bug (fix the test), environment problem (fix or report infrastructure)."
      ]
    },
    {
      "heading": "Choosing a tool",
      "points": [
        "Playwright: Chromium, Firefox and WebKit; multiple tabs, origins and browser contexts; JavaScript/TypeScript, Python, Java and .NET; built-in parallelism, sharding and trace viewer.",
        "Cypress: runs inside the browser with an interactive time-travel runner, strong component testing, JavaScript/TypeScript only; supports Chrome-family browsers, Firefox and experimental WebKit, with some limits around multiple tabs.",
        "Selection criteria: browsers you must cover, languages your team uses, need for multiple tabs or origins, CI parallelism, existing skills and reporting needs. Run a short proof of concept with your hardest flows."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Playwright: IDs and tags",
      "code": "import { test, expect } from '@playwright/test';\n\ntest.describe('checkout', () => {\n  test('[TC-1042] guest can check out with a card', { tag: ['@smoke', '@critical'] }, async ({ page, request }) => {\n    // Arrange via API: create a product in the cart\n    const cart = await (await request.post('/api/carts', { data: { sku: 'SHIRT-M', qty: 1 } })).json();\n    await page.goto(`/checkout?cart=${cart.id}`);\n\n    await page.getByLabel('Email').fill('guest@example.com');\n    await page.getByLabel('Card number').fill('4242 4242 4242 4242');\n    await page.getByRole('button', { name: 'Pay' }).click();\n\n    await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();\n  });\n\n  test('[TC-1043] declined card shows a clear error', { tag: '@regression' }, async ({ page }) => {\n    // ...\n  });\n});\n\n// npx playwright test --grep @smoke\n// npx playwright test --grep @regression --grep-invert @slow",
      "language": "typescript"
    },
    {
      "label": "Playwright config for QA",
      "code": "import { defineConfig } from '@playwright/test';\n\nexport default defineConfig({\n  retries: process.env.CI ? 2 : 0,\n  reporter: [['html', { open: 'never' }], ['junit', { outputFile: 'results/junit.xml' }]],\n  use: {\n    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',\n    trace: 'on-first-retry',\n    screenshot: 'only-on-failure',\n    video: 'retain-on-failure',\n  },\n});",
      "language": "typescript"
    },
    {
      "label": "Cypress equivalent",
      "code": "// cypress/e2e/checkout.cy.ts\ndescribe('checkout', () => {\n  it('[TC-1042] guest can check out with a card', () => {\n    cy.intercept('POST', '/api/payments').as('pay');\n    cy.visit('/checkout');\n    cy.get('[data-cy=email]').type('guest@example.com');\n    cy.get('[data-cy=card-number]').type('4242424242424242');\n    cy.contains('button', 'Pay').click();\n    cy.wait('@pay').its('response.statusCode').should('eq', 201);\n    cy.contains('h1', 'Order confirmed').should('be.visible');\n  });\n});",
      "language": "typescript"
    },
    {
      "label": "Coverage from titles",
      "code": "const manualCases = ['TC-1040', 'TC-1041', 'TC-1042', 'TC-1043', 'TC-1044'];\nconst automatedTitles = [\n  '[TC-1042] guest can check out with a card',\n  '[TC-1043] declined card shows a clear error',\n  '[TC-1040] cart total updates when quantity changes',\n];\n\nconst automated = new Set(automatedTitles.map(t => t.match(/\\[(TC-\\d+)\\]/)?.[1]).filter(Boolean));\nconst missing = manualCases.filter(id => !automated.has(id));\nconsole.log(`automated ${automated.size}/${manualCases.length}, missing: ${missing.join(', ')}`);\n// automated 3/5, missing: TC-1041, TC-1044",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Copying manual steps literally",
      "wrong": "Test: open home, click Login, type user, click Products, scroll,\nclick Shirt, click Add, open cart ... (25 UI steps to reach checkout)",
      "right": "Create the cart through the API, open /checkout directly,\nthen test the checkout behaviour in the UI.",
      "explanation": "Long UI setup is slow and fails for reasons unrelated to the case under test. Arrange state through APIs."
    },
    {
      "title": "Hiding flakiness behind retries",
      "wrong": "retries: 5   // \"the pipeline is green now\"",
      "right": "retries: 2 in CI, review the \"flaky\" list in the report every day,\nquarantine and fix repeat offenders.",
      "explanation": "Retries reduce noise but a test that needs them is telling you about a test or product problem."
    },
    {
      "title": "Tests that depend on each other",
      "wrong": "test 1 creates an order, test 2 cancels \"the order from test 1\"",
      "right": "Each test creates the data it needs (fixture or API call)\nand cleans up after itself.",
      "explanation": "Order-dependent tests break under parallel execution, retries and when run individually."
    },
    {
      "title": "No link back to the test case",
      "wrong": "test('works', async () => { ... })",
      "right": "test('[TC-1042] guest can check out with a card', ...)",
      "explanation": "Meaningful titles with IDs make reports readable and allow coverage and traceability reporting."
    }
  ];

  challenge: Challenge = {
    "title": "Plan the CI runs",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write planRuns(tests). Each test is { title, tags: string[], seconds }. Return { pr, nightly } where pr lists the titles tagged @smoke (excluding any tagged @slow) and nightly lists every test tagged @regression or @smoke; also return prSeconds and nightlySeconds totals. Keep the input order.",
    "hints": [
      "Use tags.includes(...).",
      "Sum seconds for each list.",
      "A test can be in both lists."
    ],
    "starterCode": "interface T { title: string; tags: string[]; seconds: number }\n\nfunction planRuns(tests: T[]) {\n  return { pr: [] as string[], nightly: [] as string[], prSeconds: 0, nightlySeconds: 0 }; // TODO\n}",
    "solution": "interface T { title: string; tags: string[]; seconds: number }\n\nfunction planRuns(tests: T[]) {\n  const pr = tests.filter(t => t.tags.includes('@smoke') && !t.tags.includes('@slow'));\n  const nightly = tests.filter(t => t.tags.includes('@regression') || t.tags.includes('@smoke'));\n  const sum = (list: T[]) => list.reduce((n, t) => n + t.seconds, 0);\n  return { pr: pr.map(t => t.title), nightly: nightly.map(t => t.title), prSeconds: sum(pr), nightlySeconds: sum(nightly) };\n}\n\nconsole.log(JSON.stringify(planRuns([\n  { title: '[TC-1] login', tags: ['@smoke'], seconds: 8 },\n  { title: '[TC-2] checkout', tags: ['@smoke', '@critical'], seconds: 25 },\n  { title: '[TC-3] order history export', tags: ['@regression', '@slow'], seconds: 120 },\n  { title: '[TC-4] full catalogue search', tags: ['@smoke', '@slow'], seconds: 90 },\n  { title: '[TC-5] visual theme', tags: ['@visual'], seconds: 40 },\n])));\n// {\"pr\":[\"[TC-1] login\",\"[TC-2] checkout\"],\"nightly\":[\"[TC-1] login\",\"[TC-2] checkout\",\"[TC-3] order history export\",\"[TC-4] full catalogue search\"],\"prSeconds\":33,\"nightlySeconds\":243}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "How should a long UI setup (adding products to a cart) be handled in an automated checkout test?",
      "options": [
        "Click through every step in the UI",
        "Create the state through an API or fixture, then test checkout in the UI",
        "Skip the test",
        "Use a fixed sleep"
      ],
      "answer": 1,
      "explanation": "API setup is faster and more reliable; the UI part focuses on the behaviour under test."
    },
    {
      "q": "A Playwright test fails, then passes on retry. How is it reported?",
      "options": [
        "Passed",
        "Failed",
        "Flaky",
        "Skipped"
      ],
      "answer": 2,
      "explanation": "Playwright labels tests that pass only after a retry as flaky."
    },
    {
      "q": "Which Playwright option runs only smoke tests?",
      "options": [
        "--project smoke",
        "--grep @smoke",
        "--only smoke",
        "--tag smoke"
      ],
      "answer": 1,
      "explanation": "--grep filters by title and tags."
    },
    {
      "q": "Which is a reason to choose Playwright over Cypress?",
      "options": [
        "Interactive time-travel runner",
        "Need for WebKit/Safari engine coverage and multiple tabs or origins",
        "Only JavaScript support",
        "Component testing"
      ],
      "answer": 1,
      "explanation": "Playwright supports Chromium, Firefox and WebKit and multiple pages and contexts natively."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How do you convert a manual regression suite to automation?",
      "a": "Prioritise by risk and frequency (smoke and critical paths first), then automate the intent of each case rather than every click: arrange data through APIs, act in the UI, assert the outcome. Keep tests independent, use stable locators, tag by purpose, put the test case ID in the title, and publish reports to CI and the test management tool. Retire or rewrite manual cases once their automated versions are stable."
    },
    {
      "q": "What would you look at first when an automated UI test fails in CI?",
      "a": "The report: error message, screenshot and, in Playwright, the trace (DOM snapshots, network and console at each step). Decide whether it is a product defect, a test problem (locator, timing, data) or an environment issue, check whether it fails consistently or only sometimes, then raise a defect, fix the test or report the environment problem accordingly."
    },
    {
      "q": "Playwright or Cypress for a new project?",
      "a": "Compare against your needs: browsers and engines (Playwright covers WebKit), multiple tabs and origins, team languages (Playwright supports several, Cypress JavaScript/TypeScript), CI parallelism and cost, component testing, and debugging preferences. Both are solid; run a short proof of concept on your most difficult flows and choose based on evidence."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Automate test intent, keep tests independent and tagged, link them to case IDs, and treat retries and flaky reports as signals.",
    "mustKnow": [
      "Arrange via API, act in the UI, assert outcomes.",
      "Tags: @smoke on PRs, @regression nightly.",
      "Test case IDs in titles for traceability.",
      "Traces, screenshots and videos for triage.",
      "Retries mark tests flaky; fix the cause.",
      "Choose tools by browsers, languages, tabs/origins and team skills."
    ],
    "interviewFocus": [
      "Turn a manual test case into an automated test.",
      "How do you organise smoke and regression runs?",
      "Playwright vs Cypress trade-offs."
    ]
  };
}
