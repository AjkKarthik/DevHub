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
  selector: 'app-qa-test-planning',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './test-planning.html',
  styleUrl: './test-planning.scss'
})
export class QaTestPlanning {
  readingTime = 22;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-test-planning';
  nextRoute = '/qa/requirements-traceability';
  nextLabel = "Requirements & Traceability";

  prerequisites: Prerequisite[] = [
    {
      "label": "QA Fundamentals & SDLC/STLC",
      "route": "/qa/qa-fundamentals"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Test strategy",
      "type": "keyword",
      "desc": "Organisation- or product-level approach: levels, types, tools, standards"
    },
    {
      "name": "Test plan",
      "type": "keyword",
      "desc": "Project/release level: scope, approach, schedule, resources, risks, criteria"
    },
    {
      "name": "Scope (in / out)",
      "type": "keyword",
      "desc": "Features and quality characteristics that will and will not be tested"
    },
    {
      "name": "Entry criteria",
      "type": "keyword",
      "desc": "Conditions that must hold before a test activity starts"
    },
    {
      "name": "Exit criteria",
      "type": "keyword",
      "desc": "Measurable conditions to finish a test activity (definition of done)"
    },
    {
      "name": "Product risk",
      "type": "keyword",
      "desc": "Risk to the product quality, e.g. payment double charge"
    },
    {
      "name": "Project risk",
      "type": "keyword",
      "desc": "Risk to the testing project, e.g. late environment, staff shortage"
    },
    {
      "name": "Risk score = likelihood × impact",
      "type": "keyword",
      "desc": "Prioritises test depth and order"
    },
    {
      "name": "Three-point estimate (E = (O + 4M + P) / 6)",
      "type": "keyword",
      "desc": "PERT-weighted estimate from optimistic, most likely, pessimistic"
    },
    {
      "name": "Suspension / resumption criteria",
      "type": "keyword",
      "desc": "When to pause testing (e.g. blocking defect) and when to restart"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Strategy versus plan",
      "points": [
        "A test strategy describes the general approach for a product or organisation: which test levels and types apply, automation approach, environments, tools, defect management and standards. It changes rarely.",
        "A test plan applies that strategy to a specific release or project: what is in and out of scope, schedule, people, environments, risks, deliverables and entry/exit criteria.",
        "Standard templates (IEEE 829, now ISO/IEC/IEEE 29119-3) list sections such as test items, features to test, approach, pass/fail criteria, suspension criteria, deliverables, responsibilities and risks. Use them as a checklist, not as a form to fill blindly.",
        "In Agile teams the \"plan\" is often lightweight: a one-page test approach per epic, acceptance criteria per story, and the definition of done — but the same questions still need answers."
      ]
    },
    {
      "heading": "Scope and approach",
      "points": [
        "Scope lists features, integrations and quality characteristics (functionality, performance, security, accessibility, compatibility) in scope, and explicitly what is out of scope and why.",
        "The approach states test levels, which techniques apply to which areas, manual vs automated split, test data strategy, environments and how defects are managed.",
        "Include the support matrix (browsers, devices, OS versions, locales), third-party dependencies and what will be stubbed or mocked.",
        "List assumptions and dependencies — environment availability dates, test data from another team, stable builds — because many plans fail on these rather than on testing itself."
      ]
    },
    {
      "heading": "Entry, exit and suspension criteria",
      "points": [
        "Entry criteria prevent wasted effort: for example, build deployed, smoke test passed, test data available, requirements signed off for the scope.",
        "Exit criteria define done in measurable terms: planned tests executed (e.g. 100% of high priority, 90% overall), no open critical/high defects, coverage of all high-risk requirements, performance targets met.",
        "Suspension criteria say when to stop testing (a blocker that breaks most tests, an unstable environment) and resumption criteria say what must be fixed before continuing.",
        "When exit criteria are not met, stakeholders may accept the risk explicitly — record the waiver, the open defects and the residual risk in the test summary."
      ]
    },
    {
      "heading": "Risk-based testing",
      "points": [
        "Identify product risks with stakeholders: what could go wrong, for whom, and how badly. Typical high risks: money movement, security, data loss, legal/compliance, high-traffic paths.",
        "Score each risk by likelihood (complexity, change frequency, team experience, defect history) and impact (financial, reputational, safety, number of users affected).",
        "Higher scores get earlier, deeper and more varied testing; low scores may get only smoke or exploratory coverage. Communicate the remaining (residual) risk at release.",
        "Project risks (staff, schedule, tool or environment problems) are tracked separately and handled with mitigation and contingency plans."
      ]
    },
    {
      "heading": "Estimation",
      "points": [
        "Techniques: work breakdown (estimate each task), analogy with similar past releases, metrics-based (test cases × average execution time) and three-point PERT estimates for uncertain tasks.",
        "Three-point: E = (O + 4M + P) / 6 with standard deviation ≈ (P − O) / 6. It makes uncertainty visible instead of hiding it in a single number.",
        "Remember work that is easy to forget: test data preparation, environment issues, defect retesting and regression cycles, reporting and reviews. Retest/regression is often 20–40% of execution effort.",
        "In Scrum, testing effort is part of story points; the team, not QA alone, estimates and owns it."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Risk register",
      "code": "type Level = 1 | 2 | 3 | 4 | 5;\ninterface Risk { id: string; area: string; likelihood: Level; impact: Level }\n\nconst risks: Risk[] = [\n  { id: 'R1', area: 'Card payment double charge', likelihood: 2, impact: 5 },\n  { id: 'R2', area: 'Search relevance',           likelihood: 4, impact: 2 },\n  { id: 'R3', area: 'Password reset email',       likelihood: 3, impact: 4 },\n  { id: 'R4', area: 'Profile avatar upload',      likelihood: 3, impact: 1 },\n  { id: 'R5', area: 'GDPR data export',           likelihood: 2, impact: 4 },\n];\n\n// Plain scores can under-rate rare catastrophes, so many teams add an override:\n// any impact-5 risk gets extensive testing regardless of likelihood.\nconst depth = (score: number, impact: Level) =>\n  impact === 5 || score >= 12 ? 'extensive: scripted + exploratory + automated regression'\n  : score >= 8 ? 'thorough: scripted cases on all partitions'\n  : score >= 4 ? 'standard: key scenarios'\n  : 'light: smoke / exploratory only';\n\nrisks\n  .map(r => ({ ...r, score: r.likelihood * r.impact }))\n  .sort((a, b) => b.score - a.score)\n  .forEach(r => console.log(`${r.id} ${String(r.score).padStart(2)} ${r.area.padEnd(28)} ${depth(r.score, r.impact)}`));\n// R1 is ranked below R3 by score but still gets extensive testing via the impact override",
      "language": "typescript"
    },
    {
      "label": "Three-point estimate",
      "code": "interface Task { name: string; o: number; m: number; p: number } // hours\n\nconst tasks: Task[] = [\n  { name: 'Test design',        o: 16, m: 24, p: 40 },\n  { name: 'Test data setup',    o: 4,  m: 8,  p: 20 },\n  { name: 'Execution cycle 1',  o: 24, m: 32, p: 56 },\n  { name: 'Retest + regression',o: 8,  m: 16, p: 32 },\n  { name: 'Reporting',          o: 2,  m: 4,  p: 6 },\n];\n\nlet total = 0, variance = 0;\nfor (const t of tasks) {\n  const e = (t.o + 4 * t.m + t.p) / 6;\n  const sd = (t.p - t.o) / 6;\n  total += e; variance += sd * sd;\n  console.log(`${t.name.padEnd(20)} E=${e.toFixed(1)}h  sd=${sd.toFixed(1)}`);\n}\nconst sd = Math.sqrt(variance);\nconsole.log(`Total ${total.toFixed(1)}h, ~84% confidence <= ${(total + sd).toFixed(1)}h`);",
      "language": "typescript"
    },
    {
      "label": "One-page test plan",
      "code": "release: \"Checkout v2 (2026-Q4)\"\nscope:\n  in:  [cart, promo codes, card + PayPal payment, order confirmation email]\n  out: [loyalty points (unchanged), admin refunds (next release)]\n  quality: [functional, accessibility WCAG 2.2 AA, performance p95 < 800 ms, security basics]\napproach:\n  levels: [API tests (automated), UI end-to-end (critical paths), exploratory sessions]\n  techniques: [boundary values on totals, decision table for promos, state model for order status]\n  environments: [staging with payment sandbox]\n  matrix: [Chrome, Firefox, Safari latest; iOS 18 Safari; Android 15 Chrome]\nentry_criteria:\n  - build on staging, smoke suite green\n  - payment sandbox credentials available\nexit_criteria:\n  - 100% high-priority tests executed and passed\n  - no open critical/high defects; mediums triaged\n  - p95 checkout latency < 800 ms at 200 concurrent users\nsuspension: blocker defect preventing checkout for all users\nrisks:\n  - {id: R1, risk: double charge on retry, mitigation: idempotency tests + payment logs review}\n  - {id: P1, risk: sandbox outages, mitigation: stub provider for non-payment tests}",
      "language": "yaml"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Unmeasurable exit criteria",
      "wrong": "Exit criteria: testing is sufficiently complete and quality is acceptable.",
      "right": "Exit criteria:\n- 100% of P1 test cases executed, 0 failing\n- 0 open critical/high defects; all mediums triaged\n- every high-risk requirement covered by at least one passing test",
      "explanation": "Vague criteria cannot be checked, so they never stop a release. Use numbers and named conditions everyone can verify."
    },
    {
      "title": "No explicit out-of-scope section",
      "wrong": "Scope: test the new checkout.",
      "right": "In scope: cart, promo codes, card/PayPal, confirmation email\nOut of scope: loyalty points (unchanged), refunds (next release), IE11",
      "explanation": "Stakeholders assume anything not excluded is tested. Writing exclusions down — with reasons — avoids false confidence and arguments after release."
    },
    {
      "title": "Spreading test effort evenly",
      "wrong": "Every feature gets 10 test cases and the same regression depth.",
      "right": "Score risks (likelihood × impact):\npayment & auth -> deep + automated; avatar upload -> smoke only",
      "explanation": "Equal effort over-tests trivial areas and under-tests critical ones. Risk-based testing puts depth where failure hurts most."
    },
    {
      "title": "Estimating execution only",
      "wrong": "Estimate = 200 test cases × 10 minutes = 33 hours",
      "right": "Estimate = design + data + environment checks + execution\n         + defect retests + regression cycles + reporting (+ buffer for unknowns)",
      "explanation": "Retesting fixes and regression often add a third or more to execution effort. Estimates that ignore them are consistently late."
    }
  ];

  challenge: Challenge = {
    "title": "Check exit criteria automatically",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write evaluateExit(stats) that returns { ready: boolean, reasons: string[] } for these exit criteria: at least 95% of planned tests executed, pass rate of executed tests at least 98%, zero open critical or high defects, and every high-risk requirement covered. Return one human-readable reason per failed criterion.",
    "hints": [
      "executed / planned for execution rate; passed / executed for pass rate.",
      "Collect reasons in an array; ready is reasons.length === 0.",
      "Format percentages with toFixed(1)."
    ],
    "starterCode": "interface Stats {\n  planned: number; executed: number; passed: number;\n  openDefects: { critical: number; high: number; medium: number };\n  highRiskRequirements: string[]; coveredRequirements: string[];\n}\n\nfunction evaluateExit(s: Stats): { ready: boolean; reasons: string[] } {\n  // TODO\n  return { ready: false, reasons: [] };\n}",
    "solution": "interface Stats {\n  planned: number; executed: number; passed: number;\n  openDefects: { critical: number; high: number; medium: number };\n  highRiskRequirements: string[]; coveredRequirements: string[];\n}\n\nfunction evaluateExit(s: Stats): { ready: boolean; reasons: string[] } {\n  const reasons: string[] = [];\n  const execRate = (s.executed / s.planned) * 100;\n  const passRate = s.executed ? (s.passed / s.executed) * 100 : 0;\n  if (execRate < 95) reasons.push(`only ${execRate.toFixed(1)}% of planned tests executed (need 95%)`);\n  if (passRate < 98) reasons.push(`pass rate ${passRate.toFixed(1)}% is below 98%`);\n  const blocking = s.openDefects.critical + s.openDefects.high;\n  if (blocking > 0) reasons.push(`${blocking} open critical/high defect(s)`);\n  const uncovered = s.highRiskRequirements.filter(r => !s.coveredRequirements.includes(r));\n  if (uncovered.length) reasons.push(`high-risk requirements without coverage: ${uncovered.join(', ')}`);\n  return { ready: reasons.length === 0, reasons };\n}\n\nconst result = evaluateExit({\n  planned: 400, executed: 372, passed: 368,\n  openDefects: { critical: 0, high: 1, medium: 7 },\n  highRiskRequirements: ['REQ-PAY-1', 'REQ-PAY-2', 'REQ-AUTH-3'],\n  coveredRequirements: ['REQ-PAY-1', 'REQ-AUTH-3'],\n});\nconsole.log(result.ready);\nresult.reasons.forEach(r => console.log('-', r));\n// false\n// - only 93.0% of planned tests executed (need 95%)\n// - 1 open critical/high defect(s)\n// - high-risk requirements without coverage: REQ-PAY-2"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "What is the main difference between a test strategy and a test plan?",
      "options": [
        "They are identical",
        "The strategy is the general approach for a product or organisation; the plan applies it to a specific release with scope, schedule and criteria",
        "The plan is written by developers",
        "The strategy lists test cases"
      ],
      "answer": 1,
      "explanation": "Strategy is long-lived and general; the plan is specific to a project or release."
    },
    {
      "q": "Which is a good exit criterion?",
      "options": [
        "Testers feel confident",
        "All bugs fixed",
        "No open critical or high defects and 100% of priority-1 tests passed",
        "Testing time is used up"
      ],
      "answer": 2,
      "explanation": "Exit criteria must be measurable and agreed. \"All bugs fixed\" is usually unrealistic; severity-based thresholds are common."
    },
    {
      "q": "A risk with likelihood 4 and impact 5 on a 1–5 scale scores...",
      "options": [
        "9",
        "20",
        "1.25",
        "45"
      ],
      "answer": 1,
      "explanation": "Risk score = likelihood × impact = 20 — a high priority for early and deep testing."
    },
    {
      "q": "Using three-point estimation with O=4, M=6, P=14 hours, the expected effort is...",
      "options": [
        "6 h",
        "7 h",
        "8 h",
        "24 h"
      ],
      "answer": 1,
      "explanation": "E = (4 + 4×6 + 14) / 6 = 42 / 6 = 7 hours."
    },
    {
      "q": "\"The staging environment may not be ready until two days before release\" is a...",
      "options": [
        "Product risk",
        "Project risk",
        "Defect",
        "Exit criterion"
      ],
      "answer": 1,
      "explanation": "It threatens the testing project (schedule, resources), not the quality of the product itself."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What goes into a test plan?",
      "a": "Scope (what is in and out, including quality characteristics), test approach (levels, types, techniques, automation, test data), environments and support matrix, schedule and milestones, roles and responsibilities, entry/exit/suspension criteria, deliverables (test cases, reports), product and project risks with mitigation, assumptions and dependencies, and how defects and changes are managed."
    },
    {
      "q": "How do you do risk-based testing in practice?",
      "a": "Run a short risk workshop with product, development and operations, list what could fail and its consequences, score likelihood and impact, and agree a test depth per risk band. Plan high-risk areas first and with multiple techniques, track coverage per risk, re-score when things change, and report residual risk at release — what is untested or failing and how serious that is."
    },
    {
      "q": "What do you do when exit criteria are not met near the release date?",
      "a": "Report facts early: which criteria are unmet, which defects are open and what the user impact is. Offer options — fix and retest the blockers, release with a feature flag off, release with known issues and a workaround, or delay. The release decision belongs to the business; QA makes the risk visible and records any waiver."
    },
    {
      "q": "How do you estimate testing effort for a new feature?",
      "a": "Break the work into tasks (analysis, test design, data, environment, execution, retest and regression, automation, reporting), estimate each with analogy or three-point estimation, add known overheads and a buffer for uncertainty, and validate against historical data from similar features. In Scrum, estimate together with the team as part of the story so testing is not an afterthought."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Plan testing around risk: define scope in and out, approach, measurable entry/exit criteria and realistic estimates, and keep the plan updated.",
    "mustKnow": [
      "Strategy = general approach; plan = specific release.",
      "Write out-of-scope explicitly.",
      "Entry, exit, suspension and resumption criteria must be measurable.",
      "Risk score = likelihood × impact; product vs project risk.",
      "Three-point estimate E = (O + 4M + P) / 6.",
      "Include retest and regression effort in estimates."
    ],
    "interviewFocus": [
      "Outline a test plan for a feature you know.",
      "Explain risk-based testing and residual risk.",
      "What happens when exit criteria are not met?"
    ]
  };
}
