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
  selector: 'app-qa-exploratory-testing',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './exploratory-testing.html',
  styleUrl: './exploratory-testing.scss'
})
export class QaExploratoryTesting {
  readingTime = 18;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-exploratory-testing';
  nextRoute = '/qa/usability-testing';
  nextLabel = "Usability Testing";

  prerequisites: Prerequisite[] = [
    {
      "label": "Test Case Design Techniques",
      "route": "/qa/test-case-design"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Exploratory testing",
      "type": "keyword",
      "desc": "Learning, test design and execution happening at the same time"
    },
    {
      "name": "Charter",
      "type": "keyword",
      "desc": "Mission for a session: target, resources, information sought"
    },
    {
      "name": "Session-based test management (SBTM)",
      "type": "keyword",
      "desc": "Time-boxed, chartered sessions with notes and a debrief"
    },
    {
      "name": "TBS metrics",
      "type": "keyword",
      "desc": "Time split into Test design/execution, Bug investigation, Setup"
    },
    {
      "name": "Heuristic",
      "type": "keyword",
      "desc": "Fallible rule of thumb that suggests what to try, e.g. SFDIPOT, CRUD"
    },
    {
      "name": "Tour",
      "type": "keyword",
      "desc": "Themed route through the product, e.g. data tour, money tour"
    },
    {
      "name": "Debrief",
      "type": "keyword",
      "desc": "Short review of a session with a lead: findings, coverage, next charters"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "What exploratory testing is",
      "points": [
        "Exploratory testing means the tester designs and runs tests at the same time, using what each result teaches them to choose the next test. The term was coined by Cem Kaner and developed by James Bach and others.",
        "It is strongest where scripted tests are weak: new or poorly specified features, complex interactions, error handling, and anything a requirement never imagined.",
        "It is a skilled, structured activity. Structure comes from the charter, the time box, the notes and the debrief — not from pre-written steps.",
        "ISTQB lists it as an experience-based technique, alongside error guessing and checklist-based testing."
      ]
    },
    {
      "heading": "Charters and sessions (SBTM)",
      "points": [
        "Session-based test management (Jonathan and James Bach, 2000) organises exploration into uninterrupted sessions, typically 60-120 minutes, each with one charter.",
        "A common charter template (Elisabeth Hendrickson, &lt;em&gt;Explore It!&lt;/em&gt;): Explore &lt;code&gt;target&lt;/code&gt; with &lt;code&gt;resources&lt;/code&gt; to discover &lt;code&gt;information&lt;/code&gt;.",
        "Session notes record what was tested, data used, questions, bugs and issues. They are the evidence of coverage.",
        "SBTM splits session time into Test design and execution, Bug investigation and reporting, and Session setup (TBS). Lots of setup or bug time means less actual testing — a useful signal for the lead.",
        "A short debrief after each session (often using PROOF: Past, Results, Obstacles, Outlook, Feelings) turns notes into decisions and new charters."
      ]
    },
    {
      "heading": "Heuristics and tours",
      "points": [
        "Heuristics are rules of thumb that suggest test ideas. SFDIPOT (Structure, Function, Data, Interfaces, Platform, Operations, Time) from James Bach’s Heuristic Test Strategy Model prompts you to look at a product from many angles.",
        "Data heuristics: zero, one, many; empty, very long, unicode and emoji; boundaries; invalid formats; duplicates.",
        "CRUD: for every entity, try create, read, update and delete, and combinations such as deleting something that is still referenced.",
        "Tours (James Whittaker, &lt;em&gt;Exploratory Software Testing&lt;/em&gt;) give a theme: the money tour follows features customers pay for, the landmark tour jumps between key features, the back-alley tour visits rarely used ones.",
        "Interrupt and recover: refresh mid-flow, use the back button, lose the network, open two tabs, let the session time out."
      ]
    },
    {
      "heading": "Reporting and fitting it into a process",
      "points": [
        "Report coverage by charter area and the information found (bugs, risks, questions), not by test-case counts.",
        "Convert valuable discoveries into scripted or automated regression checks so they are not lost.",
        "Plan exploration in the test strategy: which areas, how many sessions, who reviews the notes.",
        "Pair exploration (tester with developer or product owner) spreads product knowledge and finds different bugs."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Session sheet (SBTM)",
      "code": "charter: >\n  Explore the checkout discount field with expired, stacked and unicode codes\n  to discover how invalid input is rejected and reported to the user.\ntester: priya\nstart: 2026-11-28T10:00\nduration_minutes: 90\nbreakdown:            # TBS, percent of session time\n  test: 60\n  bug: 25\n  setup: 15\ncharter_vs_opportunity: 85/15   # 15% spent on things found off-charter\ndata_files:\n  - promo-codes.csv\ntest_notes: |\n  - Valid code SAVE10 applied once; applying twice shows \"already applied\". OK.\n  - Expired code shows generic \"Something went wrong\" (BUG-812).\n  - Code with trailing space rejected; copy-paste from email adds one (BUG-813).\n  - Two codes stacked via two tabs: both discounts applied (BUG-814, high).\nbugs: [BUG-812, BUG-813, BUG-814]\nissues:\n  - Need a list of business rules for stacking codes (question for PO).",
      "language": "yaml"
    },
    {
      "label": "Charter examples",
      "code": "// Explore <target> with <resources> to discover <information>\nconst charters = [\n  'Explore account sign-up with very long, unicode and duplicate e-mail addresses to discover validation gaps',\n  'Explore the order history page with a customer that has 10,000 orders to discover performance and paging problems',\n  'Explore password reset with expired and reused links to discover security weaknesses',\n  'Explore checkout with the network throttled and dropped to discover how failures are recovered',\n];\n\nfor (const c of charters) {\n  const ok = /^Explore .+ with .+ to discover .+/.test(c);\n  console.log(ok ? 'OK  ' : 'BAD ', c.slice(0, 60) + '...');\n}\n// OK   Explore account sign-up with very long, unicode and duplicat...\n// OK   Explore the order history page with a customer that has 10,0...\n// OK   Explore password reset with expired and reused links to disc...\n// OK   Explore checkout with the network throttled and dropped to d...",
      "language": "typescript"
    },
    {
      "label": "Data heuristics",
      "code": "// Quick generator for \"interesting\" text input during a session\nfunction interestingStrings(maxLen: number): string[] {\n  return [\n    '',                          // empty\n    ' ',                         // whitespace only\n    'a',                         // one character\n    'a'.repeat(maxLen),          // at the limit\n    'a'.repeat(maxLen + 1),      // just over the limit\n    'O\\'Brien',                  // apostrophe\n    '<b>bold</b>',               // markup\n    'Zoë Ångström',              // accented characters\n    '日本語',                     // non-Latin script\n    '🙂🙂',                       // emoji (2 code points, 4 UTF-16 units)\n    ' leading and trailing ',    // padding\n  ];\n}\n\nfor (const s of interestingStrings(10)) console.log(JSON.stringify(s), s.length);",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Exploring without a charter",
      "wrong": "\"I spent the afternoon clicking around the app.\"",
      "right": "Charter: Explore bulk user import with malformed CSV files to discover\nhow errors are reported. 90-minute session, notes and debrief.",
      "explanation": "Without a mission and a time box, exploration drifts and nobody can say what was covered or what to do next."
    },
    {
      "title": "No notes, so no evidence",
      "wrong": "Session ends; tester remembers \"it looked fine\".",
      "right": "Session notes list areas, data, bugs, questions and the TBS split,\nattached to the charter in the test management tool.",
      "explanation": "Notes are what make exploratory testing auditable and repeatable. They also feed the debrief and new charters."
    },
    {
      "title": "Treating exploration as the whole strategy",
      "wrong": "\"We do exploratory testing instead of regression.\"",
      "right": "Exploration for new and risky areas; scripted/automated regression\nfor behaviour that must not break; findings become new regression checks.",
      "explanation": "Exploration finds new information; regression protects known behaviour. A good strategy uses both."
    },
    {
      "title": "Vague bug reports from sessions",
      "wrong": "\"Discount stacking is weird sometimes.\"",
      "right": "Steps: open checkout in two tabs, apply SAVE10 in tab 1 and WELCOME5 in tab 2,\npay in tab 1. Expected: one code. Actual: both applied (15% off).",
      "explanation": "A bug found by exploring still needs precise steps, data and expected versus actual results."
    }
  ];

  challenge: Challenge = {
    "title": "Session metrics",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write summarize(sessions). Each session is { charter, minutes, test, bug, setup, bugs } where test/bug/setup are percentages of that session. Return totalMinutes, the minute-weighted average split as whole-number percentages { test, bug, setup }, totalBugs, and a warning list naming every charter whose setup share is above 30%.",
    "hints": [
      "Convert each percentage to minutes before summing, so long sessions count more.",
      "Round only at the end.",
      "Filter sessions with setup > 30 for the warnings."
    ],
    "starterCode": "interface Session { charter: string; minutes: number; test: number; bug: number; setup: number; bugs: number }\n\nfunction summarize(sessions: Session[]) {\n  return { totalMinutes: 0, split: { test: 0, bug: 0, setup: 0 }, totalBugs: 0, warnings: [] as string[] }; // TODO\n}",
    "solution": "interface Session { charter: string; minutes: number; test: number; bug: number; setup: number; bugs: number }\n\nfunction summarize(sessions: Session[]) {\n  const totalMinutes = sessions.reduce((n, s) => n + s.minutes, 0);\n  const share = (k: 'test' | 'bug' | 'setup') =>\n    Math.round(sessions.reduce((n, s) => n + s.minutes * s[k] / 100, 0) / totalMinutes * 100);\n  return {\n    totalMinutes,\n    split: { test: share('test'), bug: share('bug'), setup: share('setup') },\n    totalBugs: sessions.reduce((n, s) => n + s.bugs, 0),\n    warnings: sessions.filter(s => s.setup > 30).map(s => `high setup: ${s.charter}`),\n  };\n}\n\nconsole.log(JSON.stringify(summarize([\n  { charter: 'discount codes', minutes: 90, test: 60, bug: 25, setup: 15, bugs: 3 },\n  { charter: 'bulk import', minutes: 60, test: 40, bug: 20, setup: 40, bugs: 1 },\n  { charter: 'password reset', minutes: 120, test: 75, bug: 15, setup: 10, bugs: 2 },\n])));\n// {\"totalMinutes\":270,\"split\":{\"test\":62,\"bug\":19,\"setup\":18},\"totalBugs\":6,\"warnings\":[\"high setup: bulk import\"]}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which best describes exploratory testing?",
      "options": [
        "Random clicking without a plan",
        "Simultaneous learning, test design and test execution",
        "Executing pre-written test cases faster",
        "Testing done only by developers"
      ],
      "answer": 1,
      "explanation": "The defining feature is that design and execution happen together, guided by what the tester learns."
    },
    {
      "q": "In SBTM, what does a high \"setup\" share in the TBS breakdown suggest?",
      "options": [
        "The product has many bugs",
        "Testers spend a lot of the session preparing environments or data rather than testing",
        "The charter was too narrow",
        "The session was too short"
      ],
      "answer": 1,
      "explanation": "Setup time is time not spent testing; a high share points at environment or test data problems."
    },
    {
      "q": "Which is a well-formed charter?",
      "options": [
        "Test the app",
        "Explore the search filters with combinations of empty and conflicting criteria to discover incorrect result counts",
        "Run all regression cases for search",
        "Find all bugs in checkout"
      ],
      "answer": 1,
      "explanation": "It names a target, resources and the information sought, and is small enough for one session."
    },
    {
      "q": "What is SFDIPOT?",
      "options": [
        "A defect severity scale",
        "A heuristic for product elements: Structure, Function, Data, Interfaces, Platform, Operations, Time",
        "A bug tracking workflow",
        "A performance metric"
      ],
      "answer": 1,
      "explanation": "It is part of James Bach’s Heuristic Test Strategy Model and prompts test ideas from different angles."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How is exploratory testing different from ad hoc testing?",
      "a": "Ad hoc testing is unstructured and usually undocumented. Exploratory testing is structured by a charter, a time box, session notes and a debrief, and it is a deliberate technique that adapts test design to what the tester learns. The result is evidence of coverage and a list of findings, not just an impression."
    },
    {
      "q": "How do you measure and report exploratory testing?",
      "a": "With session-based test management: count sessions and charters per area, report the TBS split (test, bug, setup), the bugs and issues found, and the charter-versus-opportunity ratio. Coverage is reported by product area and risk, and the debrief decides the next charters. Test-case counts are not meaningful here."
    },
    {
      "q": "When would you choose exploratory over scripted testing?",
      "a": "When requirements are incomplete or changing, for new features and risky areas, under tight time constraints, and to find problems no one thought to script. Scripted and automated tests are better for repeatable regression, compliance evidence and checks that must run every release. Most teams use both and turn good exploratory findings into regression tests."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Exploratory testing = learning, designing and executing at once, structured by charters, time-boxed sessions, notes and debriefs.",
    "mustKnow": [
      "Charter: Explore &lt;code&gt;target&lt;/code&gt; with &lt;code&gt;resources&lt;/code&gt; to discover &lt;code&gt;information&lt;/code&gt;.",
      "SBTM: 60-120 minute uninterrupted sessions with one charter each.",
      "TBS split: test design and execution, bug investigation, setup.",
      "Heuristics (SFDIPOT, CRUD, data heuristics) and tours generate test ideas.",
      "Debrief after each session; findings become new charters or regression tests.",
      "Complements, never replaces, scripted regression."
    ],
    "interviewFocus": [
      "Write a charter for a feature you know.",
      "Explain SBTM and the TBS metrics.",
      "How do you show the value of exploratory testing to managers?"
    ]
  };
}
