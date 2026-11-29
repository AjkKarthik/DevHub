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
  selector: 'app-qa-cross-browser',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './cross-browser.html',
  styleUrl: './cross-browser.scss'
})
export class QaCrossBrowser {
  readingTime = 15;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-cross-browser';
  nextRoute = '/qa/mobile-testing';
  nextLabel = "Mobile App Testing";

  prerequisites: Prerequisite[] = [
    {
      "label": "Test Planning & Strategy",
      "route": "/qa/test-planning"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Rendering engine",
      "type": "keyword",
      "desc": "Blink (Chrome, Edge, Opera), WebKit (Safari), Gecko (Firefox)"
    },
    {
      "name": "Browser matrix",
      "type": "keyword",
      "desc": "Agreed list of browser/OS/device combinations and their support tier"
    },
    {
      "name": "Support tiers",
      "type": "keyword",
      "desc": "Tier 1 fully tested, tier 2 smoke tested, tier 3 best effort"
    },
    {
      "name": "Breakpoint",
      "type": "keyword",
      "desc": "Viewport width where the responsive layout changes"
    },
    {
      "name": "Playwright projects",
      "type": "keyword",
      "desc": "Run the same tests in chromium, firefox and webkit"
    },
    {
      "name": "Cloud grid",
      "type": "keyword",
      "desc": "Hosted real browsers and devices, e.g. BrowserStack, Sauce Labs, LambdaTest"
    },
    {
      "name": "Feature detection",
      "type": "keyword",
      "desc": "Check support (@supports, \"x\" in obj) instead of user-agent sniffing"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Engines, not just browsers",
      "points": [
        "Most compatibility issues come from the rendering and JavaScript engine: Blink (Chrome, Edge, Opera, Samsung Internet), WebKit (Safari) and Gecko (Firefox). Covering one browser per engine finds most engine-specific bugs.",
        "Platform still matters: fonts, scrollbars, form controls, date pickers, touch input and on-screen keyboards differ between Windows, macOS, Android and iOS.",
        "On iOS and iPadOS, third-party browsers have been required to use WebKit (the EU now allows other engines, but most still ship WebKit), so Safari-specific bugs affect every iPhone browser."
      ]
    },
    {
      "heading": "Building the matrix",
      "points": [
        "Start from analytics: share of traffic and revenue by browser, version, OS and device. Cover combinations that make up the large majority (for example 95%) of real usage.",
        "Assign tiers: tier 1 gets the full regression on every release, tier 2 gets a smoke run, tier 3 is \"should work, bugs fixed if cheap\". Write the matrix into the test strategy so support decisions are explicit.",
        "Use the \"last N versions\" policy only together with usage data: evergreen browsers update automatically, but enterprise customers may be pinned to older versions.",
        "Review the matrix every quarter as traffic shifts."
      ]
    },
    {
      "heading": "Responsive and device checks",
      "points": [
        "Test each layout breakpoint plus the widths just around it; content overflow and overlapping elements usually appear near breakpoints.",
        "Check both orientations on tablets and phones, touch targets, hover-only interactions (which do not exist on touch screens), and the on-screen keyboard covering inputs.",
        "Use real devices for anything involving camera, sensors, performance on low-end hardware and OS-level features; emulators and DevTools are fine for quick layout checks."
      ]
    },
    {
      "heading": "Automating it",
      "points": [
        "Playwright runs the same suite against Chromium, Firefox and WebKit with projects; Cypress supports Chrome-family browsers, Firefox and experimental WebKit; Selenium Grid and cloud grids add real Safari, Edge and mobile devices.",
        "Visual comparison tests catch layout differences between engines that functional assertions miss, but need stable data and per-browser baselines.",
        "Run the full cross-browser set nightly or before release and only a fast subset per pull request, to balance cost and feedback time."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Matrix from analytics",
      "code": "interface Usage { browser: string; os: string; share: number } // share in %\n\nconst usage: Usage[] = [\n  { browser: 'Chrome', os: 'Windows', share: 34 },\n  { browser: 'Safari', os: 'iOS', share: 27 },\n  { browser: 'Chrome', os: 'Android', share: 17 },\n  { browser: 'Edge', os: 'Windows', share: 8 },\n  { browser: 'Safari', os: 'macOS', share: 6 },\n  { browser: 'Firefox', os: 'Windows', share: 4 },\n  { browser: 'Samsung Internet', os: 'Android', share: 2 },\n  { browser: 'Other', os: '-', share: 2 },\n];\n\n// Smallest set of combinations that covers at least 90% of traffic\nlet covered = 0;\nconst tier1 = [];\nfor (const u of [...usage].sort((a, b) => b.share - a.share)) {\n  if (covered >= 90) break;\n  tier1.push(`${u.browser} / ${u.os}`);\n  covered += u.share;\n}\nconsole.log(tier1.join(', '));\nconsole.log('covered:', covered + '%');\n// Chrome / Windows, Safari / iOS, Chrome / Android, Edge / Windows, Safari / macOS\n// covered: 92%",
      "language": "typescript"
    },
    {
      "label": "Playwright projects",
      "code": "// playwright.config.ts\nimport { defineConfig, devices } from '@playwright/test';\n\nexport default defineConfig({\n  projects: [\n    { name: 'chromium',      use: { ...devices['Desktop Chrome'] } },\n    { name: 'firefox',       use: { ...devices['Desktop Firefox'] } },\n    { name: 'webkit',        use: { ...devices['Desktop Safari'] } },\n    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },\n    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },\n  ],\n});\n// npx playwright test --project=webkit   (one engine)\n// npx playwright test                    (all projects)",
      "language": "typescript"
    },
    {
      "label": "Breakpoint checks",
      "code": "// Test each breakpoint and the widths either side of it\nconst breakpoints = [576, 768, 992, 1200];\nconst widths = new Set<number>([320]);\nfor (const bp of breakpoints) {\n  widths.add(bp - 1);\n  widths.add(bp);\n}\nwidths.add(1440);\nconsole.log([...widths].sort((a, b) => a - b).join(', '));\n// 320, 575, 576, 767, 768, 991, 992, 1199, 1200, 1440",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Testing only in Chrome",
      "wrong": "All regression runs in Chrome on Windows; \"it works on my machine\".",
      "right": "Tier 1: Chromium, WebKit and Gecko engines on the platforms\ncovering ~95% of traffic, including real Safari on iOS.",
      "explanation": "Engine and platform differences cause real defects. A single browser leaves a large share of users untested."
    },
    {
      "title": "Treating DevTools device mode as a real device",
      "wrong": "\"Checked iPhone layout in Chrome DevTools - done.\"",
      "right": "DevTools for quick layout checks; real iOS Safari (device or cloud)\nfor sign-off of mobile flows.",
      "explanation": "Device mode emulates viewport and user agent but still runs Blink, so WebKit bugs and touch/keyboard behaviour are missed."
    },
    {
      "title": "A matrix nobody can justify",
      "wrong": "Matrix: \"latest 3 versions of every browser on every OS\".",
      "right": "Matrix derived from analytics, with tiers and an owner,\nreviewed quarterly.",
      "explanation": "Unbounded matrices are too expensive to run and hide the combinations that matter. Data-driven tiers keep effort where users are."
    },
    {
      "title": "Ignoring hover-only interactions",
      "wrong": "Menu opens on :hover only; tested with a mouse.",
      "right": "Every hover interaction also works on tap and keyboard focus;\nchecked on a touch device.",
      "explanation": "Touch screens have no hover, so hover-only menus and tooltips are unusable on phones and tablets."
    }
  ];

  challenge: Challenge = {
    "title": "Tier the matrix",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write tierMatrix(usage, tier1Target, tier2Target). Sort combinations by share (descending). Put combinations in tier 1 until cumulative share reaches tier1Target, then in tier 2 until it reaches tier2Target, and the rest in tier 3. Return { tier1, tier2, tier3 } as arrays of \"browser / os\" strings.",
    "hints": [
      "Check the cumulative share before adding each combination.",
      "Sort a copy so the input is not mutated.",
      "Use string labels like \"Chrome / Windows\"."
    ],
    "starterCode": "interface Usage { browser: string; os: string; share: number }\n\nfunction tierMatrix(usage: Usage[], tier1Target: number, tier2Target: number) {\n  return { tier1: [] as string[], tier2: [] as string[], tier3: [] as string[] }; // TODO\n}",
    "solution": "interface Usage { browser: string; os: string; share: number }\n\nfunction tierMatrix(usage: Usage[], tier1Target: number, tier2Target: number) {\n  const result = { tier1: [] as string[], tier2: [] as string[], tier3: [] as string[] };\n  let covered = 0;\n  for (const u of [...usage].sort((a, b) => b.share - a.share)) {\n    const label = `${u.browser} / ${u.os}`;\n    if (covered < tier1Target) result.tier1.push(label);\n    else if (covered < tier2Target) result.tier2.push(label);\n    else result.tier3.push(label);\n    covered += u.share;\n  }\n  return result;\n}\n\nconsole.log(JSON.stringify(tierMatrix([\n  { browser: 'Chrome', os: 'Windows', share: 40 },\n  { browser: 'Safari', os: 'iOS', share: 30 },\n  { browser: 'Firefox', os: 'Windows', share: 5 },\n  { browser: 'Chrome', os: 'Android', share: 20 },\n  { browser: 'Opera', os: 'Windows', share: 5 },\n], 80, 95)));\n// {\"tier1\":[\"Chrome / Windows\",\"Safari / iOS\",\"Chrome / Android\"],\"tier2\":[\"Firefox / Windows\"],\"tier3\":[\"Opera / Windows\"]}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which engine does Safari use?",
      "options": [
        "Blink",
        "Gecko",
        "WebKit",
        "Trident"
      ],
      "answer": 2,
      "explanation": "Safari uses WebKit; Chrome and Edge use Blink; Firefox uses Gecko."
    },
    {
      "q": "What is the best basis for a browser support matrix?",
      "options": [
        "The tester’s favourite browsers",
        "Your own traffic and revenue analytics, plus contractual requirements",
        "Every browser ever released",
        "Only the latest Chrome"
      ],
      "answer": 1,
      "explanation": "Real usage data shows where users are; contracts add combinations that must be supported regardless."
    },
    {
      "q": "Why does Chrome DevTools device mode not replace iPhone testing?",
      "options": [
        "It cannot change the viewport",
        "It still runs Chrome’s Blink engine, not WebKit",
        "It cannot take screenshots",
        "It only works offline"
      ],
      "answer": 1,
      "explanation": "Emulation changes viewport and user agent but the engine stays Blink."
    },
    {
      "q": "For a breakpoint at 768px, which widths are most useful to test?",
      "options": [
        "Only 768",
        "767 and 768",
        "100 and 2000",
        "Any width"
      ],
      "answer": 1,
      "explanation": "Layouts switch at the boundary; testing just below and at it catches overflow and overlap bugs."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How do you decide which browsers and devices to test?",
      "a": "Start from analytics: traffic and revenue by browser, version, OS and device. Cover the combinations that make up most real usage, making sure all three engines (Blink, WebKit, Gecko) and the main mobile platforms are represented. Add anything required by contract. Assign support tiers with different test depth, document the matrix in the test strategy and review it regularly."
    },
    {
      "q": "Emulators, simulators or real devices?",
      "a": "Emulators and simulators (and browser device mode) are fast and cheap for layout and basic functional checks during development. Real devices are needed for performance on low-end hardware, touch and keyboard behaviour, camera and sensors, OS dialogs and final sign-off. Cloud device grids give access to many real devices without maintaining a lab."
    },
    {
      "q": "How do you avoid user-agent sniffing bugs?",
      "a": "Prefer feature detection: CSS @supports, checking whether an API exists before using it, and progressive enhancement. User-agent strings change, are spoofed and are being reduced, so code that branches on them breaks silently. As a tester, check that unsupported features degrade gracefully instead of breaking the page."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Cover engines and platforms your users actually use, defined by an analytics-driven, tiered matrix, with real devices for sign-off.",
    "mustKnow": [
      "Engines: Blink, WebKit, Gecko.",
      "iOS browsers use WebKit.",
      "Matrix from analytics, with support tiers.",
      "Test breakpoints and the width just below each.",
      "Device mode is emulation, not a real engine.",
      "Playwright projects run one suite across engines."
    ],
    "interviewFocus": [
      "How would you build a browser matrix?",
      "Emulators vs real devices.",
      "A layout bug appears only on Safari — how do you investigate?"
    ]
  };
}
