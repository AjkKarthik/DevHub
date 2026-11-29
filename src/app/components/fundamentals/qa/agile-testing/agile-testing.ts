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
  selector: 'app-qa-agile-testing',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './agile-testing.html',
  styleUrl: './agile-testing.scss'
})
export class QaAgileTesting {
  readingTime = 16;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  since = "QA";
  route = 'qa-agile-testing';
  nextRoute = '/qa/test-management';
  nextLabel = "Test Management & Metrics";

  prerequisites: Prerequisite[] = [
    {
      "label": "QA Fundamentals & SDLC/STLC",
      "route": "/qa/qa-fundamentals"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Whole-team approach",
      "type": "keyword",
      "desc": "Everyone owns quality; testers coach, design and explore"
    },
    {
      "name": "Agile testing quadrants",
      "type": "keyword",
      "desc": "Brian Marick’s model: technology/business facing x support team/critique product"
    },
    {
      "name": "Definition of Done (DoD)",
      "type": "keyword",
      "desc": "Shared checklist a story must meet to be \"done\""
    },
    {
      "name": "Three amigos",
      "type": "keyword",
      "desc": "Business, development and testing perspectives discuss a story together"
    },
    {
      "name": "Acceptance criteria",
      "type": "keyword",
      "desc": "Conditions a story must satisfy to be accepted"
    },
    {
      "name": "Given / When / Then",
      "type": "syntax",
      "desc": "Structure for example-based acceptance criteria (Gherkin)"
    },
    {
      "name": "Shift left",
      "type": "keyword",
      "desc": "Move testing activities earlier in the lifecycle"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Testing inside the sprint",
      "points": [
        "In Scrum the team delivers a potentially releasable increment every sprint, so testing must happen continuously within the sprint: refinement, development and testing overlap.",
        "Testers take part in refinement and planning (risks, testability, test data), pair with developers during implementation, test stories as soon as they are ready, and automate regression checks with the team.",
        "Small stories help: a story that takes the whole sprint to develop leaves no time to test it.",
        "Lisa Crispin and Janet Gregory’s \"Agile Testing\" describes the tester as a quality coach and questioner for the whole team, not a separate gate."
      ]
    },
    {
      "heading": "Agile testing quadrants",
      "points": [
        "Brian Marick’s quadrants, popularised by Crispin and Gregory, classify tests by two axes: technology-facing vs business-facing, and supporting the team vs critiquing the product.",
        "Q1 (technology-facing, support the team): unit and component tests, usually automated.",
        "Q2 (business-facing, support the team): functional tests, story tests, examples and prototypes, often automated.",
        "Q3 (business-facing, critique the product): exploratory testing, usability testing, user acceptance testing and demos, mostly manual.",
        "Q4 (technology-facing, critique the product): performance, load, security and other non-functional tests, tool-supported.",
        "The quadrants are a planning aid to make sure no kind of testing is forgotten, not a sequence."
      ]
    },
    {
      "heading": "Definition of Done and acceptance criteria",
      "points": [
        "The Definition of Done is the team’s shared quality standard for every increment, for example: code reviewed, unit tests passing, acceptance criteria verified, regression suite green, no open critical defects, documentation updated.",
        "Acceptance criteria are story-specific. Writing them as concrete examples in Given/When/Then form makes them unambiguous and easy to automate.",
        "The three amigos (product owner or BA, developer, tester) meet before development to explore examples, edge cases and questions — example mapping uses cards for rules, examples and questions."
      ]
    },
    {
      "heading": "Metrics and continuous improvement",
      "points": [
        "Useful signals: escaped defects found after release, cycle time, how often stories fail the Definition of Done, automated suite health and flakiness.",
        "Raise testing impediments in the retrospective: unstable environments, missing test data, stories too large to test in the sprint.",
        "Shift left (earlier reviews, examples, automation) and shift right (monitoring, feature flags, canary releases) both belong to agile quality."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Acceptance criteria",
      "code": "Feature: Free delivery threshold\n\n  Rule: Orders of 50.00 or more get free standard delivery\n\n  Scenario: Order exactly at the threshold\n    Given a basket worth 50.00\n    When the customer chooses standard delivery\n    Then the delivery cost is 0.00\n\n  Scenario: Order just below the threshold\n    Given a basket worth 49.99\n    When the customer chooses standard delivery\n    Then the delivery cost is 4.95\n\n  Scenario: Express delivery is never free\n    Given a basket worth 120.00\n    When the customer chooses express delivery\n    Then the delivery cost is 9.95",
      "language": "gherkin"
    },
    {
      "label": "Definition of Done",
      "code": "definition_of_done:\n  - Acceptance criteria verified (automated where agreed)\n  - Code peer reviewed and merged to main\n  - Unit and component tests added; pipeline green\n  - Regression suite green; no new flaky tests\n  - Exploratory testing session completed for risky stories\n  - Accessibility checks (keyboard + automated audit) for UI changes\n  - No open critical or high defects for the story\n  - Product owner has accepted the story",
      "language": "yaml"
    },
    {
      "label": "Quadrant planner",
      "code": "type Quadrant = 'Q1' | 'Q2' | 'Q3' | 'Q4';\nconst plan: Record<Quadrant, string[]> = {\n  Q1: ['unit tests for threshold calculation'],\n  Q2: ['Given/When/Then acceptance tests for delivery cost'],\n  Q3: ['exploratory session: basket edits at checkout', 'PO demo'],\n  Q4: [],\n};\n\nconst empty = (Object.keys(plan) as Quadrant[]).filter(q => plan[q].length === 0);\nconsole.log(empty.length ? `No tests planned for: ${empty.join(', ')}` : 'All quadrants covered');\n// No tests planned for: Q4",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Testing one sprint behind",
      "wrong": "Sprint N: develop stories. Sprint N+1: testers test sprint N stories.",
      "right": "Stories are tested and automated within the same sprint;\nthe Definition of Done includes testing.",
      "explanation": "Lagging test sprints recreate waterfall: late feedback, growing defect backlogs and nothing truly \"done\"."
    },
    {
      "title": "Vague acceptance criteria",
      "wrong": "\"Delivery should be free for big orders.\"",
      "right": "Given a basket worth 50.00, when the customer chooses standard\ndelivery, then the delivery cost is 0.00 (and 49.99 -> 4.95).",
      "explanation": "Concrete examples with boundaries remove ambiguity and become automated tests directly."
    },
    {
      "title": "Tester excluded from refinement",
      "wrong": "Stories arrive in the sprint with criteria written by PO and dev only.",
      "right": "Three amigos session per story: PO, developer and tester agree\nexamples, edge cases and open questions before development.",
      "explanation": "Testers bring questions about edge cases and testability that are cheap to answer before coding."
    },
    {
      "title": "Quality as the tester’s job only",
      "wrong": "\"QA will catch it.\"",
      "right": "Developers write unit and component tests, the team pairs on\nautomation, testers coach and explore.",
      "explanation": "In agile teams quality is a whole-team responsibility; a single gatekeeper becomes a bottleneck."
    }
  ];

  challenge: Challenge = {
    "title": "Is the story done?",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write checkDone(story, dod). story is { id, checks: Record<string, boolean>, openDefects: { severity: \"critical\" | \"high\" | \"medium\" | \"low\" }[] }. dod is a list of check names that must be true. A story is done when every DoD check is present and true AND there are no open critical or high defects. Return { id, done, missing } where missing lists unmet DoD items plus \"open critical/high defects: N\" when applicable.",
    "hints": [
      "A check that is absent counts as not met.",
      "Count critical and high defects together.",
      "done = missing.length === 0."
    ],
    "starterCode": "interface Story { id: string; checks: Record<string, boolean>; openDefects: { severity: 'critical' | 'high' | 'medium' | 'low' }[] }\n\nfunction checkDone(story: Story, dod: string[]) {\n  return { id: story.id, done: false, missing: [] as string[] }; // TODO\n}",
    "solution": "interface Story { id: string; checks: Record<string, boolean>; openDefects: { severity: 'critical' | 'high' | 'medium' | 'low' }[] }\n\nfunction checkDone(story: Story, dod: string[]) {\n  const missing = dod.filter(item => story.checks[item] !== true);\n  const blocking = story.openDefects.filter(d => d.severity === 'critical' || d.severity === 'high').length;\n  if (blocking) missing.push(`open critical/high defects: ${blocking}`);\n  return { id: story.id, done: missing.length === 0, missing };\n}\n\nconst dod = ['code reviewed', 'acceptance criteria verified', 'regression green', 'PO accepted'];\nconsole.log(JSON.stringify(checkDone({\n  id: 'SHOP-210',\n  checks: { 'code reviewed': true, 'acceptance criteria verified': true, 'regression green': true, 'PO accepted': true },\n  openDefects: [{ severity: 'low' }],\n}, dod)));\nconsole.log(JSON.stringify(checkDone({\n  id: 'SHOP-211',\n  checks: { 'code reviewed': true, 'acceptance criteria verified': false, 'regression green': true },\n  openDefects: [{ severity: 'high' }, { severity: 'medium' }],\n}, dod)));\n// {\"id\":\"SHOP-210\",\"done\":true,\"missing\":[]}\n// {\"id\":\"SHOP-211\",\"done\":false,\"missing\":[\"acceptance criteria verified\",\"PO accepted\",\"open critical/high defects: 1\"]}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "In the agile testing quadrants, where does exploratory testing belong?",
      "options": [
        "Q1",
        "Q2",
        "Q3",
        "Q4"
      ],
      "answer": 2,
      "explanation": "Q3 is business-facing and critiques the product: exploratory, usability and acceptance testing."
    },
    {
      "q": "Performance and security testing belong to which quadrant?",
      "options": [
        "Q1",
        "Q2",
        "Q3",
        "Q4"
      ],
      "answer": 3,
      "explanation": "Q4: technology-facing tests that critique the product, usually tool-supported."
    },
    {
      "q": "Who takes part in a \"three amigos\" conversation?",
      "options": [
        "Three testers",
        "Business (PO/BA), development and testing perspectives",
        "Three managers",
        "Customer, auditor and tester"
      ],
      "answer": 1,
      "explanation": "Three perspectives explore a story’s examples and edge cases before development."
    },
    {
      "q": "What is the Definition of Done?",
      "options": [
        "The release date",
        "A shared checklist every increment/story must meet to be considered done",
        "The list of user stories",
        "The test plan"
      ],
      "answer": 1,
      "explanation": "The DoD is the team’s common quality standard."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How does a tester work in a Scrum team?",
      "a": "By taking part in every event: refinement (questions, risks, testability, examples), planning (test tasks and estimates), the sprint itself (pairing with developers, testing stories as soon as they are ready, exploratory sessions, automating regression checks), the review (demonstrating tested behaviour) and the retrospective (raising quality impediments). Quality is shared; the tester acts as quality coach and critical questioner."
    },
    {
      "q": "Explain the agile testing quadrants.",
      "a": "Brian Marick’s model classifies tests by whether they are technology-facing or business-facing and whether they support the team or critique the product. Q1: unit and component tests. Q2: functional and story tests, examples. Q3: exploratory, usability, UAT and demos. Q4: performance, security and other non-functional tests. Teams use it to plan a balanced mix of testing, not as a sequence."
    },
    {
      "q": "What makes good acceptance criteria?",
      "a": "They are concrete, testable examples agreed by the three amigos before development, covering the main rule, boundaries and important negative cases, ideally in Given/When/Then form so they can be automated. They describe behaviour, not UI clicks, and open questions are resolved before the story starts."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Agile testing = whole-team quality inside every sprint, guided by the quadrants, a testing-aware DoD and example-based acceptance criteria.",
    "mustKnow": [
      "Test within the sprint, not one sprint behind.",
      "Quadrants: Q1 unit, Q2 functional/examples, Q3 exploratory/UAT, Q4 non-functional.",
      "Definition of Done applies to every story and includes testing.",
      "Three amigos: business, development, testing.",
      "Given/When/Then examples with boundaries.",
      "Shift left and shift right."
    ],
    "interviewFocus": [
      "Your role as a tester in Scrum events.",
      "Explain the agile testing quadrants.",
      "Write acceptance criteria for a story."
    ]
  };
}
