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
  selector: 'app-qa-accessibility-testing',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './accessibility-testing.html',
  styleUrl: './accessibility-testing.scss'
})
export class QaAccessibilityTesting {
  readingTime = 18;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-accessibility-testing';
  nextRoute = '/qa/cross-browser';
  nextLabel = "Cross-Browser & Cross-Device Testing";

  prerequisites: Prerequisite[] = [
    {
      "label": "Functional Testing",
      "route": "/qa/functional-testing"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "WCAG 2.2",
      "type": "keyword",
      "desc": "W3C Web Content Accessibility Guidelines, Recommendation since October 2023"
    },
    {
      "name": "Levels A / AA / AAA",
      "type": "keyword",
      "desc": "Conformance levels; AA is the usual legal and contractual target"
    },
    {
      "name": "POUR",
      "type": "keyword",
      "desc": "Perceivable, Operable, Understandable, Robust"
    },
    {
      "name": "Contrast 4.5:1 / 3:1",
      "type": "keyword",
      "desc": "AA minimum for normal text / large text (1.4.3)"
    },
    {
      "name": "Target size 24x24",
      "type": "keyword",
      "desc": "WCAG 2.2 AA minimum pointer target size in CSS pixels, with exceptions (2.5.8)"
    },
    {
      "name": "axe-core",
      "type": "function",
      "desc": "Open-source rules engine used by browser extensions, Playwright and Cypress plugins"
    },
    {
      "name": "Lighthouse",
      "type": "keyword",
      "desc": "Chrome audit tool; its accessibility score uses axe rules"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "WCAG 2.2 for testers",
      "points": [
        "WCAG is organised by the POUR principles: Perceivable, Operable, Understandable and Robust. Each guideline has testable success criteria at level A, AA or AAA.",
        "Most regulations and contracts (for example EN 301 549 in the EU and the ADA guidance in the US) point to WCAG level AA. Aim for AA unless told otherwise.",
        "WCAG 2.2 became a W3C Recommendation in October 2023. It added criteria such as 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum), 3.2.6 Consistent Help, 3.3.7 Redundant Entry and 3.3.8 Accessible Authentication (Minimum), and it removed 4.1.1 Parsing.",
        "Conformance applies to complete pages and complete processes: one inaccessible step in a checkout makes the whole checkout fail."
      ]
    },
    {
      "heading": "The manual pass",
      "points": [
        "Keyboard: every interactive element reachable with Tab and Shift+Tab, operable with Enter/Space/arrow keys, a visible focus indicator, a logical focus order, no keyboard traps, and focus moved sensibly when dialogs open and close.",
        "Screen reader spot-checks: headings form a sensible outline, form fields have names, buttons and links announce their purpose, images have meaningful (or empty, if decorative) alt text, and status messages are announced.",
        "Zoom and reflow: content works at 200% zoom and at 320 CSS pixels wide without horizontal scrolling (1.4.10 Reflow).",
        "Colour: information is not conveyed by colour alone, and text and UI components meet contrast minimums.",
        "Forms and errors: labels are visible, errors identify the field and say how to fix it, and data already entered is not requested again in the same process."
      ]
    },
    {
      "heading": "Automated audits",
      "points": [
        "axe-core, Lighthouse, WAVE and similar tools quickly find issues such as missing labels, missing alt attributes, invalid ARIA and low contrast.",
        "They cannot decide whether alt text is meaningful, whether the focus order is logical, or whether a custom widget works with a screen reader. Automated checks cover only part of WCAG; manual testing is always required.",
        "Run automated checks in CI (for example with @axe-core/playwright) to stop regressions, and keep the manual pass in the test plan for every significant UI change."
      ]
    },
    {
      "heading": "Contrast maths",
      "points": [
        "Contrast ratio = (L1 + 0.05) / (L2 + 0.05), where L1 is the relative luminance of the lighter colour and L2 the darker one. It ranges from 1:1 to 21:1.",
        "Relative luminance converts each sRGB channel to 0-1, linearises it (c / 12.92 for small values, otherwise ((c + 0.055) / 1.055) ^ 2.4) and weights it: 0.2126 R + 0.7152 G + 0.0722 B.",
        "AA needs 4.5:1 for normal text and 3:1 for large text (at least 18pt, or 14pt bold) and for UI component boundaries and graphics (1.4.11). AAA needs 7:1 and 4.5:1."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Contrast ratio",
      "code": "function luminance(hex: string): number {\n  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)\n    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));\n  return 0.2126 * r + 0.7152 * g + 0.0722 * b;\n}\n\nfunction contrast(a: string, b: string): number {\n  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);\n  return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100;\n}\n\nconsole.log(contrast('#000000', '#ffffff')); // 21\nconsole.log(contrast('#767676', '#ffffff')); // 4.54 - passes AA for normal text\nconsole.log(contrast('#777777', '#ffffff')); // 4.48 - fails AA for normal text",
      "language": "typescript"
    },
    {
      "label": "axe in Playwright",
      "code": "import { test, expect } from '@playwright/test';\nimport AxeBuilder from '@axe-core/playwright';\n\ntest('checkout has no detectable WCAG A/AA violations', async ({ page }) => {\n  await page.goto('/checkout');\n  const results = await new AxeBuilder({ page })\n    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])\n    .analyze();\n  expect(results.violations).toEqual([]);\n});\n// A pass here means \"no automatically detectable issues\" - the manual\n// keyboard and screen reader pass is still required.",
      "language": "typescript"
    },
    {
      "label": "Manual checklist",
      "code": "page: /checkout\nkeyboard:\n  - All controls reachable with Tab / Shift+Tab\n  - Visible focus indicator, not hidden behind sticky header (2.4.11)\n  - Logical order; no keyboard trap (2.1.2)\n  - Dialogs move focus in and return it on close\nscreen_reader:      # NVDA + Firefox, VoiceOver + Safari\n  - Heading outline makes sense\n  - Every field announces its label and required state\n  - Errors announced and linked to fields\nzoom_and_reflow:\n  - 200% zoom, no loss of content\n  - 320 CSS px width without horizontal scroll (1.4.10)\npointer:\n  - Targets at least 24x24 CSS px or spaced (2.5.8)\n  - Drag actions have a single-pointer alternative (2.5.7)\nforms:\n  - No re-entry of data already provided in this process (3.3.7)\n  - Login does not require a cognitive test, paste allowed (3.3.8)",
      "language": "yaml"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Relying only on an automated score",
      "wrong": "Lighthouse accessibility: 100 -> \"the page is accessible\".",
      "right": "Automated audit in CI + manual keyboard pass + screen reader\nspot-check for every significant UI change.",
      "explanation": "Automated tools cover only part of WCAG and cannot judge meaning, order or real assistive technology behaviour."
    },
    {
      "title": "Testing only with a mouse",
      "wrong": "All cases executed by clicking; focus never checked.",
      "right": "Each UI test case includes \"complete the task with keyboard only\"\nand checks visible focus.",
      "explanation": "Keyboard access underpins screen reader, switch and voice control use. It is the fastest high-value manual check."
    },
    {
      "title": "Alt text that repeats the file name",
      "wrong": "<img src=\"IMG_2041.jpg\" alt=\"IMG_2041.jpg\">",
      "right": "<img src=\"IMG_2041.jpg\" alt=\"Red running shoe, side view\">\n<img src=\"divider.svg\" alt=\"\">   <!-- decorative -->",
      "explanation": "Alt text must convey the purpose of the image; decorative images get an empty alt so screen readers skip them."
    },
    {
      "title": "Using an outdated checklist",
      "wrong": "Checklist based on WCAG 2.0, includes 4.1.1 Parsing,\nno target size or focus-obscured checks.",
      "right": "Checklist mapped to WCAG 2.2 AA, including 2.4.11, 2.5.7, 2.5.8,\n3.2.6, 3.3.7 and 3.3.8; 4.1.1 removed.",
      "explanation": "WCAG 2.2 added new AA and A criteria and removed 4.1.1. Keep test checklists in step with the version your target references."
    }
  ];

  challenge: Challenge = {
    "title": "Contrast checker",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write checkContrast(fg, bg, large) for 6-digit hex colours. Return { ratio, aa, aaa } where ratio is rounded to two decimals, aa is true when ratio >= 4.5 (or >= 3 when large is true) and aaa is true when ratio >= 7 (or >= 4.5 when large). Compare using the unrounded ratio.",
    "hints": [
      "Linearise each channel: c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4.",
      "Luminance = 0.2126 R + 0.7152 G + 0.0722 B.",
      "Ratio = (lighter + 0.05) / (darker + 0.05)."
    ],
    "starterCode": "function checkContrast(fg: string, bg: string, large = false): { ratio: number; aa: boolean; aaa: boolean } {\n  return { ratio: 1, aa: false, aaa: false }; // TODO\n}",
    "solution": "function lum(hex: string): number {\n  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)\n    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));\n  return 0.2126 * r + 0.7152 * g + 0.0722 * b;\n}\n\nfunction checkContrast(fg: string, bg: string, large = false): { ratio: number; aa: boolean; aaa: boolean } {\n  const a = lum(fg), b = lum(bg);\n  const raw = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);\n  return {\n    ratio: Math.round(raw * 100) / 100,\n    aa: raw >= (large ? 3 : 4.5),\n    aaa: raw >= (large ? 4.5 : 7),\n  };\n}\n\nconsole.log(JSON.stringify(checkContrast('#767676', '#ffffff')));\nconsole.log(JSON.stringify(checkContrast('#949494', '#ffffff', true)));\nconsole.log(JSON.stringify(checkContrast('#595959', '#ffffff')));\n// {\"ratio\":4.54,\"aa\":true,\"aaa\":false}\n// {\"ratio\":3.03,\"aa\":true,\"aaa\":false}\n// {\"ratio\":7,\"aa\":true,\"aaa\":true}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "What contrast ratio does WCAG AA require for normal-size body text?",
      "options": [
        "3:1",
        "4.5:1",
        "7:1",
        "21:1"
      ],
      "answer": 1,
      "explanation": "1.4.3 Contrast (Minimum): 4.5:1 for normal text, 3:1 for large text."
    },
    {
      "q": "Which success criterion did WCAG 2.2 remove?",
      "options": [
        "1.4.3 Contrast",
        "2.1.1 Keyboard",
        "4.1.1 Parsing",
        "1.1.1 Non-text Content"
      ],
      "answer": 2,
      "explanation": "4.1.1 Parsing was made obsolete and removed in WCAG 2.2."
    },
    {
      "q": "An axe scan reports zero violations. What can you conclude?",
      "options": [
        "The page meets WCAG AA",
        "No automatically detectable issues were found; manual testing is still needed",
        "Screen readers will work perfectly",
        "Only AAA issues remain"
      ],
      "answer": 1,
      "explanation": "Automated tools cover only part of WCAG; meaning, order and assistive technology behaviour need manual checks."
    },
    {
      "q": "Which check best finds keyboard traps?",
      "options": [
        "Lighthouse score",
        "Tabbing through the whole page and every dialog with the keyboard only",
        "Reviewing the colour palette",
        "Load testing"
      ],
      "answer": 1,
      "explanation": "A keyboard-only pass shows where focus gets stuck or disappears."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How do you test a web page for accessibility?",
      "a": "Run an automated audit (axe or Lighthouse) to catch obvious issues, then do a manual keyboard-only pass (reachability, visible focus, logical order, no traps, dialog focus), a screen reader spot-check (headings, labels, alt text, announcements) with at least one browser and screen reader pair, zoom to 200% and reflow at 320 CSS pixels, and check contrast and colour-only information. Map findings to WCAG 2.2 success criteria with a level and severity."
    },
    {
      "q": "What changed in WCAG 2.2?",
      "a": "WCAG 2.2 (October 2023) added nine success criteria, including at level AA 2.4.11 Focus Not Obscured (Minimum), 2.5.7 Dragging Movements, 2.5.8 Target Size (Minimum) and 3.3.8 Accessible Authentication (Minimum), and at level A 3.2.6 Consistent Help and 3.3.7 Redundant Entry. It also removed 4.1.1 Parsing. Everything else from 2.1 carries over."
    },
    {
      "q": "Why can’t accessibility testing be fully automated?",
      "a": "Many criteria need human judgement: whether alt text describes the image’s purpose, whether focus order and headings make sense, whether error messages are understandable, and whether a custom widget actually works with a screen reader. Tools detect structural problems such as missing labels or low contrast, so automation is a regression safety net, not a conformance verdict."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Test accessibility against WCAG 2.2 AA with an automated audit plus a manual keyboard, screen reader, zoom and contrast pass.",
    "mustKnow": [
      "POUR principles; levels A, AA, AAA; AA is the usual target.",
      "Contrast: 4.5:1 normal text, 3:1 large text and UI components.",
      "WCAG 2.2 added 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8 and removed 4.1.1.",
      "Keyboard-only pass: reach, operate, visible focus, order, no traps.",
      "Screen reader spot-checks with real browser/AT pairs.",
      "Automated audits find only part of the issues."
    ],
    "interviewFocus": [
      "Walk through your accessibility test of a form.",
      "Why is a 100 Lighthouse score not enough?",
      "Calculate or explain a contrast ratio."
    ]
  };
}
