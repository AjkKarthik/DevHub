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
  selector: 'app-qa-automation-fundamentals',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './automation-fundamentals.html',
  styleUrl: './automation-fundamentals.scss'
})
export class QaAutomationFundamentals {
  readingTime = 16;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  since = "QA";
  route = 'qa-automation-fundamentals';
  nextRoute = '/qa/selenium';
  nextLabel = "Selenium WebDriver";

  prerequisites: Prerequisite[] = [
    {
      "label": "Regression Testing",
      "route": "/qa/regression-testing"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Automation candidate",
      "type": "keyword",
      "desc": "Repetitive, stable, data-heavy or high-risk check run many times"
    },
    {
      "name": "Break-even point",
      "type": "keyword",
      "desc": "Number of runs after which automation cost < manual cost"
    },
    {
      "name": "Test pyramid",
      "type": "keyword",
      "desc": "Many unit, fewer service/API, few UI end-to-end tests"
    },
    {
      "name": "Flaky test",
      "type": "keyword",
      "desc": "Passes and fails on the same code without changes"
    },
    {
      "name": "Quarantine",
      "type": "keyword",
      "desc": "Move flaky tests out of the gating suite while they are fixed"
    },
    {
      "name": "Test oracle",
      "type": "keyword",
      "desc": "How a test decides pass or fail"
    },
    {
      "name": "Maintenance cost",
      "type": "keyword",
      "desc": "Ongoing effort to update tests as the product changes"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "What to automate",
      "points": [
        "Good candidates: regression checks run every release, smoke tests, data-driven checks with many input combinations, calculations, API contracts, and setup steps that are tedious by hand.",
        "Poor candidates: one-off tests, features still changing every sprint, checks that need human judgement (look and feel, usability, exploratory testing) and tests needing hardware or third parties you cannot control.",
        "Ask: how often will this run, how stable is the behaviour, how costly is a missed defect, and how hard is it to set up the data and environment automatically?"
      ]
    },
    {
      "heading": "Return on investment",
      "points": [
        "A simple model: automation pays back when (manual cost per run x number of runs) exceeds (build cost + maintenance cost per run x number of runs).",
        "Break-even runs = build cost / (manual cost per run - maintenance cost per run). If maintenance per run is as high as the manual effort, automation never pays back.",
        "Value is not only time saved: automated checks give faster feedback in CI, run on every commit and free testers for exploratory work. Include these in the case, but measure them honestly."
      ]
    },
    {
      "heading": "The pyramid from a QA lens",
      "points": [
        "Mike Cohn’s test pyramid: many fast unit tests, fewer service or API tests, and a small number of UI end-to-end tests.",
        "Push each check to the lowest level that can catch the defect: validation rules in unit tests, business flows through the API, and only critical user journeys through the UI.",
        "An \"ice-cream cone\" (mostly UI tests, few unit tests) is slow, brittle and expensive to maintain.",
        "QA engineers influence the shape by reviewing what developers cover at lower levels and avoiding duplicate UI tests."
      ]
    },
    {
      "heading": "Flaky tests and trust",
      "points": [
        "Common causes of flakiness: fixed sleeps instead of waiting for a condition, shared or leftover test data, order-dependent tests, unstable test environments, real time and time zones, and genuine race conditions in the application.",
        "Track pass rate per test over many runs. Quarantine a flaky test out of the gating suite, create a ticket, fix the root cause and bring it back — do not leave it quarantined forever.",
        "Automatic retries can be useful for infrastructure noise, but report retried passes and keep the count visible so real problems are not hidden."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Break-even calculator",
      "code": "// All costs in hours\nfunction breakEvenRuns(buildCost: number, manualPerRun: number, maintenancePerRun: number): number {\n  const savingPerRun = manualPerRun - maintenancePerRun;\n  if (savingPerRun <= 0) return Infinity; // never pays back\n  return Math.ceil(buildCost / savingPerRun);\n}\n\nconsole.log(breakEvenRuns(16, 2, 0.25));  // 10 runs\nconsole.log(breakEvenRuns(40, 1, 0.5));   // 80 runs\nconsole.log(breakEvenRuns(8, 0.5, 0.5));  // Infinity",
      "language": "typescript"
    },
    {
      "label": "Flakiness rate",
      "code": "type Result = 'pass' | 'fail';\nconst history: Record<string, Result[]> = {\n  'login works':        ['pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass', 'pass'],\n  'search suggestions': ['pass', 'fail', 'pass', 'pass', 'fail', 'pass', 'pass', 'pass', 'fail', 'pass'],\n  'pay with card':      ['fail', 'fail', 'fail', 'fail', 'fail', 'fail', 'fail', 'fail', 'fail', 'fail'],\n};\n\nfor (const [name, runs] of Object.entries(history)) {\n  const fails = runs.filter(r => r === 'fail').length;\n  const status = fails === 0 ? 'stable' : fails === runs.length ? 'consistently failing' : 'FLAKY';\n  console.log(name.padEnd(20), `${fails}/${runs.length} failed`, status);\n}\n// login works          0/10 failed stable\n// search suggestions   3/10 failed FLAKY\n// pay with card        10/10 failed consistently failing",
      "language": "typescript"
    },
    {
      "label": "Wait for a condition",
      "code": "// Flaky: fixed sleep, too long when fast and too short when slow\nawait page.click('#save');\nawait page.waitForTimeout(3000);\nexpect(await page.textContent('.toast')).toBe('Saved');\n\n// Stable: wait for the condition the test actually needs\nawait page.getByRole('button', { name: 'Save' }).click();\nawait expect(page.getByRole('status')).toHaveText('Saved');",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Automating everything",
      "wrong": "Goal: \"100% of manual test cases automated by Q3\".",
      "right": "Goal: automate the stable, frequently run regression and smoke checks;\nkeep exploratory, usability and one-off tests manual.",
      "explanation": "Automating low-value or unstable tests costs more in maintenance than it saves and slows the suite down."
    },
    {
      "title": "Putting every check in the UI",
      "wrong": "Validation of 40 postcode formats through the browser form.",
      "right": "40 postcode cases as unit or API tests; one UI test that the\nerror message appears.",
      "explanation": "UI tests are slow and brittle. Push checks to the lowest level that can find the defect."
    },
    {
      "title": "Living with flaky tests",
      "wrong": "\"That test fails sometimes, just rerun the pipeline.\"",
      "right": "Track flakiness, quarantine with a ticket and owner, fix the root\ncause, return the test to the gating suite.",
      "explanation": "Ignored flakiness trains the team to ignore red builds, so real failures slip through."
    },
    {
      "title": "Fixed sleeps",
      "wrong": "await sleep(5000); // wait for page",
      "right": "await expect(page.getByRole('heading', { name: 'Orders' })).toBeVisible();",
      "explanation": "Fixed waits are slow when the app is fast and flaky when it is slow. Wait for the specific condition instead."
    }
  ];

  challenge: Challenge = {
    "title": "Rank automation candidates",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write rankCandidates(cases). Each case is { id, manualHours, runsPerYear, buildHours, maintenanceHoursPerRun, stable }. Unstable cases are excluded. For the rest compute the first-year saving = manualHours x runsPerYear - (buildHours + maintenanceHoursPerRun x runsPerYear). Return ids with a positive saving, sorted by saving descending, as strings like \"TC-7: 52h\".",
    "hints": [
      "Filter out stable === false first.",
      "Compute saving per case, keep saving > 0.",
      "Sort descending and format with the rounded saving."
    ],
    "starterCode": "interface Case { id: string; manualHours: number; runsPerYear: number; buildHours: number; maintenanceHoursPerRun: number; stable: boolean }\n\nfunction rankCandidates(cases: Case[]): string[] {\n  return []; // TODO\n}",
    "solution": "interface Case { id: string; manualHours: number; runsPerYear: number; buildHours: number; maintenanceHoursPerRun: number; stable: boolean }\n\nfunction rankCandidates(cases: Case[]): string[] {\n  return cases\n    .filter(c => c.stable)\n    .map(c => ({\n      id: c.id,\n      saving: c.manualHours * c.runsPerYear - (c.buildHours + c.maintenanceHoursPerRun * c.runsPerYear),\n    }))\n    .filter(c => c.saving > 0)\n    .sort((a, b) => b.saving - a.saving)\n    .map(c => `${c.id}: ${Math.round(c.saving)}h`);\n}\n\nconsole.log(rankCandidates([\n  { id: 'TC-1', manualHours: 1, runsPerYear: 26, buildHours: 6, maintenanceHoursPerRun: 0.1, stable: true },\n  { id: 'TC-2', manualHours: 0.5, runsPerYear: 4, buildHours: 8, maintenanceHoursPerRun: 0.2, stable: true },\n  { id: 'TC-3', manualHours: 2, runsPerYear: 52, buildHours: 20, maintenanceHoursPerRun: 0.3, stable: true },\n  { id: 'TC-4', manualHours: 3, runsPerYear: 52, buildHours: 10, maintenanceHoursPerRun: 0.2, stable: false },\n]).join(', '));\n// TC-3: 68h, TC-1: 17h"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which test is the best automation candidate?",
      "options": [
        "A one-time data migration check",
        "A login and checkout regression run on every release",
        "Usability feedback on a new design",
        "A feature whose UI changes every sprint"
      ],
      "answer": 1,
      "explanation": "Frequently repeated, stable, high-value checks give the best return."
    },
    {
      "q": "Build cost 20 h, manual run 2 h, maintenance 0.5 h per run. After how many runs does automation break even?",
      "options": [
        "10",
        "14",
        "20",
        "40"
      ],
      "answer": 1,
      "explanation": "20 / (2 - 0.5) = 13.3, so it breaks even on the 14th run."
    },
    {
      "q": "What does the test pyramid recommend?",
      "options": [
        "Mostly UI tests",
        "Many unit tests, fewer API tests, few UI end-to-end tests",
        "Only manual tests at the top",
        "Equal numbers at every level"
      ],
      "answer": 1,
      "explanation": "Lower-level tests are faster and more stable, so most checks should live there."
    },
    {
      "q": "A test fails 2 times in 10 runs on unchanged code. What should you do?",
      "options": [
        "Add automatic retries and move on",
        "Delete it",
        "Quarantine it with a ticket, find and fix the root cause, then restore it",
        "Increase the sleep"
      ],
      "answer": 2,
      "explanation": "Quarantine protects trust in the suite while the cause (test or product) is fixed."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How do you decide what to automate?",
      "a": "Look at frequency, stability, risk and cost. Automate checks that run often (regression, smoke, data-driven cases), cover high-risk functionality, have stable behaviour and are tedious or error-prone by hand. Leave exploratory, usability and one-off tests manual. Estimate build and maintenance cost against manual effort, and place each check at the lowest pyramid level that can catch the defect."
    },
    {
      "q": "How do you handle flaky tests?",
      "a": "Measure flakiness from run history, then quarantine flaky tests out of the gating suite with a ticket and an owner. Find the root cause: fixed waits, shared test data, order dependence, environment instability, time zones, or a real race condition in the product. Fix it and return the test. Use retries sparingly and report retried passes so they stay visible."
    },
    {
      "q": "Does automation replace manual testers?",
      "a": "No. Automation repeats known checks quickly and reliably. Testers design those checks, explore new and risky areas, judge usability and accessibility, investigate failures and ask questions no script anticipated. Good automation frees testers to spend more time on that work."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Automate frequent, stable, valuable checks at the lowest useful level, measure payback honestly and never tolerate flaky tests.",
    "mustKnow": [
      "Candidates: regression, smoke, data-driven, high-risk, tedious checks.",
      "Break-even runs = build cost / (manual per run - maintenance per run).",
      "Test pyramid: many unit, fewer API, few UI tests.",
      "Wait for conditions, not fixed sleeps.",
      "Quarantine flaky tests with an owner; fix the root cause.",
      "Manual exploratory and usability testing still matter."
    ],
    "interviewFocus": [
      "What would you automate first on a new project?",
      "Calculate automation ROI for a scenario.",
      "Causes and fixes for flaky tests."
    ]
  };
}
