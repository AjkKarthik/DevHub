import { Component } from '@angular/core';
import { PageMetaComponent } from '../../../shared/page-meta/page-meta';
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
  selector: 'app-qa-defect-lifecycle',
  standalone: true,
  imports: [PageMetaComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './defect-lifecycle.html',
  styleUrl: './defect-lifecycle.scss'
})
export class QaDefectLifecycle {
  readingTime = 20;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  since = "QA";
  route = 'qa-defect-lifecycle';
  nextRoute = '/qa/functional-testing';
  nextLabel = "Functional Testing";

  quickRef: QuickRefItem[] = [
    {
      "name": "Defect / bug",
      "type": "keyword",
      "desc": "A flaw that can cause the system to fail to meet a requirement or expectation"
    },
    {
      "name": "Title",
      "type": "keyword",
      "desc": "Where + what + condition, e.g. \"Checkout: total ignores promo code when cart has 1 item\""
    },
    {
      "name": "Steps to reproduce",
      "type": "keyword",
      "desc": "Numbered, minimal, with concrete test data"
    },
    {
      "name": "Expected vs actual result",
      "type": "keyword",
      "desc": "What should happen vs what happened, precisely"
    },
    {
      "name": "Environment",
      "type": "keyword",
      "desc": "Build/version, URL, browser/device, OS, account, feature flags"
    },
    {
      "name": "Severity",
      "type": "keyword",
      "desc": "Impact: blocker/critical, major/high, minor/medium, trivial/low"
    },
    {
      "name": "Priority",
      "type": "keyword",
      "desc": "Urgency to fix: P1 (now) … P4 (when convenient)"
    },
    {
      "name": "New → Assigned → Fixed → Retest → Closed",
      "type": "keyword",
      "desc": "Typical happy-path lifecycle"
    },
    {
      "name": "Reopened / Rejected / Deferred / Duplicate",
      "type": "keyword",
      "desc": "Alternative outcomes in the lifecycle"
    },
    {
      "name": "Defect leakage",
      "type": "keyword",
      "desc": "Share of defects found after a phase (e.g. in production)"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Anatomy of a good bug report",
      "points": [
        "Title: specific and searchable — component, symptom and trigger. \"Login broken\" is weak; \"Login: valid user gets 500 when the email contains a + sign\" is strong.",
        "Steps to reproduce: numbered, minimal, starting from a known state, with exact data (account, input values, file used). Note whether it reproduces every time or intermittently (and how often).",
        "Expected result vs actual result: quote messages, status codes and values. Attach evidence — screenshots, screen recordings, HAR files, console and server logs, request IDs.",
        "Environment and context: build or commit, environment URL, browser/device/OS versions, user role, feature flags, time (for log lookup) and whether it is a regression from a previous version.",
        "One defect per report. Two symptoms with different causes need two reports, or neither gets tracked properly."
      ]
    },
    {
      "heading": "Severity versus priority",
      "points": [
        "Severity describes impact on the system and users: blocker (no workaround, testing or usage blocked), critical (major function broken or data loss), major, minor, trivial (cosmetic).",
        "Priority describes how soon the business wants it fixed relative to other work. It depends on release dates, customer commitments and visibility.",
        "They are independent: high severity/low priority (a crash in a rarely used legacy export scheduled for removal) and low severity/high priority (wrong logo before a marketing launch) are both common.",
        "Agree definitions per team and keep them in the test plan so everyone classifies consistently; inconsistent severity makes metrics meaningless."
      ]
    },
    {
      "heading": "Lifecycle and triage",
      "points": [
        "A typical workflow: New → (triage) Assigned/Open → In progress → Fixed/Resolved → Ready for retest → Closed, with Reopened if retest fails.",
        "Alternative resolutions: Duplicate (link the original), Rejected / Not a bug (works as designed — check whether the requirement is wrong), Cannot reproduce, Deferred (accepted risk, fix later), Won't fix.",
        "Triage meetings (or async triage) review new defects: confirm reproduction, set severity and priority, assign an owner, and decide whether it blocks the release.",
        "After a fix, the tester performs confirmation testing (retest the exact scenario) and regression testing around the change, then closes or reopens with new evidence."
      ]
    },
    {
      "heading": "Learning from defects",
      "points": [
        "Root cause analysis asks why the defect was introduced and why it was not caught earlier — missing requirement, misunderstanding, untested boundary, environment difference, missing automation.",
        "Defect leakage (or escape rate) = defects found in a later phase ÷ total defects found for that phase and later. High leakage to production signals gaps in test coverage or environments.",
        "Defect density (defects per module or per KLOC) highlights clustering; defect age and reopen rate show process health.",
        "Use metrics to improve the process, never to rank individual developers or testers — that only encourages arguing about classification."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Bug report template",
      "code": "id: BUG-2481\ntitle: \"Checkout: order total ignores promo code SAVE10 when the cart has exactly 1 item\"\nseverity: major          # incorrect amount charged, workaround: add a second item\npriority: P1             # promo campaign starts Monday\nstatus: new\nenvironment:\n  build: web 4.18.0 (commit 9c1e2fa)\n  url: https://staging.shop.example\n  browser: Chrome 141 / Windows 11\n  account: qa_buyer_07 (standard customer)\nreproducibility: 5/5\nsteps:\n  1. Log in as qa_buyer_07\n  2. Add product SKU-1001 (price 40.00) to an empty cart\n  3. Apply promo code SAVE10 on the cart page\n  4. Click \"Proceed to checkout\"\nexpected: Order summary total is 36.00 and shows \"SAVE10 (-4.00)\"\nactual: Order summary total is 40.00; the cart page showed 36.00 before step 4\nevidence: [checkout.mp4, har/checkout-2481.har, request-id 7f3c-91aa]\nnotes: Works with 2+ items. Regression - passes on 4.17.2.",
      "language": "yaml"
    },
    {
      "label": "Lifecycle as a state machine",
      "code": "type Status = 'new' | 'assigned' | 'fixed' | 'retest' | 'closed' | 'reopened'\n  | 'rejected' | 'duplicate' | 'deferred';\n\nconst allowed: Record<Status, Status[]> = {\n  new: ['assigned', 'rejected', 'duplicate', 'deferred'],\n  assigned: ['fixed', 'deferred', 'rejected'],\n  fixed: ['retest'],\n  retest: ['closed', 'reopened'],\n  reopened: ['assigned'],\n  deferred: ['assigned'],\n  closed: ['reopened'],\n  rejected: [], duplicate: [],\n};\n\nfunction move(history: Status[], next: Status): Status[] {\n  const current = history[history.length - 1];\n  if (!allowed[current].includes(next)) throw new Error(`cannot go from ${current} to ${next}`);\n  return [...history, next];\n}\n\nlet h: Status[] = ['new'];\nfor (const s of ['assigned', 'fixed', 'retest', 'reopened', 'assigned', 'fixed', 'retest', 'closed'] as Status[]) {\n  h = move(h, s);\n}\nconsole.log(h.join(' -> '));\nconsole.log('reopen count:', h.filter(s => s === 'reopened').length);   // 1\ntry { move(['new'], 'closed'); } catch (e) { console.log((e as Error).message); }",
      "language": "typescript"
    },
    {
      "label": "Leakage and density",
      "code": "interface Defect { id: string; module: string; foundIn: 'dev' | 'qa' | 'uat' | 'production' }\n\nconst defects: Defect[] = [\n  ...Array.from({ length: 34 }, (_, i) => ({ id: 'Q' + i, module: i % 3 ? 'checkout' : 'search', foundIn: 'qa' as const })),\n  ...Array.from({ length: 4 }, (_, i) => ({ id: 'U' + i, module: 'checkout', foundIn: 'uat' as const })),\n  ...Array.from({ length: 2 }, (_, i) => ({ id: 'P' + i, module: 'checkout', foundIn: 'production' as const })),\n];\n\nconst inQa = defects.filter(d => d.foundIn === 'qa').length;\nconst after = defects.filter(d => d.foundIn === 'uat' || d.foundIn === 'production').length;\nconsole.log('leakage from QA:', ((after / (inQa + after)) * 100).toFixed(1) + '%'); // 15.0%\n\nconst byModule = defects.reduce<Record<string, number>>((m, d) => ({ ...m, [d.module]: (m[d.module] ?? 0) + 1 }), {});\nconsole.log(byModule);   // { search: 12, checkout: 28 } -> checkout clusters most defects -> deepen testing there",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Vague bug titles and actual results",
      "wrong": "Title: Checkout not working\nActual: It doesn't work",
      "right": "Title: Checkout: \"Pay\" button stays disabled after entering a valid Amex card\nActual: Button remains greyed out; console shows \"TypeError: luhn is undefined\"",
      "explanation": "Specific titles make duplicates findable and triage fast. The actual result must be an observable fact, not a judgement."
    },
    {
      "title": "Mixing up severity and priority",
      "wrong": "Severity: low, Priority: low   (wrong company name on the landing page, launch tomorrow)",
      "right": "Severity: low (cosmetic), Priority: P1 (launch tomorrow, highly visible)",
      "explanation": "Severity measures impact; priority measures urgency. Setting them independently lets the team fix the right things first."
    },
    {
      "title": "Missing environment and build details",
      "wrong": "Steps: open the app, upload a file -> error",
      "right": "Build 4.18.0 (9c1e2fa), staging, Safari 18 on iOS 18.1, user qa_admin,\nfile: invoice_25MB.pdf (attached), time 10:42 UTC, request-id 1a2b",
      "explanation": "Without build, platform and data, developers waste time guessing, and many such bugs end as \"cannot reproduce\"."
    },
    {
      "title": "Closing without regression around the fix",
      "wrong": "Retest: the exact scenario passes -> close",
      "right": "Retest: exact scenario passes\nRegression: related paths (2 items, 0 items, other promo types, guest checkout) pass -> close",
      "explanation": "A fix can break nearby behaviour. Confirmation testing plus targeted regression catches side effects before release."
    }
  ];

  challenge: Challenge = {
    "title": "Lint a bug report",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write lintBug(report) that returns a list of problems: title shorter than 15 characters or containing vague words (\"not working\", \"broken\", \"issue\"); fewer than 2 steps; missing expected or actual result; actual result that is just \"doesn't work\"; missing build or environment; severity \"low\" with priority \"P4\" while the title mentions \"payment\" or \"data loss\" (suspicious classification). Return an empty array for a good report.",
    "hints": [
      "Lowercase strings once before checks.",
      "Use an array of vague phrases and some().",
      "Return messages, not booleans, so the reporter knows what to fix."
    ],
    "starterCode": "interface BugReport {\n  title: string; steps: string[]; expected?: string; actual?: string;\n  build?: string; environment?: string; severity: 'blocker' | 'critical' | 'major' | 'minor' | 'low';\n  priority: 'P1' | 'P2' | 'P3' | 'P4';\n}\n\nfunction lintBug(r: BugReport): string[] {\n  return []; // TODO\n}",
    "solution": "interface BugReport {\n  title: string; steps: string[]; expected?: string; actual?: string;\n  build?: string; environment?: string; severity: 'blocker' | 'critical' | 'major' | 'minor' | 'low';\n  priority: 'P1' | 'P2' | 'P3' | 'P4';\n}\n\nconst VAGUE = ['not working', 'broken', 'issue'];\n\nfunction lintBug(r: BugReport): string[] {\n  const problems: string[] = [];\n  const title = r.title.toLowerCase();\n  if (r.title.length < 15) problems.push('title is too short to be specific');\n  if (VAGUE.some(v => title.includes(v))) problems.push('title uses vague wording');\n  if (r.steps.length < 2) problems.push('add numbered steps to reproduce');\n  if (!r.expected) problems.push('missing expected result');\n  if (!r.actual) problems.push('missing actual result');\n  else if (/^doesn'?t work\\.?$/i.test(r.actual.trim())) problems.push('actual result must describe what happened');\n  if (!r.build || !r.environment) problems.push('missing build or environment');\n  if (r.severity === 'low' && r.priority === 'P4' && /payment|data loss/.test(title)) {\n    problems.push('check classification: payment/data-loss bug marked low/P4');\n  }\n  return problems;\n}\n\nconsole.log(lintBug({ title: 'Payment broken', steps: ['pay'], actual: \"doesn't work\",\n  severity: 'low', priority: 'P4' }).join('\\n'));\nconsole.log(lintBug({\n  title: 'Checkout: promo SAVE10 ignored for single-item carts', steps: ['add 1 item', 'apply SAVE10', 'checkout'],\n  expected: 'total 36.00', actual: 'total 40.00', build: '4.18.0', environment: 'staging / Chrome 141',\n  severity: 'major', priority: 'P1' }).length);\n// title is too short to be specific\n// title uses vague wording\n// add numbered steps to reproduce\n// missing expected result\n// actual result must describe what happened\n// missing build or environment\n// check classification: payment/data-loss bug marked low/P4\n// 0"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "The company logo is wrong on the home page the day before a product launch. Best classification?",
      "options": [
        "High severity, low priority",
        "Low severity, high priority",
        "High severity, high priority",
        "Low severity, low priority"
      ],
      "answer": 1,
      "explanation": "Cosmetic impact (low severity) but highly visible and time-critical (high priority)."
    },
    {
      "q": "What should happen after a developer marks a defect as fixed?",
      "options": [
        "It is closed automatically",
        "The tester retests the scenario and runs related regression checks",
        "The product owner reprioritises it",
        "It is deferred"
      ],
      "answer": 1,
      "explanation": "Confirmation testing verifies the fix; regression testing checks nothing nearby broke."
    },
    {
      "q": "Which is the most useful \"actual result\"?",
      "options": [
        "It fails",
        "Wrong",
        "HTTP 500 and the message \"Unexpected error\" after clicking Save; no record created",
        "Not as expected"
      ],
      "answer": 2,
      "explanation": "A precise, observable description with status codes and messages lets developers locate the cause."
    },
    {
      "q": "30 defects found in QA and 10 more found later in UAT and production. What is the leakage from QA?",
      "options": [
        "10%",
        "25%",
        "33%",
        "75%"
      ],
      "answer": 1,
      "explanation": "Leakage = 10 / (30 + 10) = 25%."
    },
    {
      "q": "A defect report describes two unrelated symptoms. What should you do?",
      "options": [
        "Keep one report to save time",
        "Split it into two reports and link them if related",
        "Close it",
        "Mark it duplicate"
      ],
      "answer": 1,
      "explanation": "One defect per report keeps tracking, assignment and verification clear."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What makes a good bug report?",
      "a": "A specific, searchable title; minimal numbered steps from a known starting state with exact test data; precise expected and actual results; evidence such as screenshots, recordings, logs and request IDs; full environment details (build, URL, browser/device, OS, account, flags); reproducibility rate; and severity and priority. A developer who has never seen the feature should reproduce it on the first attempt."
    },
    {
      "q": "Explain severity versus priority with examples.",
      "a": "Severity is the impact of the defect on the system or users; priority is how urgently the business wants it fixed. A crash in an internal report used once a year may be high severity but low priority; a spelling error in the product name on the landing page before launch is low severity but high priority. Testers usually propose severity, while product owners set priority in triage."
    },
    {
      "q": "What do you do with a defect you cannot reproduce anymore?",
      "a": "Gather the original evidence (build, environment, time, data, logs, request IDs), try on the reported build and the latest build, vary data and timing for intermittent issues, and check server logs and monitoring for the time of the failure. If it still cannot be reproduced, document what was tried and either keep it open with a monitoring note or close it as cannot-reproduce with a clear reopen condition."
    },
    {
      "q": "Which defect metrics are useful and which are dangerous?",
      "a": "Useful: open defects by severity and age, defect leakage to later phases, reopen rate, defect density per module to spot clusters, and trends over releases. Dangerous: counting bugs per developer or per tester, or rewarding raw bug counts — it encourages splitting, arguing over classification and hiding issues instead of improving quality."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Write reproducible, evidence-backed bug reports, classify severity and priority independently, and use the lifecycle and defect metrics to improve the process.",
    "mustKnow": [
      "Report = specific title, minimal steps, data, expected vs actual, evidence, environment.",
      "Severity = impact; priority = urgency; they are independent.",
      "Lifecycle: new → assigned → fixed → retest → closed (or reopened).",
      "Duplicate, rejected, deferred, cannot reproduce are valid outcomes — document them.",
      "Retest the fix and regression-test around it.",
      "Leakage, density, age and reopen rate guide process improvement."
    ],
    "interviewFocus": [
      "Give examples of high severity/low priority and the reverse.",
      "Walk through the defect lifecycle in your last project.",
      "What would you put in a bug report for an intermittent failure?"
    ]
  };
}
