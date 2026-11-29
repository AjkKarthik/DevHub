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
  selector: 'app-qa-usability-testing',
  standalone: true,
  imports: [PageMetaComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './usability-testing.html',
  styleUrl: './usability-testing.scss'
})
export class QaUsabilityTesting {
  readingTime = 16;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
  since = "QA";
  route = 'qa-usability-testing';
  nextRoute = '/qa/accessibility-testing';
  nextLabel = "Accessibility Testing for QA";

  quickRef: QuickRefItem[] = [
    {
      "name": "Usability (ISO 9241-11)",
      "type": "keyword",
      "desc": "Effectiveness, efficiency and satisfaction for specified users, goals and context"
    },
    {
      "name": "Moderated study",
      "type": "keyword",
      "desc": "Facilitator present (in person or remote) to observe and ask follow-ups"
    },
    {
      "name": "Unmoderated study",
      "type": "keyword",
      "desc": "Participants complete tasks alone with a tool recording screen and answers"
    },
    {
      "name": "Think-aloud protocol",
      "type": "keyword",
      "desc": "Participants verbalise thoughts while doing tasks"
    },
    {
      "name": "Heuristic evaluation",
      "type": "keyword",
      "desc": "Experts review the UI against principles such as Nielsen’s 10"
    },
    {
      "name": "SUS",
      "type": "keyword",
      "desc": "10-item questionnaire scored 0-100; about 68 is average"
    },
    {
      "name": "Task success rate",
      "type": "keyword",
      "desc": "Share of participants who completed the task"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "What usability means",
      "points": [
        "ISO 9241-11 defines usability as the extent to which a product can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use.",
        "Effectiveness: can users complete the task (task success, error rate)? Efficiency: how much effort does it take (time on task, clicks)? Satisfaction: how do they feel about it (questionnaires such as SUS)?",
        "Usability is related to but different from accessibility: an accessible product can still be confusing, and a usable product can still exclude people who use assistive technology.",
        "QA engineers often run lightweight usability checks and heuristic reviews, and support UX researchers in formal studies."
      ]
    },
    {
      "heading": "Running a study",
      "points": [
        "Define goals and realistic tasks written as scenarios, not instructions: \"You want to change your delivery address for an order you placed yesterday.\"",
        "Recruit participants who match the target users. Jakob Nielsen’s often-quoted guidance is that about five users per round reveal most problems for a given user group, so several small rounds beat one large one.",
        "Moderated sessions allow follow-up questions; unmoderated remote studies scale to more participants at lower cost but you cannot probe confusion.",
        "Use think-aloud: ask participants to say what they are looking for and thinking. Stay neutral and avoid rescuing them unless they are completely stuck.",
        "Record task success, time on task, errors, and observed problems with severity, then give a post-test questionnaire."
      ]
    },
    {
      "heading": "Heuristic evaluation",
      "points": [
        "Nielsen’s 10 usability heuristics include visibility of system status, match between system and real world, user control and freedom, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency, aesthetic and minimalist design, helping users recover from errors, and help and documentation.",
        "Several evaluators review the UI independently, note violations with a severity, and then merge findings. It is cheap and fast but finds expert-predicted problems, not what real users struggle with.",
        "Good QA practice: run a heuristic pass on new screens early, then confirm important issues with real users."
      ]
    },
    {
      "heading": "Scoring SUS",
      "points": [
        "The System Usability Scale (John Brooke, 1986) has 10 statements answered from 1 (strongly disagree) to 5 (strongly agree). Odd items are positive, even items are negative.",
        "Scoring: for odd items subtract 1 from the answer; for even items subtract the answer from 5. Sum the ten contributions (0-40) and multiply by 2.5 to get 0-100.",
        "Published benchmarks put the average around 68. Compare against your own previous releases rather than treating the number as a grade."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "SUS scoring",
      "code": "// answers: ten values 1..5 in questionnaire order\nfunction susScore(answers: number[]): number {\n  if (answers.length !== 10) throw new Error('SUS needs 10 answers');\n  const sum = answers.reduce((n, a, i) => n + (i % 2 === 0 ? a - 1 : 5 - a), 0);\n  return sum * 2.5;\n}\n\nconsole.log(susScore([4, 2, 4, 1, 5, 2, 4, 2, 4, 2])); // 80\nconsole.log(susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3])); // 50\nconsole.log(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])); // 100",
      "language": "typescript"
    },
    {
      "label": "Study plan",
      "code": "study: Change delivery address\ngoal: Can existing customers change the delivery address of an open order?\nparticipants: 5 existing customers, at least 2 mobile-first\nmethod: moderated remote, think-aloud, 30 minutes each\ntasks:\n  - id: T1\n    scenario: >\n      You ordered a jacket yesterday and have just moved.\n      Make sure it arrives at your new address.\n    success: new address saved on the order before dispatch\n  - id: T2\n    scenario: Find out when the jacket will arrive.\n    success: participant states the delivery date shown\nmetrics: [task success, time on task, errors, SUS]\nseverity_scale: [critical, serious, minor, cosmetic]",
      "language": "yaml"
    },
    {
      "label": "Task metrics",
      "code": "interface Attempt { participant: string; task: string; success: boolean; seconds: number }\n\nconst attempts: Attempt[] = [\n  { participant: 'P1', task: 'T1', success: true, seconds: 95 },\n  { participant: 'P2', task: 'T1', success: false, seconds: 240 },\n  { participant: 'P3', task: 'T1', success: true, seconds: 70 },\n  { participant: 'P4', task: 'T1', success: true, seconds: 130 },\n  { participant: 'P5', task: 'T1', success: true, seconds: 85 },\n];\n\nconst done = attempts.filter(a => a.success);\nconst successRate = done.length / attempts.length;\nconst times = done.map(a => a.seconds).sort((a, b) => a - b);\nconst median = times.length % 2 ? times[(times.length - 1) / 2] : (times[times.length / 2 - 1] + times[times.length / 2]) / 2;\nconsole.log(`success ${successRate * 100}%, median time (successful) ${median}s`);\n// success 80%, median time (successful) 90s",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Leading the participant",
      "wrong": "\"Now click Settings and then Addresses.\"",
      "right": "\"You have just moved. Make sure your order reaches your new home.\"",
      "explanation": "Instructions turn a usability test into a guided tour. Scenarios reveal whether users can find the path themselves."
    },
    {
      "title": "Reading SUS as a percentage",
      "wrong": "SUS = 68 -> \"the app is 68% usable\"",
      "right": "SUS = 68 -> about average; track the score across releases and\ninvestigate the items that scored worst.",
      "explanation": "SUS is a 0-100 scale, not a percentage of usability. Use it to compare designs and releases."
    },
    {
      "title": "Testing with the team instead of users",
      "wrong": "Usability check: three developers and the product owner try the new flow.",
      "right": "Recruit 5 people from the target user group per round; use internal\nreviews only for heuristic evaluation.",
      "explanation": "People who built the product know where everything is. Real users expose the problems you cannot see."
    },
    {
      "title": "Reporting opinions instead of evidence",
      "wrong": "\"Users didn't like the checkout.\"",
      "right": "\"3 of 5 participants did not find the promo code field (T3), median\ntime 3 m 10 s vs 1 m target; severity: serious.\"",
      "explanation": "Findings need the task, how many users were affected, measures and a severity so the team can prioritise."
    }
  ];

  challenge: Challenge = {
    "title": "Average SUS with validation",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write averageSus(responses). Each response is an array of answers. Skip any response that does not have exactly 10 integers between 1 and 5 and report how many were skipped. Return { average, count, skipped } where average is the mean SUS score rounded to one decimal place (0 if no valid responses).",
    "hints": [
      "Odd items (index 0, 2, ...) contribute answer - 1; even items contribute 5 - answer.",
      "Validate with Number.isInteger and a range check.",
      "Multiply the sum by 2.5."
    ],
    "starterCode": "function averageSus(responses: number[][]): { average: number; count: number; skipped: number } {\n  return { average: 0, count: 0, skipped: 0 }; // TODO\n}",
    "solution": "function sus(a: number[]): number {\n  return a.reduce((n, v, i) => n + (i % 2 === 0 ? v - 1 : 5 - v), 0) * 2.5;\n}\n\nfunction averageSus(responses: number[][]): { average: number; count: number; skipped: number } {\n  const valid = responses.filter(r => r.length === 10 && r.every(v => Number.isInteger(v) && v >= 1 && v <= 5));\n  const scores = valid.map(sus);\n  const average = scores.length ? Math.round(scores.reduce((n, s) => n + s, 0) / scores.length * 10) / 10 : 0;\n  return { average, count: valid.length, skipped: responses.length - valid.length };\n}\n\nconsole.log(JSON.stringify(averageSus([\n  [4, 2, 4, 1, 5, 2, 4, 2, 4, 2],\n  [3, 3, 4, 2, 4, 2, 3, 3, 4, 2],\n  [5, 1, 5, 1, 5, 1, 5, 1],\n  [4, 2, 4, 2, 4, 6, 4, 2, 4, 2],\n])));\n// {\"average\":72.5,\"count\":2,\"skipped\":2}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which three components make up usability in ISO 9241-11?",
      "options": [
        "Speed, security, reliability",
        "Effectiveness, efficiency, satisfaction",
        "Learnability, memorability, errors",
        "Accessibility, performance, compatibility"
      ],
      "answer": 1,
      "explanation": "ISO 9241-11 defines usability through effectiveness, efficiency and satisfaction in a context of use."
    },
    {
      "q": "What is the think-aloud protocol?",
      "options": [
        "The facilitator explains each step",
        "Participants say what they are thinking while doing tasks",
        "A post-test interview",
        "Reading the requirements aloud"
      ],
      "answer": 1,
      "explanation": "Verbalising thoughts reveals expectations and confusion as they happen."
    },
    {
      "q": "A participant answers 3 to every SUS item. What is the score?",
      "options": [
        "30",
        "50",
        "60",
        "75"
      ],
      "answer": 1,
      "explanation": "Each item contributes 2 (odd: 3-1, even: 5-3); 10 x 2 = 20; 20 x 2.5 = 50."
    },
    {
      "q": "What is a limitation of heuristic evaluation?",
      "options": [
        "It needs hundreds of users",
        "It finds expert-predicted problems, not necessarily what real users struggle with",
        "It cannot be done before launch",
        "It only works for mobile apps"
      ],
      "answer": 1,
      "explanation": "Heuristic evaluation is fast and cheap but should be confirmed with real users."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "How would you plan a small usability test?",
      "a": "Define the goal and the target users, write three to five realistic scenario tasks with clear success criteria, recruit about five representative participants, and run moderated think-aloud sessions. Record task success, time on task, errors and observed problems, give a SUS questionnaire, then report findings with severity and evidence. Repeat with another small round after fixes."
    },
    {
      "q": "What is the difference between usability testing and UAT?",
      "a": "User acceptance testing checks that the system meets business requirements and is acceptable to the customer before release. Usability testing checks how easily real users can achieve their goals and where they struggle. A system can pass UAT — every required function exists — and still be hard to use."
    },
    {
      "q": "How do you score the System Usability Scale?",
      "a": "For the five odd-numbered (positive) items subtract 1 from the answer; for the five even-numbered (negative) items subtract the answer from 5. Add the ten contributions (0-40) and multiply by 2.5 to get a 0-100 score. About 68 is commonly cited as average; the score is not a percentage."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Usability = effectiveness, efficiency and satisfaction for real users doing real tasks; measure with task success, time and SUS.",
    "mustKnow": [
      "ISO 9241-11: effectiveness, efficiency, satisfaction in a context of use.",
      "Write scenario tasks, not click instructions.",
      "Moderated vs unmoderated studies; think-aloud protocol.",
      "Nielsen’s 10 heuristics for expert reviews.",
      "SUS: odd items answer-1, even items 5-answer, sum x 2.5; ~68 average.",
      "Small rounds of about five users per user group."
    ],
    "interviewFocus": [
      "Plan a usability test for a feature.",
      "Calculate a SUS score.",
      "Usability vs accessibility vs UAT."
    ]
  };
}
