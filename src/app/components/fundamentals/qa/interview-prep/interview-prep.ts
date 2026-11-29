import { Component } from '@angular/core';
import { PageMetaComponent } from '../../../shared/page-meta/page-meta';
import { QuickRefComponent, QuickRefItem } from '../../../shared/quick-ref/quick-ref';
import { TheoryBlockComponent, TheoryPoint } from '../../../shared/theory-block/theory-block';
import { QnaBlockComponent, QnaItem } from '../../../shared/qna-block/qna-block';

@Component({
  selector: 'app-qa-interview-prep',
  standalone: true,
  imports: [PageMetaComponent, QuickRefComponent, TheoryBlockComponent, QnaBlockComponent],
  templateUrl: './interview-prep.html',
  styleUrl: './interview-prep.scss'
})
export class QaInterviewPrep {
  readingTime = 35;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";

  quickRef: QuickRefItem[] = [
    {
      "name": "Fundamentals",
      "type": "keyword",
      "desc": "Principles, STLC, verification vs validation, levels"
    },
    {
      "name": "Test design",
      "type": "keyword",
      "desc": "EP, BVA, decision tables, state transition, pairwise"
    },
    {
      "name": "Defects",
      "type": "keyword",
      "desc": "Lifecycle, severity vs priority, good bug reports"
    },
    {
      "name": "Test types",
      "type": "keyword",
      "desc": "Smoke, sanity, regression, exploratory, non-functional"
    },
    {
      "name": "Automation",
      "type": "keyword",
      "desc": "What to automate, pyramid, waits, POM, flakiness"
    },
    {
      "name": "Agile QA",
      "type": "keyword",
      "desc": "Quadrants, DoD, three amigos, shift left"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "How to use this page",
      "points": [
        "Questions are grouped from fundamentals to automation and process. Read the model answer, then say it in your own words with an example from your experience.",
        "Expect follow-ups: \"how would you test X?\", \"what would you do if a developer says it is not a bug?\", \"show me the test cases\".",
        "For scenario questions, structure your answer: clarify requirements, list functional cases (positive, negative, boundaries), then non-functional (performance, security, usability, accessibility, compatibility)."
      ]
    },
    {
      "heading": "Topics interviewers weight most",
      "points": [
        "Test design techniques with real examples — especially boundary values and equivalence partitions.",
        "Defect lifecycle, severity vs priority and writing reproducible bug reports.",
        "Smoke vs sanity vs regression and how you choose a regression set.",
        "Automation judgement: what to automate, the test pyramid, flaky tests, waits and the Page Object Model.",
        "Working in agile teams: acceptance criteria, Definition of Done and collaborating with developers."
      ]
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "Fundamentals: what is the difference between QA, QC and testing?",
      "a": "Quality assurance is process-oriented: it aims to prevent defects through standards, reviews and process improvement. Quality control is product-oriented: it checks the product for defects. Testing is the main QC activity — executing and evaluating the software to find defects and provide information about quality."
    },
    {
      "q": "Fundamentals: what are the seven testing principles?",
      "a": "Testing shows the presence of defects, not their absence; exhaustive testing is impossible; early testing saves time and money; defects cluster; tests wear out (pesticide paradox); testing is context dependent; and the absence-of-defects fallacy — a system with no known defects can still be useless to its users."
    },
    {
      "q": "Fundamentals: what is the difference between verification and validation?",
      "a": "Verification checks that the product is built correctly according to specifications (\"did we build it right?\"), for example reviews and checking against requirements. Validation checks that the right product was built for the users’ real needs (\"did we build the right thing?\"), for example user acceptance testing."
    },
    {
      "q": "Fundamentals: describe the STLC.",
      "a": "Requirement analysis, test planning, test case design (with the traceability matrix), environment setup, test execution (with defect logging, retesting and regression), and test closure (summary report, metrics, lessons learned). Each phase has entry and exit criteria."
    },
    {
      "q": "Fundamentals: what are the levels of testing?",
      "a": "Component (unit) testing, component integration testing, system testing, system integration testing, and acceptance testing (user acceptance, operational, contractual and regulatory, alpha and beta). Each level has different objectives, test basis and usually different people involved."
    },
    {
      "q": "Test design: explain equivalence partitioning and boundary value analysis.",
      "a": "Equivalence partitioning divides inputs into classes expected to behave the same and tests one value per class (valid and invalid). Boundary value analysis tests at the edges of those classes, where defects cluster. For an age field accepting 18 to 65: partitions below 18, 18-65 and above 65; boundary values 17, 18, 65, 66 (or 17, 18, 19, 64, 65, 66 with three-value BVA)."
    },
    {
      "q": "Test design: when would you use a decision table?",
      "a": "When behaviour depends on combinations of conditions, for example a discount that depends on membership, order value and promo code. List conditions and actions, cover each combination (or collapse irrelevant ones), and each column becomes a test case. It exposes missing or contradictory business rules."
    },
    {
      "q": "Test design: what is state transition testing?",
      "a": "It models a system as states, events and transitions — for example an order going from created to paid to shipped to delivered, or cancelled. Tests cover valid transitions and attempt invalid ones (shipping an unpaid order). It suits workflows, account lockouts and anything with a lifecycle."
    },
    {
      "q": "Test design: what is pairwise testing and why use it?",
      "a": "Pairwise (all-pairs) testing chooses a small set of combinations so that every pair of parameter values appears in at least one test. Most defects are triggered by one or two interacting parameters, so it gives good coverage with far fewer tests than all combinations — for example browser x OS x language x payment method."
    },
    {
      "q": "Test design: how would you test a login page?",
      "a": "Clarify requirements first. Functional: valid login, invalid password, unknown user, empty fields, case sensitivity of e-mail vs password, password masking and show/hide, remember me, forgot password flow, account lockout after N attempts, session timeout and logout, redirect to the original page. Non-functional: HTTPS, no credentials in URLs or logs, rate limiting, error messages that do not reveal which field was wrong, keyboard and screen reader access, response time, browser compatibility."
    },
    {
      "q": "Defects: describe the defect lifecycle.",
      "a": "New -&gt; assigned -&gt; open/in progress -&gt; fixed -&gt; ready for retest -&gt; retest -&gt; closed, or reopened if the fix fails. Side states include rejected (not a bug), duplicate, deferred (fix later) and cannot reproduce. The exact states depend on the tool and team workflow."
    },
    {
      "q": "Defects: what is the difference between severity and priority? Give examples.",
      "a": "Severity is the technical impact on the system; priority is how urgently it must be fixed for the business. High severity, low priority: a crash in a rarely used admin report with a workaround. Low severity, high priority: the company name misspelt on the home page before a launch. Testers usually propose severity; the product owner decides priority."
    },
    {
      "q": "Defects: what makes a good bug report?",
      "a": "A clear title saying what and where, environment and build, preconditions, numbered minimal steps, test data, expected versus actual result, frequency, severity, attachments (screenshots, logs, HAR files, video) and links to the requirement or test case. One defect per report, written neutrally."
    },
    {
      "q": "Defects: a developer says \"it works on my machine\". What do you do?",
      "a": "Compare environments, builds, data and configuration; reproduce it together if possible; provide logs, HAR files, screenshots or a recording; check browser, OS, account, feature flags and time zone differences. The goal is shared understanding of the conditions that trigger it, not winning an argument."
    },
    {
      "q": "Defects: what is defect leakage and how do you reduce it?",
      "a": "Defect leakage (escaped defects) is defects found after a test phase or in production that should have been found earlier. Reduce it with early reviews and three amigos sessions, risk-based test design, better test data and environments, automation of regression checks, exploratory testing of risky areas, and root-cause analysis of each escape."
    },
    {
      "q": "Test types: smoke vs sanity testing?",
      "a": "Smoke testing is a broad, shallow, usually automated check of critical functions on every new build to decide whether it is stable enough to test further. Sanity testing is a narrow, quick check of a specific fix or small change, often manual. Neither replaces regression testing."
    },
    {
      "q": "Test types: retesting vs regression testing?",
      "a": "Retesting confirms that a specific defect is fixed by re-running the failed test. Regression testing checks that the change has not broken anything else by re-running a broader, risk-based set of existing tests."
    },
    {
      "q": "Test types: how do you select a regression suite when time is short?",
      "a": "Use risk: areas touched by the change and their dependencies, critical business flows, historically defect-prone modules and recent production incidents. Run the smoke and critical automated suites first, then prioritised manual cases, and report what was not covered so the risk is visible."
    },
    {
      "q": "Test types: what is exploratory testing and how do you make it accountable?",
      "a": "Simultaneous learning, test design and execution. It is made accountable through session-based test management: a charter per session, a time box, session notes listing coverage, data, bugs and questions, the test/bug/setup time split, and a debrief that produces new charters."
    },
    {
      "q": "Test types: what is the difference between functional and non-functional testing?",
      "a": "Functional testing checks what the system does against requirements (features, business rules, outputs). Non-functional testing checks how well it does it: performance, security, usability, accessibility, reliability and compatibility."
    },
    {
      "q": "Test types: what is UAT and who performs it?",
      "a": "User acceptance testing validates that the system meets business needs in realistic scenarios before go-live. It is performed by business users or customer representatives, often supported by QA with environments, data and test case templates."
    },
    {
      "q": "Automation: what would you automate first?",
      "a": "A smoke suite for the critical paths, then high-value regression checks that run every release, data-driven business rules and API tests — all stable functionality. I would push most checks to unit and API levels following the test pyramid, and keep exploratory, usability and rapidly changing features manual."
    },
    {
      "q": "Automation: explain the test automation pyramid.",
      "a": "Many fast unit tests at the base, fewer service or API tests in the middle and a small number of slow end-to-end UI tests at the top. Each check belongs at the lowest level that can catch the defect. An inverted \"ice-cream cone\" of mostly UI tests is slow, brittle and expensive."
    },
    {
      "q": "Automation: implicit vs explicit waits in Selenium?",
      "a": "An implicit wait sets a global timeout for every element lookup. An explicit wait (WebDriverWait with ExpectedConditions) waits for a specific condition on a specific element. Prefer explicit waits, keep implicit at zero, never mix them and never use Thread.sleep for synchronisation."
    },
    {
      "q": "Automation: what is the Page Object Model?",
      "a": "A design pattern where each page or component has a class that holds its locators and exposes user actions as methods (loginAs, addToCart). Tests use those methods, so they read like scenarios and a UI change is fixed in one place. Assertions normally stay in the tests."
    },
    {
      "q": "Automation: how do you handle flaky tests?",
      "a": "Measure flakiness from run history, quarantine the test from the gating suite with a ticket and owner, find the root cause — timing and fixed sleeps, shared data, order dependence, unstable environments, or a real race condition in the product — fix it and restore the test. Retries are a temporary aid and their use should stay visible."
    },
    {
      "q": "Automation: Selenium, Playwright or Cypress?",
      "a": "Selenium is the W3C WebDriver standard with many languages and Grid for scale. Playwright offers Chromium, Firefox and WebKit, auto-waiting, multiple tabs and contexts, and a trace viewer, in several languages. Cypress runs in the browser with an excellent interactive runner and component testing, in JavaScript and TypeScript. I choose based on browsers to cover, team languages, application needs and a proof of concept."
    },
    {
      "q": "API: what do you check when testing a REST API?",
      "a": "Status codes for success and errors (400/422, 401, 403, 404, 409), response body values, types and schema, headers such as Content-Type and Location, authentication and authorisation including other users’ resources, business side effects, idempotency, pagination, response times, and that no sensitive data leaks."
    },
    {
      "q": "API: what is the difference between 401 and 403?",
      "a": "401 Unauthorized means the request is not authenticated — no or invalid credentials. 403 Forbidden means the caller is authenticated but not allowed to perform the action or access the resource."
    },
    {
      "q": "Performance: what is the difference between load and stress testing?",
      "a": "Load testing applies the expected peak workload to check response times, throughput and error rates against targets. Stress testing increases load beyond the peak to find the breaking point, the first resource to fail and whether the system fails gracefully and recovers."
    },
    {
      "q": "Performance: why use p95 instead of average response time?",
      "a": "Response times are skewed; an average hides the slow tail. The 95th percentile shows the time within which 95% of requests completed, so it reflects what a significant share of real users experience. Targets are therefore set on percentiles."
    },
    {
      "q": "Agile: what is the role of a tester in a Scrum team?",
      "a": "To help the whole team build quality in: take part in refinement with questions and examples, agree acceptance criteria in three amigos sessions, test stories within the sprint, pair with developers, explore risky areas, automate regression with the team and raise quality impediments in retrospectives."
    },
    {
      "q": "Agile: what are the agile testing quadrants?",
      "a": "Q1 technology-facing tests that support the team (unit, component); Q2 business-facing tests that support the team (functional, story tests, examples); Q3 business-facing tests that critique the product (exploratory, usability, UAT); Q4 technology-facing tests that critique the product (performance, security). They help plan a balanced testing approach."
    },
    {
      "q": "Process: what metrics do you use to show testing effectiveness?",
      "a": "Escaped defects by severity and area, defect removal efficiency, defect trends and reopen rate, requirement and risk coverage, and automation health (duration, flakiness). I avoid vanity metrics such as test cases executed or bugs per tester."
    },
    {
      "q": "Process: how do you decide when to stop testing?",
      "a": "When the agreed exit criteria are met — planned high-priority tests executed, no open critical defects, coverage of high-risk areas, acceptable residual risk — or when time runs out, in which case I report clearly what was not tested and the remaining risks so stakeholders can make an informed release decision."
    }
  ];
}
