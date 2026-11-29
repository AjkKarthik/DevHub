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
  selector: 'app-qa-test-management',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './test-management.html',
  styleUrl: './test-management.scss'
})
export class QaTestManagement {
  readingTime = 16;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-test-management';
  nextRoute = '/qa';
  nextLabel = "QA Engineering Home";

  prerequisites: Prerequisite[] = [
    {
      "label": "Test Planning & Strategy",
      "route": "/qa/test-planning"
    },
    {
      "label": "Defect / Bug Lifecycle",
      "route": "/qa/defect-lifecycle"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Test case repository",
      "type": "keyword",
      "desc": "Organised, versioned library of test cases linked to requirements"
    },
    {
      "name": "Test run / cycle",
      "type": "keyword",
      "desc": "A set of tests executed against one build or release"
    },
    {
      "name": "Execution status",
      "type": "keyword",
      "desc": "Passed, failed, blocked, not run, skipped"
    },
    {
      "name": "Defect removal efficiency (DRE)",
      "type": "keyword",
      "desc": "Defects found before release / all defects (before + after) x 100"
    },
    {
      "name": "Escaped defects",
      "type": "keyword",
      "desc": "Defects found in production after release"
    },
    {
      "name": "Defect density",
      "type": "keyword",
      "desc": "Defects per size unit, e.g. per KLOC or per story point (use with care)"
    },
    {
      "name": "Test summary report",
      "type": "keyword",
      "desc": "End-of-cycle report: scope, results, risks, recommendation"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Test management tools",
      "points": [
        "Tools such as TestRail, Xray and Zephyr (both Jira apps), qTest and Azure Test Plans store test cases, organise them into suites, plan runs or cycles per build, record results and link cases to requirements and defects.",
        "Automated results are imported through APIs or JUnit XML so manual and automated execution appear in one view.",
        "Keep the repository healthy: remove obsolete cases, tag by priority and type (smoke, regression), and keep requirement links up to date for traceability."
      ]
    },
    {
      "heading": "Tracking execution",
      "points": [
        "During a cycle, track planned vs executed tests by day, results by status, and blocked tests with the reason (environment, defect, data).",
        "Report by risk area: a dashboard that shows \"payments: 3 failed, 2 blocked\" is more useful than \"92% executed\".",
        "Link every failed test to a defect, and every blocked test to its blocker, so the next action is obvious."
      ]
    },
    {
      "heading": "Metrics that help",
      "points": [
        "Defect removal efficiency: DRE = defects found before release / (defects before + after release) x 100. Higher means fewer escapes; track it per release over time.",
        "Escaped defects by severity and by area show where testing or development practices need to change.",
        "Defect trends: open vs closed over time, defect age, and reopen rate indicate whether the team is converging toward release.",
        "Requirements coverage: share of requirements with at least one passing test, and which high-risk requirements are untested.",
        "Automation health: suite duration, flakiness rate and time to fix broken tests."
      ]
    },
    {
      "heading": "Metrics to avoid or handle with care",
      "points": [
        "Number of test cases written or executed, number of bugs per tester, and raw pass percentage are easy to game and rarely support decisions.",
        "Defect density per KLOC varies with language and coding style; compare only within the same codebase over time.",
        "Goodhart’s law applies: when a measure becomes a target, it stops being a good measure.",
        "A test summary report should state scope, what was and was not tested, results by risk area, open defects with impact, remaining risks and a clear recommendation (go / go with known issues / no-go)."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "DRE and escapes",
      "code": "interface Release { name: string; foundBefore: number; foundAfter: number }\n\nconst releases: Release[] = [\n  { name: '2026.08', foundBefore: 84, foundAfter: 16 },\n  { name: '2026.09', foundBefore: 91, foundAfter: 9 },\n  { name: '2026.10', foundBefore: 70, foundAfter: 5 },\n];\n\nfor (const r of releases) {\n  const dre = (r.foundBefore / (r.foundBefore + r.foundAfter)) * 100;\n  console.log(r.name, `DRE ${dre.toFixed(1)}%`, `escaped ${r.foundAfter}`);\n}\n// 2026.08 DRE 84.0% escaped 16\n// 2026.09 DRE 91.0% escaped 9\n// 2026.10 DRE 93.3% escaped 5",
      "language": "typescript"
    },
    {
      "label": "Test summary report",
      "code": "release: 2026.11 (build 2411)\nscope:\n  tested: checkout, promotions, account, order history, payments (card, PayPal)\n  not_tested: gift cards (feature flag off), Safari 15 (out of matrix)\nexecution:\n  planned: 412\n  passed: 386\n  failed: 9\n  blocked: 6        # staging payment sandbox outage on 21 Nov\n  not_run: 11       # low-priority regression, deferred\nopen_defects:\n  - DEF-1203 (high): promo code not removed when cart emptied - workaround exists\n  - DEF-1207 (medium): order history paging shows 21 items on page 1\nrisks:\n  - PayPal refund flow only tested in sandbox\nrecommendation: GO with known issues DEF-1203 and DEF-1207, hotfix planned for 2026.11.1",
      "language": "yaml"
    },
    {
      "label": "Results by area",
      "code": "type Status = 'passed' | 'failed' | 'blocked' | 'not run';\nconst results: { area: string; status: Status }[] = [\n  { area: 'payments', status: 'passed' }, { area: 'payments', status: 'failed' },\n  { area: 'payments', status: 'blocked' }, { area: 'search', status: 'passed' },\n  { area: 'search', status: 'passed' }, { area: 'account', status: 'not run' },\n];\n\nconst byArea = new Map<string, Record<Status, number>>();\nfor (const r of results) {\n  const row = byArea.get(r.area) ?? { passed: 0, failed: 0, blocked: 0, 'not run': 0 };\n  row[r.status]++;\n  byArea.set(r.area, row);\n}\nfor (const [area, row] of byArea) console.log(area.padEnd(9), JSON.stringify(row));",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Reporting only a pass percentage",
      "wrong": "\"Regression: 97% passed.\"",
      "right": "\"Regression: 97% passed; the 3% failing are 4 payment refund cases\n(DEF-1203, high) - refunds are a release risk.\"",
      "explanation": "Stakeholders need to know which areas fail and what the impact is, not just a percentage."
    },
    {
      "title": "Counting bugs per tester",
      "wrong": "Monthly league table of defects logged per tester.",
      "right": "Track escaped defects, DRE and defect trends per product area.",
      "explanation": "Individual bug counts encourage trivial and duplicate reports and discourage preventing defects early."
    },
    {
      "title": "A report without a recommendation",
      "wrong": "Report: 15 pages of execution tables, no conclusion.",
      "right": "One page: scope, results by risk area, open defects with impact,\nrisks, and \"GO with known issues\" / \"NO-GO\" recommendation.",
      "explanation": "The purpose of a test summary is to support the release decision. Make the recommendation explicit."
    },
    {
      "title": "Stale repository",
      "wrong": "3,000 test cases, half for features that no longer exist.",
      "right": "Review each release: retire obsolete cases, merge duplicates,\ntag priorities, keep requirement links current.",
      "explanation": "An unmaintained repository wastes execution time and hides real coverage gaps."
    }
  ];

  challenge: Challenge = {
    "title": "Release readiness summary",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write readiness(results, defects). results is { area, status } with status \"passed\" | \"failed\" | \"blocked\" | \"not run\". defects is { id, severity, open }. Return { executedPct, passedPct, blockedAreas, recommendation } where executedPct = (passed + failed) / total, passedPct = passed / executed (both whole-number percentages), blockedAreas lists areas with any blocked test (unique, sorted), and recommendation is \"NO-GO\" if any open critical defect exists or executedPct < 90, \"GO WITH RISKS\" if any open high defect or blocked area exists, else \"GO\".",
    "hints": [
      "Blocked and not-run tests are not executed.",
      "Use a Set for unique areas.",
      "Evaluate NO-GO conditions before GO WITH RISKS."
    ],
    "starterCode": "interface R { area: string; status: 'passed' | 'failed' | 'blocked' | 'not run' }\ninterface D { id: string; severity: 'critical' | 'high' | 'medium' | 'low'; open: boolean }\n\nfunction readiness(results: R[], defects: D[]) {\n  return { executedPct: 0, passedPct: 0, blockedAreas: [] as string[], recommendation: 'GO' }; // TODO\n}",
    "solution": "interface R { area: string; status: 'passed' | 'failed' | 'blocked' | 'not run' }\ninterface D { id: string; severity: 'critical' | 'high' | 'medium' | 'low'; open: boolean }\n\nfunction readiness(results: R[], defects: D[]) {\n  const passed = results.filter(r => r.status === 'passed').length;\n  const failed = results.filter(r => r.status === 'failed').length;\n  const executed = passed + failed;\n  const executedPct = Math.round((executed / results.length) * 100);\n  const passedPct = executed ? Math.round((passed / executed) * 100) : 0;\n  const blockedAreas = [...new Set(results.filter(r => r.status === 'blocked').map(r => r.area))].sort();\n  const open = defects.filter(d => d.open);\n  let recommendation = 'GO';\n  if (open.some(d => d.severity === 'critical') || executedPct < 90) recommendation = 'NO-GO';\n  else if (open.some(d => d.severity === 'high') || blockedAreas.length) recommendation = 'GO WITH RISKS';\n  return { executedPct, passedPct, blockedAreas, recommendation };\n}\n\nconst results: R[] = [\n  ...Array(45).fill({ area: 'checkout', status: 'passed' }),\n  ...Array(2).fill({ area: 'checkout', status: 'failed' }),\n  ...Array(2).fill({ area: 'payments', status: 'blocked' }),\n  { area: 'account', status: 'not run' },\n];\nconsole.log(JSON.stringify(readiness(results, [{ id: 'DEF-1', severity: 'high', open: true }])));\n// {\"executedPct\":94,\"passedPct\":96,\"blockedAreas\":[\"payments\"],\"recommendation\":\"GO WITH RISKS\"}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "90 defects were found before release and 10 after. What is the DRE?",
      "options": [
        "10%",
        "81%",
        "90%",
        "100%"
      ],
      "answer": 2,
      "explanation": "DRE = 90 / (90 + 10) x 100 = 90%."
    },
    {
      "q": "Which metric best indicates the effectiveness of testing before release?",
      "options": [
        "Test cases written",
        "Bugs logged per tester",
        "Escaped defects / DRE",
        "Hours spent testing"
      ],
      "answer": 2,
      "explanation": "Escaped defects and DRE show how many defects testing failed to catch."
    },
    {
      "q": "What should a test summary report always include?",
      "options": [
        "Every test step",
        "Scope, results by risk area, open defects, risks and a recommendation",
        "Only the pass rate",
        "Tester names and hours"
      ],
      "answer": 1,
      "explanation": "Its purpose is to support the release decision."
    },
    {
      "q": "Why is \"bugs per tester\" a harmful metric?",
      "options": [
        "It is hard to calculate",
        "It encourages trivial and duplicate reports and competition instead of prevention",
        "It is always zero",
        "Tools cannot show it"
      ],
      "answer": 1,
      "explanation": "Measures that become targets get gamed (Goodhart’s law)."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "Which test metrics do you report and why?",
      "a": "Metrics tied to decisions: execution progress and results by risk area (can we release?), open defects by severity and trend (are we converging?), blocked tests with reasons (what needs fixing?), requirements coverage for high-risk items, and after release escaped defects and DRE (is our testing effective?). Plus automation health. I avoid vanity numbers like test case counts or bugs per tester."
    },
    {
      "q": "What is defect removal efficiency?",
      "a": "DRE measures the share of defects found before release: defects found before release divided by the total of defects found before and after release, times 100. For example 91 found in testing and 9 in production gives 91%. It is tracked per release over time, ideally by severity, to see whether the testing process is improving."
    },
    {
      "q": "How do you write a test summary report?",
      "a": "Keep it short and decision-focused: release and build, scope tested and not tested (with reasons), execution results by risk area, open defects with severity and business impact, risks and assumptions, deviations from the plan, and an explicit recommendation — go, go with known issues, or no-go — with conditions. Link to detailed results in the test management tool."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Manage tests in a maintained repository, report risk-based results and decision-useful metrics like DRE and escaped defects, and always end with a recommendation.",
    "mustKnow": [
      "Tools: TestRail, Xray, Zephyr, qTest, Azure Test Plans.",
      "Track results by risk area; link failures to defects and blocked tests to blockers.",
      "DRE = before / (before + after) x 100.",
      "Escaped defects by severity and area.",
      "Avoid vanity metrics and bug counts per tester.",
      "Test summary report ends with go / go with risks / no-go."
    ],
    "interviewFocus": [
      "Which metrics would you report to management?",
      "Calculate DRE.",
      "What goes into a test summary report?"
    ]
  };
}
