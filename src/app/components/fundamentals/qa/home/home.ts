import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Topic { title: string; route: string; badge: string; description: string; keyPoints: string[]; available: boolean; }

const BADGE_CSS: Record<string, string> = {"Foundations":"foundations","Test Types":"types","Automation":"automation","Non-Functional & Process":"process","Reference":"reference"};
const GROUP_ORDER = ["All","Foundations","Test Types","Automation","Non-Functional & Process","Reference"];

const ALL_TOPICS: Topic[] = [
  {
    "title": "QA Fundamentals & SDLC/STLC",
    "route": "/qa/qa-fundamentals",
    "badge": "Foundations",
    "description": "QA vs QC vs testing, the seven testing principles, SDLC models and the software testing lifecycle.",
    "keyPoints": [
      "QA is process, QC is product",
      "Seven testing principles",
      "STLC phases",
      "Verification vs validation",
      "Cost of late defects"
    ],
    "available": true
  },
  {
    "title": "Test Case Design Techniques",
    "route": "/qa/test-case-design",
    "badge": "Foundations",
    "description": "Equivalence partitioning, boundary value analysis, decision tables, state transitions and pairwise testing.",
    "keyPoints": [
      "Equivalence partitions",
      "Two- and three-value BVA",
      "Decision tables for rules",
      "State transition testing",
      "Pairwise combinations"
    ],
    "available": true
  },
  {
    "title": "Test Planning & Strategy",
    "route": "/qa/test-planning",
    "badge": "Foundations",
    "description": "Test plans, scope, entry and exit criteria, estimation and risk-based testing.",
    "keyPoints": [
      "Test strategy vs test plan",
      "Scope in and out",
      "Entry and exit criteria",
      "Risk = likelihood × impact",
      "Estimation techniques"
    ],
    "available": true
  },
  {
    "title": "Requirements & Traceability",
    "route": "/qa/requirements-traceability",
    "badge": "Foundations",
    "description": "Reviewing requirements for testability, acceptance criteria and the requirements traceability matrix.",
    "keyPoints": [
      "Testable requirements",
      "Static review finds defects early",
      "Acceptance criteria",
      "Forward and backward traceability",
      "Coverage gaps from the RTM"
    ],
    "available": true
  },
  {
    "title": "Defect / Bug Lifecycle",
    "route": "/qa/defect-lifecycle",
    "badge": "Foundations",
    "description": "Writing reproducible bug reports, severity vs priority, triage, states and defect metrics.",
    "keyPoints": [
      "Good bug report anatomy",
      "Severity vs priority",
      "Defect states",
      "Triage meetings",
      "Root cause and leakage"
    ],
    "available": true
  },
  {
    "title": "Functional Testing",
    "route": "/qa/functional-testing",
    "badge": "Test Types",
    "description": "Black-box functional testing, positive and negative cases, test data and expected results.",
    "keyPoints": [
      "Test against requirements",
      "Positive and negative cases",
      "Test data design",
      "Expected results are mandatory",
      "Functional vs non-functional"
    ],
    "available": true
  },
  {
    "title": "Regression Testing",
    "route": "/qa/regression-testing",
    "badge": "Test Types",
    "description": "Regression suites, impact analysis, test selection and prioritisation, and keeping suites healthy.",
    "keyPoints": [
      "Retest vs regression",
      "Impact analysis",
      "Selection and prioritisation",
      "Suite maintenance",
      "Automate stable regression"
    ],
    "available": true
  },
  {
    "title": "Smoke & Sanity Testing",
    "route": "/qa/smoke-sanity",
    "badge": "Test Types",
    "description": "Build verification testing, when to run smoke vs sanity, and how they gate deployments.",
    "keyPoints": [
      "Smoke = broad and shallow",
      "Sanity = narrow and focused",
      "Build verification tests",
      "Gating a deployment",
      "Post-deploy checks"
    ],
    "available": true
  },
  {
    "title": "Exploratory Testing",
    "route": "/qa/exploratory-testing",
    "badge": "Test Types",
    "description": "Charters, session-based test management, heuristics and tours, and reporting exploratory findings.",
    "keyPoints": [
      "Simultaneous learning, design, execution",
      "Charters",
      "Time-boxed sessions",
      "Heuristics and tours",
      "Session notes and debriefs"
    ],
    "available": false
  },
  {
    "title": "Usability Testing",
    "route": "/qa/usability-testing",
    "badge": "Test Types",
    "description": "Usability attributes, moderated and unmoderated studies, think-aloud and heuristic evaluation.",
    "keyPoints": [
      "Effectiveness, efficiency, satisfaction",
      "Think-aloud protocol",
      "Moderated vs unmoderated",
      "Nielsen heuristics",
      "SUS questionnaire"
    ],
    "available": false
  },
  {
    "title": "Accessibility Testing for QA",
    "route": "/qa/accessibility-testing",
    "badge": "Test Types",
    "description": "WCAG 2.2 from a tester’s checklist, keyboard and screen reader checks, and automated audits.",
    "keyPoints": [
      "WCAG levels A/AA/AAA",
      "Keyboard-only pass",
      "Screen reader spot-checks",
      "axe and Lighthouse",
      "Automation finds only part"
    ],
    "available": false
  },
  {
    "title": "Cross-Browser & Cross-Device Testing",
    "route": "/qa/cross-browser",
    "badge": "Test Types",
    "description": "Building a browser/device matrix from analytics, responsive checks and cloud device grids.",
    "keyPoints": [
      "Matrix from real usage data",
      "Engines vs browsers",
      "Responsive breakpoints",
      "Cloud grids",
      "Visual differences"
    ],
    "available": false
  },
  {
    "title": "Mobile App Testing",
    "route": "/qa/mobile-testing",
    "badge": "Test Types",
    "description": "Android and iOS specifics, emulators vs real devices, interruptions, networks and Appium basics.",
    "keyPoints": [
      "Emulators vs real devices",
      "Interruptions and lifecycle",
      "Network conditions",
      "Permissions and OS versions",
      "Appium overview"
    ],
    "available": false
  },
  {
    "title": "Test Automation Fundamentals",
    "route": "/qa/automation-fundamentals",
    "badge": "Automation",
    "description": "What to automate, ROI, the test pyramid from a QA lens and flaky test management.",
    "keyPoints": [
      "Good automation candidates",
      "Automation ROI",
      "Pyramid layers",
      "Flaky tests",
      "Manual testing still matters"
    ],
    "available": false
  },
  {
    "title": "Selenium WebDriver",
    "route": "/qa/selenium",
    "badge": "Automation",
    "description": "WebDriver architecture, locators, explicit waits, Page Object Model and Selenium Grid.",
    "keyPoints": [
      "W3C WebDriver protocol",
      "Locator strategies",
      "Explicit waits over sleeps",
      "Page Object Model",
      "Grid for parallel runs"
    ],
    "available": false
  },
  {
    "title": "Playwright & Cypress for QA",
    "route": "/qa/playwright-cypress-qa",
    "badge": "Automation",
    "description": "Turning manual test cases into automated suites, tagging, reporting and choosing a tool.",
    "keyPoints": [
      "Map test case IDs to specs",
      "Tags for smoke/regression",
      "Reports and traces",
      "Retries vs fixing flakiness",
      "Tool selection criteria"
    ],
    "available": false
  },
  {
    "title": "API Testing for QA",
    "route": "/qa/api-testing-qa",
    "badge": "Automation",
    "description": "Postman collections, environments and test scripts, Newman in CI, and REST Assured.",
    "keyPoints": [
      "What to check in an API",
      "Postman environments and variables",
      "pm.test assertions",
      "Newman in CI",
      "REST Assured for Java teams"
    ],
    "available": false
  },
  {
    "title": "Automation Framework Design",
    "route": "/qa/framework-design",
    "badge": "Automation",
    "description": "Page Object Model, data-driven, keyword-driven, BDD and hybrid frameworks; layering and config.",
    "keyPoints": [
      "Layered architecture",
      "Data-driven tests",
      "Keyword-driven",
      "BDD with Gherkin",
      "Config and environments"
    ],
    "available": false
  },
  {
    "title": "Performance & Load Testing for QA",
    "route": "/qa/performance-testing-qa",
    "badge": "Non-Functional & Process",
    "description": "Load, stress, spike and soak tests; JMeter and k6; reading percentiles and flagging bottlenecks.",
    "keyPoints": [
      "Test types by goal",
      "Workload model",
      "Percentiles not averages",
      "Thresholds",
      "Reporting bottlenecks"
    ],
    "available": false
  },
  {
    "title": "Security Testing Basics for QA",
    "route": "/qa/security-testing-qa",
    "badge": "Non-Functional & Process",
    "description": "OWASP awareness for testers, access-control and input checks, and DAST scanning with ZAP.",
    "keyPoints": [
      "OWASP Top 10 for testers",
      "Broken access control checks",
      "Input handling",
      "ZAP baseline scans",
      "Responsible reporting"
    ],
    "available": false
  },
  {
    "title": "Agile & Scrum Testing",
    "route": "/qa/agile-testing",
    "badge": "Non-Functional & Process",
    "description": "Testing inside sprints, the agile testing quadrants, Definition of Done, three amigos and BDD.",
    "keyPoints": [
      "Whole-team quality",
      "Agile testing quadrants",
      "Definition of Done",
      "Three amigos",
      "Gherkin acceptance criteria"
    ],
    "available": false
  },
  {
    "title": "Test Management & Metrics",
    "route": "/qa/test-management",
    "badge": "Non-Functional & Process",
    "description": "Test management tools, execution tracking, coverage and defect metrics, and reporting to stakeholders.",
    "keyPoints": [
      "Test runs and cycles",
      "Useful metrics",
      "Defect removal efficiency",
      "Avoid vanity metrics",
      "Test summary reports"
    ],
    "available": false
  },
  {
    "title": "QA Cheat Sheet",
    "route": "/qa/cheatsheet",
    "badge": "Reference",
    "description": "ISTQB-style glossary, test design technique quick reference and bug report template.",
    "keyPoints": [
      "Test design techniques",
      "Glossary",
      "Bug report template",
      "Testing types at a glance"
    ],
    "available": false
  },
  {
    "title": "QA Interview Prep",
    "route": "/qa/interview-prep",
    "badge": "Reference",
    "description": "30+ questions across manual testing, automation, defect management and agile QA.",
    "keyPoints": [
      "Manual testing",
      "Automation",
      "Defect management",
      "Agile QA"
    ],
    "available": false
  }
];

@Component({ selector: 'app-qa-home', standalone: true, imports: [RouterLink], templateUrl: './home.html', styleUrl: './home.scss' })
export class QaHome {
  activeFilter = signal('All');
  expandedCard = signal<string | null>(null);
  topics = computed(() => { const f = this.activeFilter(); return f === 'All' ? ALL_TOPICS : ALL_TOPICS.filter(t => t.badge === f); });
  filters = GROUP_ORDER;
  counts = computed(() => { const map: Record<string, number> = { All: ALL_TOPICS.length }; for (const t of ALL_TOPICS) map[t.badge] = (map[t.badge] ?? 0) + 1; return map; });
  totalCount = ALL_TOPICS.length;
  setFilter(f: string) { this.activeFilter.set(f); }
  badgeCss(badge: string) { return 'badge badge-' + (BADGE_CSS[badge] ?? 'foundations'); }
  toggleCard(key: string, event: Event) { event.preventDefault(); this.expandedCard.update(c => c === key ? null : key); }
}
