module.exports = {
  slug: 'security-testing-qa',
  subtitle: 'Testers do not need to be penetration testers to find serious security bugs. Learn the OWASP Top 10 from a tester’s point of view, check access control and input handling in everyday test cases, run a ZAP baseline scan in CI, and report vulnerabilities responsibly.',
  readingTime: 18,
  prerequisites: [{ label: 'API Testing for QA', route: '/qa/api-testing-qa' }],
  apis: ['OWASP Top 10', 'Broken access control', 'IDOR', 'Injection', 'XSS', 'OWASP ZAP', 'DAST'],
  tip: 'Add one security question to every feature you test: "What happens if a different user, or no user, sends exactly this request?" Swapping an id or dropping a token finds broken access control — the top OWASP risk — with no special tools.',
  gotchas: [
    'Only test systems you are authorised to test; scanners can modify data and trigger alerts.',
    'Run active scans against test environments, never against production without explicit approval.',
    'Hiding a button in the UI is not access control — always test the API directly.',
  ],
  quickRef: [
    { name: 'OWASP Top 10', type: 'keyword', desc: 'Most critical web application security risks, maintained by OWASP' },
    { name: 'Broken access control', type: 'keyword', desc: 'Users can act outside their permissions; ranked #1 by OWASP' },
    { name: 'IDOR', type: 'keyword', desc: 'Insecure direct object reference: changing an id exposes another user’s data' },
    { name: 'Injection', type: 'keyword', desc: 'Untrusted input interpreted as code or query (SQL, OS command, LDAP)' },
    { name: 'XSS', type: 'keyword', desc: 'Cross-site scripting: attacker script runs in another user’s browser' },
    { name: 'DAST', type: 'keyword', desc: 'Dynamic testing of the running application, e.g. OWASP ZAP' },
    { name: 'SAST / SCA', type: 'keyword', desc: 'Static code analysis / dependency vulnerability scanning' },
  ],
  theory: [
    { heading: 'OWASP Top 10 for testers', points: [
      'The OWASP Top 10 is an awareness document listing the most critical web application security risks. Broken access control has been ranked first since the 2021 edition.',
      'Risks a functional tester can check directly: access control, authentication and session handling, input handling (injection and XSS), security misconfiguration (verbose errors, default accounts, missing headers) and sensitive data exposure.',
      'Risks mostly handled by other practices: vulnerable dependencies (SCA tools such as Dependabot or OWASP Dependency-Check), insecure design (threat modelling) and logging and monitoring.',
      'Use the OWASP Web Security Testing Guide (WSTG) and the ASVS as checklists for deeper work.',
    ] },
    { heading: 'Access control checks', points: [
      'Horizontal: user A requests user B’s resource by changing an id in the URL or body (IDOR). Expected: 403 or 404, never the data.',
      'Vertical: a normal user calls an admin endpoint or performs an admin action. Expected: 403.',
      'Unauthenticated: the same request without a token or with an expired one. Expected: 401.',
      'Check every method, not only GET: PUT, PATCH and DELETE on someone else’s resource are often forgotten.',
      'Test the API directly — a hidden button or disabled field in the UI protects nothing.',
    ] },
    { heading: 'Input handling', points: [
      'Try characters with special meaning: quotes and SQL fragments (\' OR 1=1 --), HTML and script tags, template syntax, path traversal (../../etc/passwd), very long input and unexpected types.',
      'Expected behaviour: input rejected or safely encoded, no database errors or stack traces in responses, and script text displayed as text rather than executed.',
      'Check where input is reflected later — profile names shown to admins, CSV exports opened in spreadsheets (formula injection), e-mail templates.',
      'Error messages should be generic to users and detailed only in server logs.',
    ] },
    { heading: 'Automated scanning and reporting', points: [
      'OWASP ZAP (now maintained under the ZAP project) is a free DAST tool. The baseline scan spiders the site and runs passive checks only, so it is safe for CI on test environments; full scans include active attacks.',
      'Combine DAST with SAST and dependency scanning in the pipeline; treat findings like defects with severity, owner and due date.',
      'Report vulnerabilities privately (not in public channels), include exact reproduction steps and impact, and follow your organisation’s security disclosure process.',
    ] },
  ],
  codeTabs: [
    { label: 'IDOR check (Playwright)', language: 'typescript', run: false, code: `import { test, expect } from '@playwright/test';

test('a customer cannot read another customer’s order', async ({ playwright }) => {
  const alice = await playwright.request.newContext({
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: { Authorization: \`Bearer \${process.env.ALICE_TOKEN}\` },
  });
  const bobOrderId = process.env.BOB_ORDER_ID;

  const read = await alice.get(\`/api/orders/\${bobOrderId}\`);
  expect([403, 404]).toContain(read.status());

  const cancel = await alice.delete(\`/api/orders/\${bobOrderId}\`);
  expect([403, 404]).toContain(cancel.status());
});

test('no token means 401', async ({ playwright }) => {
  const anon = await playwright.request.newContext({ baseURL: process.env.BASE_URL });
  expect((await anon.get('/api/orders')).status()).toBe(401);
});` },
    { label: 'ZAP baseline in CI', language: 'bash', code: `# Passive baseline scan against a test environment (safe for CI)
docker run --rm -v "$(pwd)":/zap/wrk:rw -t ghcr.io/zaproxy/zaproxy:stable \\
  zap-baseline.py -t https://staging.shop.example \\
  -r zap-report.html \\
  -c zap-rules.conf
# Exit code is non-zero on FAIL-level alerts; tune rule levels in zap-rules.conf` },
    { label: 'Hostile input set', language: 'typescript', code: `const payloads = [
  "' OR '1'='1",                       // SQL injection probe
  '<script>alert(1)</script>',         // reflected / stored XSS probe
  '"><img src=x onerror=alert(1)>',    // attribute-breaking XSS probe
  '../../../../etc/passwd',            // path traversal
  '=HYPERLINK("http://evil.example")', // spreadsheet formula injection
  'A'.repeat(10_000),                  // oversized input
];

// What you expect from a safe application for each:
for (const p of payloads) {
  console.log(p.slice(0, 32).padEnd(34), '-> rejected or safely encoded, no stack trace');
}` },
  ],
  mistakes: [
    { title: 'Testing access control only through the UI', wrong: `"The Delete button is hidden for normal users - access control passed."`, right: `Call DELETE /api/users/42 with a normal user’s token and expect 403.`, explanation: 'Attackers call APIs directly. UI hiding is convenience, not enforcement.' },
    { title: 'Only checking GET for IDOR', wrong: `GET /api/orders/{otherId} -> 404. Done.`, right: `GET, PUT, PATCH and DELETE on another user’s order all return 403/404,
and no data changed.`, explanation: 'Write endpoints are often protected less carefully than reads, and the impact is larger.' },
    { title: 'Active scanning production', wrong: `Full active ZAP scan run against the live site from a laptop.`, right: `Baseline (passive) scans in CI on test environments; active scans
on dedicated environments with approval.`, explanation: 'Active scans submit attack payloads, can corrupt data and trigger incident response. Always have authorisation.' },
    { title: 'Posting vulnerabilities publicly', wrong: `Security bug described in a public channel with a working exploit.`, right: `Private ticket in the restricted security project, severity, steps,
impact; notify the security contact.`, explanation: 'Vulnerability details are sensitive until fixed. Follow the responsible disclosure process.' },
  ],
  challenge: {
    title: 'Access-control matrix',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'You ran requests as different users. Write findViolations(results). Each result is { user, role: "customer" | "admin" | "anonymous", method, path, ownerOfResource: string | null, status }. Rules: anonymous must get 401; a customer accessing a resource whose owner is someone else must get 403 or 404; a customer calling any path starting with "/api/admin" must get 403; admins are always allowed. Return a list of "METHOD path as user: got status" for every violation.',
    hints: ['Handle roles in order: anonymous, admin, customer.', 'Ownership violation: ownerOfResource !== null && ownerOfResource !== user.', 'Treat status < 400 as access granted.'],
    starterCode: `interface Result { user: string; role: 'customer' | 'admin' | 'anonymous'; method: string; path: string; ownerOfResource: string | null; status: number }

function findViolations(results: Result[]): string[] {
  return []; // TODO
}`,
    solution: `interface Result { user: string; role: 'customer' | 'admin' | 'anonymous'; method: string; path: string; ownerOfResource: string | null; status: number }

function findViolations(results: Result[]): string[] {
  const bad = (r: Result) => \`\${r.method} \${r.path} as \${r.user}: got \${r.status}\`;
  return results.filter(r => {
    if (r.role === 'anonymous') return r.status !== 401;
    if (r.role === 'admin') return false;
    if (r.path.startsWith('/api/admin')) return r.status !== 403;
    if (r.ownerOfResource !== null && r.ownerOfResource !== r.user) return ![403, 404].includes(r.status);
    return false;
  }).map(bad);
}

console.log(findViolations([
  { user: 'alice', role: 'customer', method: 'GET', path: '/api/orders/7', ownerOfResource: 'alice', status: 200 },
  { user: 'alice', role: 'customer', method: 'GET', path: '/api/orders/9', ownerOfResource: 'bob', status: 404 },
  { user: 'alice', role: 'customer', method: 'DELETE', path: '/api/orders/9', ownerOfResource: 'bob', status: 204 },
  { user: 'alice', role: 'customer', method: 'GET', path: '/api/admin/users', ownerOfResource: null, status: 200 },
  { user: '-', role: 'anonymous', method: 'GET', path: '/api/orders', ownerOfResource: null, status: 200 },
  { user: 'root', role: 'admin', method: 'GET', path: '/api/admin/users', ownerOfResource: null, status: 200 },
]).join('\\n'));
// DELETE /api/orders/9 as alice: got 204
// GET /api/admin/users as alice: got 200
// GET /api/orders as -: got 200`,
  },
  quiz: [
    { q: 'Which risk does OWASP rank first in its Top 10 (2021 and later)?', options: ['Injection', 'Broken access control', 'XSS', 'Security logging failures'], answer: 1, explanation: 'Broken access control moved to the top in the 2021 edition.' },
    { q: 'User A changes /api/invoices/101 to /api/invoices/102 and sees user B’s invoice. What is this?', options: ['XSS', 'IDOR / broken access control', 'CSRF', 'Denial of service'], answer: 1, explanation: 'An insecure direct object reference lets a user reach objects they do not own.' },
    { q: 'What does a ZAP baseline scan do?', options: ['Active attacks against every parameter', 'Spiders the site and runs passive checks, suitable for CI on test environments', 'Scans source code', 'Load tests the site'], answer: 1, explanation: 'The baseline scan is passive; full scans include active attacks.' },
    { q: 'An input field shows a SQL error message when you enter a single quote. What should you do?', options: ['Ignore it, the page still works', 'Report it as a likely injection weakness and information disclosure', 'Try to delete the database to prove it', 'Post it publicly'], answer: 1, explanation: 'Unhandled SQL errors indicate unsafe query building and leak internals; report privately with steps.' },
  ],
  qna: [
    { q: 'What security checks can a QA engineer include in normal testing?', a: 'Access control (other user’s ids, admin endpoints, missing or expired tokens, every HTTP method), authentication and session behaviour (logout invalidates the session, lockout or rate limiting, password reset links expire), input handling with hostile payloads, error messages that leak no internals, security headers and cookie flags, and that sensitive data is not exposed in responses, URLs or logs. Plus a ZAP baseline scan in CI.' },
    { q: 'What is the difference between SAST, DAST and SCA?', a: 'SAST analyses source code without running it and finds issues such as unsafe query building early. DAST tests the running application from outside, like an attacker, for example with OWASP ZAP. SCA scans third-party dependencies for known vulnerabilities. They find different issues and are usually combined in the pipeline.' },
    { q: 'How do you report a security vulnerability you found?', a: 'Privately, through the organisation’s security process: a restricted ticket or the security team’s contact, not public channels. Include the affected endpoint and environment, exact reproduction steps, impact, evidence (requests and responses with secrets redacted) and a suggested severity. Do not exploit it further than needed to demonstrate it.' },
  ],
  revision: {
    oneLiner: 'Testers find real security bugs by checking access control, input handling and error exposure, plus passive DAST scans — always authorised and reported privately.',
    mustKnow: [
      'Broken access control is OWASP’s top risk.',
      'IDOR: change ids; test GET, PUT, PATCH and DELETE.',
      '401 for no auth, 403 for not allowed.',
      'Hostile input: quotes, script tags, path traversal, oversized input.',
      'ZAP baseline = passive scan, safe for CI on test environments.',
      'Authorisation first; private, responsible reporting.',
    ],
    interviewFocus: [
      'How do you test for IDOR?',
      'SAST vs DAST vs SCA.',
      'Security checks you add to functional testing.',
    ],
  },
};
