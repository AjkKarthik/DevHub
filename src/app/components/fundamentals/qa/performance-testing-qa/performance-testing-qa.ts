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
  selector: 'app-qa-performance-testing-qa',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './performance-testing-qa.html',
  styleUrl: './performance-testing-qa.scss'
})
export class QaPerformanceTestingQa {
  readingTime = 19;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-performance-testing-qa';
  nextRoute = '/qa/security-testing-qa';
  nextLabel = "Security Testing Basics for QA";

  prerequisites: Prerequisite[] = [
    {
      "label": "API Testing for QA",
      "route": "/qa/api-testing-qa"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Load test",
      "type": "keyword",
      "desc": "Expected peak load; does it meet response time and error targets?"
    },
    {
      "name": "Stress test",
      "type": "keyword",
      "desc": "Increase load beyond peak to find the breaking point and failure behaviour"
    },
    {
      "name": "Spike test",
      "type": "keyword",
      "desc": "Sudden jump in load; does the system cope and recover?"
    },
    {
      "name": "Soak (endurance) test",
      "type": "keyword",
      "desc": "Normal load for hours; finds leaks and slow degradation"
    },
    {
      "name": "p95 / p99",
      "type": "keyword",
      "desc": "95% / 99% of requests were at or below this response time"
    },
    {
      "name": "Throughput",
      "type": "keyword",
      "desc": "Requests or transactions completed per second"
    },
    {
      "name": "Think time",
      "type": "keyword",
      "desc": "Pause between user actions in a realistic scenario"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "Test types by goal",
      "points": [
        "Load test: simulate the expected peak (for example Black Friday traffic) and check response times, throughput and error rate against targets.",
        "Stress test: keep increasing load past the expected peak to find the breaking point, which resource fails first, and whether the system fails gracefully and recovers.",
        "Spike test: jump suddenly from low to very high load, as after a marketing e-mail, to check autoscaling and queues.",
        "Soak or endurance test: hold normal load for hours to expose memory leaks, connection pool exhaustion, growing queues and log or disk growth.",
        "Smaller variants: a quick baseline or smoke performance test on each build catches large regressions early."
      ]
    },
    {
      "heading": "Workload model",
      "points": [
        "Base the model on production analytics: which journeys users perform and in what mix (for example 60% browse, 25% search, 10% add to cart, 5% checkout).",
        "Define the arrival rate (requests or new users per second) or concurrent virtual users, ramp-up, steady state and ramp-down.",
        "Use realistic think time, unique test data (different users, products, search terms) and production-like data volume.",
        "Test in an environment as close to production as possible, and isolate it so other teams’ traffic does not distort results."
      ]
    },
    {
      "heading": "Reading results",
      "points": [
        "Use percentiles: p50 (median) shows the typical experience, p95 and p99 show the slow tail that many users still hit.",
        "Look at response time, throughput and error rate together. Throughput that stops rising while response time climbs indicates saturation.",
        "Correlate with server metrics: CPU, memory, garbage collection, database query times, connection pools, queue lengths. The first resource to saturate is the bottleneck.",
        "Thresholds turn results into pass/fail, for example p95 &lt; 500 ms and error rate &lt; 1% at 200 requests per second."
      ]
    },
    {
      "heading": "Tools",
      "points": [
        "k6 (Grafana): tests written in JavaScript, runs from the command line, built-in thresholds and scenarios, easy to put in CI.",
        "Apache JMeter: mature, GUI-based test plans (thread groups, samplers, listeners), many protocols and plugins; run in non-GUI mode for real load.",
        "Others: Gatling (Scala/Java/Kotlin DSL), Locust (Python), and cloud load-testing services.",
        "Report: goal and workload, environment, results against thresholds, graphs over time, the identified bottleneck with evidence, and recommendations; retest after fixes."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "k6 load test",
      "code": "// load-test.js - run with: k6 run load-test.js\nimport http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '2m', target: 100 },  // ramp up to 100 virtual users\n    { duration: '10m', target: 100 }, // steady state\n    { duration: '1m', target: 0 },    // ramp down\n  ],\n  thresholds: {\n    http_req_duration: ['p(95)<500', 'p(99)<1500'], // ms\n    http_req_failed: ['rate<0.01'],                 // < 1% errors\n  },\n};\n\nexport default function () {\n  const res = http.get(`${__ENV.BASE_URL}/api/products?q=shirt`);\n  check(res, { 'status is 200': r => r.status === 200 });\n  sleep(Math.random() * 3 + 1); // think time 1-4 s\n}",
      "language": "typescript"
    },
    {
      "label": "Percentiles vs average",
      "code": "// 100 response times: 94 fast, 6 very slow\nconst times = [...Array(94).fill(150), ...Array(6).fill(4000)];\n\nfunction percentile(values: number[], p: number): number {\n  const sorted = [...values].sort((a, b) => a - b);\n  const rank = Math.ceil((p / 100) * sorted.length); // nearest-rank method\n  return sorted[Math.max(rank, 1) - 1];\n}\n\nconst avg = times.reduce((n, t) => n + t, 0) / times.length;\nconsole.log('average', avg, 'ms');\nconsole.log('p50', percentile(times, 50), 'ms');\nconsole.log('p95', percentile(times, 95), 'ms');\nconsole.log('p99', percentile(times, 99), 'ms');\n// average 381 ms\n// p50 150 ms\n// p95 4000 ms\n// p99 4000 ms",
      "language": "typescript"
    },
    {
      "label": "JMeter non-GUI run",
      "code": "# Build the plan in the GUI, run real load from the command line\njmeter -n -t checkout-plan.jmx \\\n  -JbaseUrl=https://staging.shop.example \\\n  -Jusers=200 -JrampUp=120 \\\n  -l results/results.jtl \\\n  -e -o results/html-report\n# -n non-GUI, -t test plan, -J properties, -l results file, -e -o HTML dashboard",
      "language": "bash"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Reporting only the average",
      "wrong": "\"Average response time 380 ms - passed.\"",
      "right": "\"p50 150 ms, p95 4000 ms, p99 4000 ms - 6% of requests take 4 s;\nfails the p95 < 500 ms target.\"",
      "explanation": "Averages hide the slow tail. Percentiles show what real users experience."
    },
    {
      "title": "No target before testing",
      "wrong": "\"Let's run 500 users and see what happens.\"",
      "right": "\"At 200 req/s the p95 must stay under 500 ms with < 1% errors;\nthen stress to find the breaking point.\"",
      "explanation": "Agreed targets make the result a decision rather than an opinion."
    },
    {
      "title": "Unrealistic scenarios",
      "wrong": "500 virtual users hammer GET /home with no think time and\nthe same user account.",
      "right": "Journey mix from analytics, think time, unique users and data,\nproduction-like data volume.",
      "explanation": "Unrealistic load hits caches and misses the database and locking problems real traffic triggers."
    },
    {
      "title": "Ignoring the load generator",
      "wrong": "One laptop generates 5,000 users; results show high latency.",
      "right": "Monitor generator CPU/network; distribute load across machines or\nuse a cloud runner.",
      "explanation": "A saturated generator produces slow results that have nothing to do with the system under test."
    }
  ];

  challenge: Challenge = {
    "title": "Threshold verdict",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write verdict(samples, thresholds). samples is an array of { ms, ok } (ok = false for errors). thresholds is { p95Ms, p99Ms, maxErrorRate }. Compute p95 and p99 with the nearest-rank method over ALL samples and the error rate (errors / total). Return { p95, p99, errorRate, passed, failures } where failures lists each breached threshold as a string.",
    "hints": [
      "Nearest rank: index = ceil(p/100 * n) - 1 in the sorted list.",
      "errorRate = errors / samples.length.",
      "Compare with strict \"less than\" for times and \"at most\" for the error rate."
    ],
    "starterCode": "interface Sample { ms: number; ok: boolean }\ninterface Thresholds { p95Ms: number; p99Ms: number; maxErrorRate: number }\n\nfunction verdict(samples: Sample[], t: Thresholds) {\n  return { p95: 0, p99: 0, errorRate: 0, passed: true, failures: [] as string[] }; // TODO\n}",
    "solution": "interface Sample { ms: number; ok: boolean }\ninterface Thresholds { p95Ms: number; p99Ms: number; maxErrorRate: number }\n\nfunction pct(sorted: number[], p: number): number {\n  return sorted[Math.max(Math.ceil((p / 100) * sorted.length), 1) - 1];\n}\n\nfunction verdict(samples: Sample[], t: Thresholds) {\n  const sorted = samples.map(s => s.ms).sort((a, b) => a - b);\n  const p95 = pct(sorted, 95), p99 = pct(sorted, 99);\n  const errorRate = samples.filter(s => !s.ok).length / samples.length;\n  const failures: string[] = [];\n  if (!(p95 < t.p95Ms)) failures.push(`p95 ${p95} ms >= ${t.p95Ms} ms`);\n  if (!(p99 < t.p99Ms)) failures.push(`p99 ${p99} ms >= ${t.p99Ms} ms`);\n  if (errorRate > t.maxErrorRate) failures.push(`error rate ${errorRate} > ${t.maxErrorRate}`);\n  return { p95, p99, errorRate, passed: failures.length === 0, failures };\n}\n\nconst samples: Sample[] = [];\nfor (let i = 1; i <= 200; i++) samples.push({ ms: i <= 190 ? 120 + i : 900 + i, ok: i % 50 !== 0 });\nconsole.log(JSON.stringify(verdict(samples, { p95Ms: 500, p99Ms: 1500, maxErrorRate: 0.01 })));\n// {\"p95\":310,\"p99\":1098,\"errorRate\":0.02,\"passed\":false,\"failures\":[\"error rate 0.02 > 0.01\"]}"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which test finds memory leaks that appear after hours of normal traffic?",
      "options": [
        "Spike test",
        "Soak (endurance) test",
        "Smoke test",
        "Stress test"
      ],
      "answer": 1,
      "explanation": "Soak tests hold normal load for a long time to reveal gradual degradation."
    },
    {
      "q": "What does \"p95 = 800 ms\" mean?",
      "options": [
        "The average is 800 ms",
        "95% of requests took 800 ms or less",
        "5% of requests took 800 ms or less",
        "The maximum is 800 ms"
      ],
      "answer": 1,
      "explanation": "The 95th percentile is the time within which 95% of requests completed."
    },
    {
      "q": "Throughput stops increasing while response times keep rising as load grows. What does this indicate?",
      "options": [
        "The test is invalid",
        "A resource is saturated — a bottleneck has been reached",
        "Caching is working",
        "Error rate is zero"
      ],
      "answer": 1,
      "explanation": "Saturation means more load only adds queueing time."
    },
    {
      "q": "How should JMeter be run for real load generation?",
      "options": [
        "In GUI mode with all listeners open",
        "In non-GUI mode (jmeter -n) with results written to a file",
        "Inside a browser",
        "Only on a developer laptop"
      ],
      "answer": 1,
      "explanation": "The GUI and live listeners consume resources; non-GUI mode is the recommended way to generate load."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What is the difference between load, stress, spike and soak testing?",
      "a": "Load testing applies the expected peak and checks targets. Stress testing pushes beyond the peak to find the breaking point and how the system fails and recovers. Spike testing applies a sudden large jump to check elasticity and recovery. Soak testing runs normal load for a long period to find leaks and gradual degradation."
    },
    {
      "q": "Why are percentiles better than averages?",
      "a": "Response times are usually skewed: most requests are fast and a few are very slow. The average mixes them and hides the slow tail, while p95 and p99 show the experience of the slowest 5% or 1% of requests — often many real users at scale. Targets and SLOs are therefore expressed as percentiles."
    },
    {
      "q": "How do you find and report a bottleneck?",
      "a": "Run a controlled ramp-up while monitoring both the client side (response times, throughput, errors) and the server side (CPU, memory, GC, database query times, connection pools, queues). Identify the first resource to saturate when throughput flattens and latency rises, gather evidence (graphs, slow queries, thread dumps), report it against the agreed targets with recommendations, and retest after the fix."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Define targets, model realistic workload, run load/stress/spike/soak tests, judge by percentiles and error rate, and report bottlenecks with evidence.",
    "mustKnow": [
      "Load, stress, spike and soak tests answer different questions.",
      "Workload model from analytics: journey mix, arrival rate, think time, data.",
      "Use p50/p95/p99, not averages.",
      "Thresholds: e.g. p95 &lt; 500 ms, errors &lt; 1%.",
      "k6 for scriptable CI tests; JMeter in non-GUI mode.",
      "Correlate client results with server metrics to find bottlenecks."
    ],
    "interviewFocus": [
      "Plan a load test for a checkout API.",
      "Explain p95 with an example.",
      "Response times rise at 300 users — what do you check?"
    ]
  };
}
