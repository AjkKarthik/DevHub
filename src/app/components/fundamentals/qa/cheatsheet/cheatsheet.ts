import { Component } from '@angular/core';
import { PageMetaComponent } from '../../../shared/page-meta/page-meta';
import { QuickRefComponent, QuickRefItem } from '../../../shared/quick-ref/quick-ref';
import { TheoryBlockComponent, TheoryPoint } from '../../../shared/theory-block/theory-block';
import { CodeBlockComponent, CodeTab } from '../../../shared/code-block/code-block';
import { QnaBlockComponent, QnaItem } from '../../../shared/qna-block/qna-block';

@Component({
  selector: 'app-qa-cheatsheet',
  standalone: true,
  imports: [PageMetaComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, QnaBlockComponent],
  templateUrl: './cheatsheet.html',
  styleUrl: './cheatsheet.scss'
})
export class QaCheatsheet {
  readingTime = 12;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  since = "QA";

  quickRef: QuickRefItem[] = [
    {
      "name": "Error -> Defect -> Failure",
      "type": "keyword",
      "desc": "Human mistake -> flaw in the work product -> observable wrong behaviour"
    },
    {
      "name": "Verification vs validation",
      "type": "keyword",
      "desc": "Built right (to spec) vs right thing built (meets user needs)"
    },
    {
      "name": "Equivalence partitioning",
      "type": "keyword",
      "desc": "One test per class of inputs expected to behave the same"
    },
    {
      "name": "Boundary value analysis",
      "type": "keyword",
      "desc": "Test at and around the edges of ranges (2-value or 3-value BVA)"
    },
    {
      "name": "Decision table",
      "type": "keyword",
      "desc": "All combinations of conditions mapped to actions"
    },
    {
      "name": "State transition",
      "type": "keyword",
      "desc": "Valid and invalid transitions between states"
    },
    {
      "name": "Pairwise testing",
      "type": "keyword",
      "desc": "Cover every pair of parameter values with few tests"
    },
    {
      "name": "Error guessing / exploratory",
      "type": "keyword",
      "desc": "Experience-based techniques"
    },
    {
      "name": "Smoke / sanity / regression / retest",
      "type": "keyword",
      "desc": "Build gate / focused change check / no side effects / confirm fix"
    },
    {
      "name": "Severity vs priority",
      "type": "keyword",
      "desc": "Impact vs urgency; set by tester vs product owner (usually)"
    },
    {
      "name": "Entry / exit criteria",
      "type": "keyword",
      "desc": "Conditions to start / finish a test level or cycle"
    },
    {
      "name": "RTM",
      "type": "keyword",
      "desc": "Requirements traceability matrix: requirements <-> tests <-> defects"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Seven testing principles (ISTQB)",
      "points": [
        "Testing shows the presence, not the absence, of defects.",
        "Exhaustive testing is impossible — use risk and techniques to choose tests.",
        "Early testing saves time and money.",
        "Defects cluster together in a few modules.",
        "Tests wear out (the pesticide paradox) — review and update them.",
        "Testing is context dependent.",
        "Absence-of-defects fallacy: a defect-free system can still fail to meet user needs."
      ]
    },
    {
      "heading": "STLC at a glance",
      "points": [
        "Requirement analysis: understand what to test, raise questions, identify testable requirements.",
        "Test planning: scope, approach, resources, schedule, risks, entry and exit criteria.",
        "Test design: write test conditions, cases and data using design techniques; build the RTM.",
        "Environment setup: test environment and data ready; smoke test the build.",
        "Test execution: run tests, log defects, retest and run regression.",
        "Test closure: summary report, metrics, lessons learned, archive testware."
      ]
    },
    {
      "heading": "Testing levels and types",
      "points": [
        "Levels: component (unit), component integration, system, system integration, acceptance (UAT, operational, contractual, alpha/beta).",
        "Functional types: smoke, sanity, regression, retesting, end-to-end, exploratory.",
        "Non-functional types: performance (load, stress, spike, soak), security, usability, accessibility, compatibility (cross-browser, mobile), reliability.",
        "Static testing (reviews, static analysis) finds defects without executing code; dynamic testing runs the software."
      ]
    },
    {
      "heading": "Severity vs priority examples",
      "points": [
        "High severity, high priority: checkout crashes for every customer.",
        "High severity, low priority: crash in a rarely used admin export with an easy workaround.",
        "Low severity, high priority: company name misspelt on the home page before a launch.",
        "Low severity, low priority: misaligned icon on a settings page."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Bug report template",
      "code": "id: DEF-1234\ntitle: Promo code stays applied after emptying the cart   # what + where\nenvironment: staging, build 2411, Chrome 131 / Windows 11\nseverity: high        # impact\npriority: P2          # urgency (agreed with PO)\npreconditions:\n  - Logged in as test customer qa+promo@example.com\nsteps:\n  1. Add any product to the cart\n  2. Apply promo code SAVE10\n  3. Remove the product (cart is empty)\n  4. Add a different product\nexpected: Promo code is removed when the cart becomes empty; total has no discount\nactual: SAVE10 still applied; 10% discount on the new product\nfrequency: 5/5\nattachments: [screenshot.png, har-file.har]\nlinks: [STORY-781, TC-1042]",
      "language": "yaml"
    },
    {
      "label": "Pick a technique",
      "code": "type Input = 'range' | 'categories' | 'condition combinations' | 'states and events' | 'many parameters';\n\nconst technique: Record<Input, string> = {\n  'range': 'Boundary value analysis (+ equivalence partitions)',\n  'categories': 'Equivalence partitioning',\n  'condition combinations': 'Decision table',\n  'states and events': 'State transition testing',\n  'many parameters': 'Pairwise / combinatorial testing',\n};\n\nfor (const [input, t] of Object.entries(technique)) console.log(input.padEnd(24), '->', t);",
      "language": "typescript"
    },
    {
      "label": "Boundary values",
      "code": "// Age field accepts 18..65 inclusive\nfunction boundaryValues(min: number, max: number, threeValue = false): number[] {\n  const values = threeValue\n    ? [min - 1, min, min + 1, max - 1, max, max + 1]\n    : [min - 1, min, max, max + 1];\n  return values;\n}\nconsole.log(boundaryValues(18, 65).join(', '));        // 17, 18, 65, 66\nconsole.log(boundaryValues(18, 65, true).join(', '));  // 17, 18, 19, 64, 65, 66",
      "language": "typescript"
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What is the difference between a test scenario, a test case and a test script?",
      "a": "A test scenario is a high-level thing to test (\"customer applies a promo code\"). A test case is a specific, repeatable check with preconditions, steps, data and expected result. A test script is an automated implementation of a test case, or in some organisations a detailed manual procedure."
    },
    {
      "q": "What is the difference between retesting and regression testing?",
      "a": "Retesting (confirmation testing) re-runs the tests that failed to confirm a defect is fixed. Regression testing re-runs a wider set of tests to check that the change did not break anything else."
    },
    {
      "q": "What are entry and exit criteria?",
      "a": "Entry criteria are the conditions that must be met before a test activity starts (for example a build that passes smoke, test data ready). Exit criteria define when it can finish (for example planned tests executed, no open critical defects, coverage target met). They are agreed in the test plan."
    },
    {
      "q": "What is the pesticide paradox?",
      "a": "Running the same tests repeatedly finds fewer new defects over time, just as insects become resistant to the same pesticide. Tests must be reviewed and new ones added, and exploratory testing helps find what existing tests no longer catch."
    }
  ];
}
