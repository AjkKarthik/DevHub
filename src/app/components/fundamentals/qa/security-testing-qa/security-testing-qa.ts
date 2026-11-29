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
  selector: 'app-qa-security-testing-qa',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './security-testing-qa.html',
  styleUrl: './security-testing-qa.scss'
})
export class QaSecurityTestingQa {
  readingTime = 18;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-security-testing-qa';
  nextRoute = '/qa/agile-testing';
  nextLabel = "Agile & Scrum Testing";

  prerequisites: Prerequisite[] = [
    {
      "label": "API Testing for QA",
      "route": "/qa/api-testing-qa"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "OWASP Top 10",
      "type": "keyword",
      "desc": "Most critical web application security risks, maintained by OWASP"
    },
    {
      "name": "Broken access control",
      "type": "keyword",
      "desc": "Users can act outside their permissions; ranked #1 by OWASP"
    },
    {
      "name": "IDOR",
      "type": "keyword",
      "desc": "Insecure direct object reference: changing an id exposes another user’s data"
    },
    {
      "name": "Injection",
      "type": "keyword",
      "desc": "Untrusted input interpreted as code or query (SQL, OS command, LDAP)"
    },
    {
      "name": "XSS",
      "type": "keyword",
      "desc": "Cross-site scripting: attacker script runs in another user’s browser"
    },
    {
      "name": "DAST",
      "type": "keyword",
      "desc": "Dynamic testing of the running application, e.g. OWASP ZAP"
    },
    {
      "name": "SAST / SCA",
      "type": "keyword",
      "desc": "Static code analysis / dependency vulnerability scanning"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "OWASP Top 10 for testers",
      "points": [
        "The OWASP Top 10 is an awareness document listing the most critical web application security risks. Broken access control has been ranked first since the 2021 edition.",
        "Risks a functional tester can check directly: access control, authentication and session handling, input handling (injection and XSS), security misconfiguration (verbose errors, default accounts, missing headers) and sensitive data exposure.",
        "Risks mostly handled by other practices: vulnerable dependencies (SCA tools such as Dependabot or OWASP Dependency-Check), insecure design (threat modelling) and logging and monitoring.",
        "Use the OWASP Web Security Testing Guide (WSTG) and the ASVS as checklists for deeper work."
      ]
    },
    {
      "heading": "Access control checks",
      "points": [
        "Horizontal: user A requests user B’s resource by changing an id in the URL or body (IDOR). Expected: 403 or 404, never the data.",
        "Vertical: a normal user calls an admin endpoint or performs an admin action. Expected: 403.",
        "Unauthenticated: the same request without a token or with an expired one. Expected: 401.",
        "Check every method, not only GET: PUT, PATCH and DELETE on someone else’s resource are often forgotten.",
        "Test the API directly — a hidden button or disabled field in the UI protects nothing."
      ]
    },
    {
      "heading": "Input handling",
      "points": [
        "Try characters with special meaning: quotes and SQL fragments (' OR 1=1 --), HTML and script tags, template syntax, path traversal (../../etc/passwd), very long input and unexpected types.",
        "Expected behaviour: input rejected or safely encoded, no database errors or stack traces in responses, and script text displayed as text rather than executed.",
        "Check where input is reflected later — profile names shown to admins, CSV exports opened in spreadsheets (formula injection), e-mail templates.",
        "Error messages should be generic to users and detailed only in server logs."
      ]
    },
    {
      "heading": "Automated scanning and reporting",
      "points": [
        "OWASP ZAP (now maintained under the ZAP project) is a free DAST tool. The baseline scan spiders the site and runs passive checks only, so it is safe for CI on test environments; full scans include active attacks.",
        "Combine DAST with SAST and dependency scanning in the pipeline; treat findings like defects with severity, owner and due date.",
        "Report vulnerabilities privately (not in public channels), include exact reproduction steps and impact, and follow your organisation’s security disclosure process."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "IDOR check (Playwright)",
      "code": "import { test, expect } from '@playwright/test';\n\ntest('a customer cannot read another customer’s order', async ({ playwright }) => {\n  const alice = await playwright.request.newContext({\n    baseURL: process.env.BASE_URL,\n    extraHTTPHeaders: { Authorization: `Bearer ${process.env.ALICE_TOKEN}` },\n  });\n  const bobOrderId = process.env.BOB_ORDER_ID;\n\n  const read = await alice.get(`/api/orders/${bobOrderId}`);\n  expect([403, 404]).toContain(read.status());\n\n  const cancel = await alice.delete(`/api/orders/${bobOrderId}`);\n  expect([403, 404]).toContain(cancel.status());\n});\n\ntest('no token means 401', async ({ playwright }) => {\n  const anon = await playwright.request.newContext({ baseURL: process.env.BASE_URL });\n  expect((await anon.get('/api/orders')).status()).toBe(401);\n});",
      "language": "typescript"
    },
    {
      "label": "ZAP baseline in CI",
      "code": "# Passive baseline scan against a test environment (safe for CI)\ndocker run --rm -v \"$(pwd)\":/zap/wrk:rw -t ghcr.io/zaproxy/zaproxy:stable \\\n  zap-baseline.py -t https://staging.shop.example \\\n  -r zap-report.html \\\n  -c zap-rules.conf\n# Exit code is non-zero on FAIL-level alerts; tune rule levels in zap-rules.conf",
      "language": "bash"
    },
    {
      "label": "Hostile input set",
      "code": "const payloads = [\n  \"' OR '1'='1\",                       // SQL injection probe\n  '<script>alert(1)</script>',         // reflected / stored XSS probe\n  '\"><img src=x onerror=alert(1)>',    // attribute-breaking XSS probe\n  '../../../../etc/passwd',            // path traversal\n  '=HYPERLINK(\"http://evil.example\")', // spreadsheet formula injection\n  'A'.repeat(10_000),                  // oversized input\n];\n\n// What you expect from a safe application for each:\nfor (const p of payloads) {\n  console.log(p.slice(0, 32).padEnd(34), '-> rejected or safely encoded, no stack trace');\n}",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Testing access control only through the UI",
      "wrong": "\"The Delete button is hidden for normal users - access control passed.\"",
      "right": "Call DELETE /api/users/42 with a normal user’s token and expect 403.",
      "explanation": "Attackers call APIs directly. UI hiding is convenience, not enforcement."
    },
    {
      "title": "Only checking GET for IDOR",
      "wrong": "GET /api/orders/{otherId} -> 404. Done.",
      "right": "GET, PUT, PATCH and DELETE on another user’s order all return 403/404,\nand no data changed.",
      "explanation": "Write endpoints are often protected less carefully than reads, and the impact is larger."
    },
    {
      "title": "Active scanning production",
      "wrong": "Full active ZAP scan run against the live site from a laptop.",
      "right": "Baseline (passive) scans in CI on test environments; active scans\non dedicated environments with approval.",
      "explanation": "Active scans submit attack payloads, can corrupt data and trigger incident response. Always have authorisation."
    },
    {
      "title": "Posting vulnerabilities publicly",
      "wrong": "Security bug described in a public channel with a working exploit.",
      "right": "Private ticket in the restricted security project, severity, steps,\nimpact; notify the security contact.",
      "explanation": "Vulnerability details are sensitive until fixed. Follow the responsible disclosure process."
    }
  ];

  challenge: Challenge = {
    "title": "Access-control matrix",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "You ran requests as different users. Write findViolations(results). Each result is { user, role: \"customer\" | \"admin\" | \"anonymous\", method, path, ownerOfResource: string | null, status }. Rules: anonymous must get 401; a customer accessing a resource whose owner is someone else must get 403 or 404; a customer calling any path starting with \"/api/admin\" must get 403; admins are always allowed. Return a list of \"METHOD path as user: got status\" for every violation.",
    "hints": [
      "Handle roles in order: anonymous, admin, customer.",
      "Ownership violation: ownerOfResource !== null && ownerOfResource !== user.",
      "Treat status < 400 as access granted."
    ],
    "starterCode": "interface Result { user: string; role: 'customer' | 'admin' | 'anonymous'; method: string; path: string; ownerOfResource: string | null; status: number }\n\nfunction findViolations(results: Result[]): string[] {\n  return []; // TODO\n}",
    "solution": "interface Result { user: string; role: 'customer' | 'admin' | 'anonymous'; method: string; path: string; ownerOfResource: string | null; status: number }\n\nfunction findViolations(results: Result[]): string[] {\n  const bad = (r: Result) => `${r.method} ${r.path} as ${r.user}: got ${r.status}`;\n  return results.filter(r => {\n    if (r.role === 'anonymous') return r.status !== 401;\n    if (r.role === 'admin') return false;\n    if (r.path.startsWith('/api/admin')) return r.status !== 403;\n    if (r.ownerOfResource !== null && r.ownerOfResource !== r.user) return ![403, 404].includes(r.status);\n    return false;\n  }).map(bad);\n}\n\nconsole.log(findViolations([\n  { user: 'alice', role: 'customer', method: 'GET', path: '/api/orders/7', ownerOfResource: 'alice', status: 200 },\n  { user: 'alice', role: 'customer', method: 'GET', path: '/api/orders/9', ownerOfResource: 'bob', status: 404 },\n  { user: 'alice', role: 'customer', method: 'DELETE', path: '/api/orders/9', ownerOfResource: 'bob', status: 204 },\n  { user: 'alice', role: 'customer', method: 'GET', path: '/api/admin/users', ownerOfResource: null, status: 200 },\n  { user: '-', role: 'anonymous', method: 'GET', path: '/api/orders', ownerOfResource: null, status: 200 },\n  { user: 'root', role: 'admin', method: 'GET', path: '/api/admin/users', ownerOfResource: null, status: 200 },\n]).join('\\n'));\n// DELETE /api/orders/9 as alice: got 204\n// GET /api/admin/users as alice: got 200\n// GET /api/orders as -: got 200"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which risk does OWASP rank first in its Top 10 (2021 and later)?",
      "options": [
        "Injection",
        "Broken access control",
        "XSS",
        "Security logging failures"
      ],
      "answer": 1,
      "explanation": "Broken access control moved to the top in the 2021 edition."
    },
    {
      "q": "User A changes /api/invoices/101 to /api/invoices/102 and sees user B’s invoice. What is this?",
      "options": [
        "XSS",
        "IDOR / broken access control",
        "CSRF",
        "Denial of service"
      ],
      "answer": 1,
      "explanation": "An insecure direct object reference lets a user reach objects they do not own."
    },
    {
      "q": "What does a ZAP baseline scan do?",
      "options": [
        "Active attacks against every parameter",
        "Spiders the site and runs passive checks, suitable for CI on test environments",
        "Scans source code",
        "Load tests the site"
      ],
      "answer": 1,
      "explanation": "The baseline scan is passive; full scans include active attacks."
    },
    {
      "q": "An input field shows a SQL error message when you enter a single quote. What should you do?",
      "options": [
        "Ignore it, the page still works",
        "Report it as a likely injection weakness and information disclosure",
        "Try to delete the database to prove it",
        "Post it publicly"
      ],
      "answer": 1,
      "explanation": "Unhandled SQL errors indicate unsafe query building and leak internals; report privately with steps."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What security checks can a QA engineer include in normal testing?",
      "a": "Access control (other user’s ids, admin endpoints, missing or expired tokens, every HTTP method), authentication and session behaviour (logout invalidates the session, lockout or rate limiting, password reset links expire), input handling with hostile payloads, error messages that leak no internals, security headers and cookie flags, and that sensitive data is not exposed in responses, URLs or logs. Plus a ZAP baseline scan in CI."
    },
    {
      "q": "What is the difference between SAST, DAST and SCA?",
      "a": "SAST analyses source code without running it and finds issues such as unsafe query building early. DAST tests the running application from outside, like an attacker, for example with OWASP ZAP. SCA scans third-party dependencies for known vulnerabilities. They find different issues and are usually combined in the pipeline."
    },
    {
      "q": "How do you report a security vulnerability you found?",
      "a": "Privately, through the organisation’s security process: a restricted ticket or the security team’s contact, not public channels. Include the affected endpoint and environment, exact reproduction steps, impact, evidence (requests and responses with secrets redacted) and a suggested severity. Do not exploit it further than needed to demonstrate it."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Testers find real security bugs by checking access control, input handling and error exposure, plus passive DAST scans — always authorised and reported privately.",
    "mustKnow": [
      "Broken access control is OWASP’s top risk.",
      "IDOR: change ids; test GET, PUT, PATCH and DELETE.",
      "401 for no auth, 403 for not allowed.",
      "Hostile input: quotes, script tags, path traversal, oversized input.",
      "ZAP baseline = passive scan, safe for CI on test environments.",
      "Authorisation first; private, responsible reporting."
    ],
    "interviewFocus": [
      "How do you test for IDOR?",
      "SAST vs DAST vs SCA.",
      "Security checks you add to functional testing."
    ]
  };
}
