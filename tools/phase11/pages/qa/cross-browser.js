module.exports = {
  slug: 'cross-browser',
  subtitle: 'Cross-browser and cross-device testing checks that the product works for the browsers, engines, screen sizes and input methods your users actually have. Learn to build a test matrix from analytics, why engines matter more than brand names, how to cover responsive breakpoints, and when a cloud device grid pays off.',
  readingTime: 15,
  prerequisites: [{ label: 'Test Planning & Strategy', route: '/qa/test-planning' }],
  apis: ['Browser matrix', 'Rendering engine', 'Breakpoints', 'Playwright projects', 'Cloud device grid', 'Visual comparison'],
  tip: 'Build the matrix from your own analytics, not from a list of "all browsers". Cover the engines (Chromium, WebKit, Gecko) on the platforms that make up most of your traffic, then add anything with a contractual requirement.',
  gotchas: [
    'Every browser on iOS uses Apple’s WebKit engine (outside the EU exceptions), so "Chrome on iPhone" behaves like Safari, not like Chrome on Android.',
    'Device emulation in DevTools changes viewport and user agent, not the engine — it does not replace testing in real Safari.',
    'Playwright’s WebKit build is close to Safari but not identical; check critical flows on real Safari too.',
  ],
  quickRef: [
    { name: 'Rendering engine', type: 'keyword', desc: 'Blink (Chrome, Edge, Opera), WebKit (Safari), Gecko (Firefox)' },
    { name: 'Browser matrix', type: 'keyword', desc: 'Agreed list of browser/OS/device combinations and their support tier' },
    { name: 'Support tiers', type: 'keyword', desc: 'Tier 1 fully tested, tier 2 smoke tested, tier 3 best effort' },
    { name: 'Breakpoint', type: 'keyword', desc: 'Viewport width where the responsive layout changes' },
    { name: 'Playwright projects', type: 'keyword', desc: 'Run the same tests in chromium, firefox and webkit' },
    { name: 'Cloud grid', type: 'keyword', desc: 'Hosted real browsers and devices, e.g. BrowserStack, Sauce Labs, LambdaTest' },
    { name: 'Feature detection', type: 'keyword', desc: 'Check support (@supports, "x" in obj) instead of user-agent sniffing' },
  ],
  theory: [
    { heading: 'Engines, not just browsers', points: [
      'Most compatibility issues come from the rendering and JavaScript engine: Blink (Chrome, Edge, Opera, Samsung Internet), WebKit (Safari) and Gecko (Firefox). Covering one browser per engine finds most engine-specific bugs.',
      'Platform still matters: fonts, scrollbars, form controls, date pickers, touch input and on-screen keyboards differ between Windows, macOS, Android and iOS.',
      'On iOS and iPadOS, third-party browsers have been required to use WebKit (the EU now allows other engines, but most still ship WebKit), so Safari-specific bugs affect every iPhone browser.',
    ] },
    { heading: 'Building the matrix', points: [
      'Start from analytics: share of traffic and revenue by browser, version, OS and device. Cover combinations that make up the large majority (for example 95%) of real usage.',
      'Assign tiers: tier 1 gets the full regression on every release, tier 2 gets a smoke run, tier 3 is "should work, bugs fixed if cheap". Write the matrix into the test strategy so support decisions are explicit.',
      'Use the "last N versions" policy only together with usage data: evergreen browsers update automatically, but enterprise customers may be pinned to older versions.',
      'Review the matrix every quarter as traffic shifts.',
    ] },
    { heading: 'Responsive and device checks', points: [
      'Test each layout breakpoint plus the widths just around it; content overflow and overlapping elements usually appear near breakpoints.',
      'Check both orientations on tablets and phones, touch targets, hover-only interactions (which do not exist on touch screens), and the on-screen keyboard covering inputs.',
      'Use real devices for anything involving camera, sensors, performance on low-end hardware and OS-level features; emulators and DevTools are fine for quick layout checks.',
    ] },
    { heading: 'Automating it', points: [
      'Playwright runs the same suite against Chromium, Firefox and WebKit with projects; Cypress supports Chrome-family browsers, Firefox and experimental WebKit; Selenium Grid and cloud grids add real Safari, Edge and mobile devices.',
      'Visual comparison tests catch layout differences between engines that functional assertions miss, but need stable data and per-browser baselines.',
      'Run the full cross-browser set nightly or before release and only a fast subset per pull request, to balance cost and feedback time.',
    ] },
  ],
  codeTabs: [
    { label: 'Matrix from analytics', language: 'typescript', code: `interface Usage { browser: string; os: string; share: number } // share in %

const usage: Usage[] = [
  { browser: 'Chrome', os: 'Windows', share: 34 },
  { browser: 'Safari', os: 'iOS', share: 27 },
  { browser: 'Chrome', os: 'Android', share: 17 },
  { browser: 'Edge', os: 'Windows', share: 8 },
  { browser: 'Safari', os: 'macOS', share: 6 },
  { browser: 'Firefox', os: 'Windows', share: 4 },
  { browser: 'Samsung Internet', os: 'Android', share: 2 },
  { browser: 'Other', os: '-', share: 2 },
];

// Smallest set of combinations that covers at least 90% of traffic
let covered = 0;
const tier1 = [];
for (const u of [...usage].sort((a, b) => b.share - a.share)) {
  if (covered >= 90) break;
  tier1.push(\`\${u.browser} / \${u.os}\`);
  covered += u.share;
}
console.log(tier1.join(', '));
console.log('covered:', covered + '%');
// Chrome / Windows, Safari / iOS, Chrome / Android, Edge / Windows, Safari / macOS
// covered: 92%` },
    { label: 'Playwright projects', language: 'typescript', run: false, code: `// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'chromium',      use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',       use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',        use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },
  ],
});
// npx playwright test --project=webkit   (one engine)
// npx playwright test                    (all projects)` },
    { label: 'Breakpoint checks', language: 'typescript', code: `// Test each breakpoint and the widths either side of it
const breakpoints = [576, 768, 992, 1200];
const widths = new Set<number>([320]);
for (const bp of breakpoints) {
  widths.add(bp - 1);
  widths.add(bp);
}
widths.add(1440);
console.log([...widths].sort((a, b) => a - b).join(', '));
// 320, 575, 576, 767, 768, 991, 992, 1199, 1200, 1440` },
  ],
  mistakes: [
    { title: 'Testing only in Chrome', wrong: `All regression runs in Chrome on Windows; "it works on my machine".`, right: `Tier 1: Chromium, WebKit and Gecko engines on the platforms
covering ~95% of traffic, including real Safari on iOS.`, explanation: 'Engine and platform differences cause real defects. A single browser leaves a large share of users untested.' },
    { title: 'Treating DevTools device mode as a real device', wrong: `"Checked iPhone layout in Chrome DevTools - done."`, right: `DevTools for quick layout checks; real iOS Safari (device or cloud)
for sign-off of mobile flows.`, explanation: 'Device mode emulates viewport and user agent but still runs Blink, so WebKit bugs and touch/keyboard behaviour are missed.' },
    { title: 'A matrix nobody can justify', wrong: `Matrix: "latest 3 versions of every browser on every OS".`, right: `Matrix derived from analytics, with tiers and an owner,
reviewed quarterly.`, explanation: 'Unbounded matrices are too expensive to run and hide the combinations that matter. Data-driven tiers keep effort where users are.' },
    { title: 'Ignoring hover-only interactions', wrong: `Menu opens on :hover only; tested with a mouse.`, right: `Every hover interaction also works on tap and keyboard focus;
checked on a touch device.`, explanation: 'Touch screens have no hover, so hover-only menus and tooltips are unusable on phones and tablets.' },
  ],
  challenge: {
    title: 'Tier the matrix',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'Write tierMatrix(usage, tier1Target, tier2Target). Sort combinations by share (descending). Put combinations in tier 1 until cumulative share reaches tier1Target, then in tier 2 until it reaches tier2Target, and the rest in tier 3. Return { tier1, tier2, tier3 } as arrays of "browser / os" strings.',
    hints: ['Check the cumulative share before adding each combination.', 'Sort a copy so the input is not mutated.', 'Use string labels like "Chrome / Windows".'],
    starterCode: `interface Usage { browser: string; os: string; share: number }

function tierMatrix(usage: Usage[], tier1Target: number, tier2Target: number) {
  return { tier1: [] as string[], tier2: [] as string[], tier3: [] as string[] }; // TODO
}`,
    solution: `interface Usage { browser: string; os: string; share: number }

function tierMatrix(usage: Usage[], tier1Target: number, tier2Target: number) {
  const result = { tier1: [] as string[], tier2: [] as string[], tier3: [] as string[] };
  let covered = 0;
  for (const u of [...usage].sort((a, b) => b.share - a.share)) {
    const label = \`\${u.browser} / \${u.os}\`;
    if (covered < tier1Target) result.tier1.push(label);
    else if (covered < tier2Target) result.tier2.push(label);
    else result.tier3.push(label);
    covered += u.share;
  }
  return result;
}

console.log(JSON.stringify(tierMatrix([
  { browser: 'Chrome', os: 'Windows', share: 40 },
  { browser: 'Safari', os: 'iOS', share: 30 },
  { browser: 'Firefox', os: 'Windows', share: 5 },
  { browser: 'Chrome', os: 'Android', share: 20 },
  { browser: 'Opera', os: 'Windows', share: 5 },
], 80, 95)));
// {"tier1":["Chrome / Windows","Safari / iOS","Chrome / Android"],"tier2":["Firefox / Windows"],"tier3":["Opera / Windows"]}`,
  },
  quiz: [
    { q: 'Which engine does Safari use?', options: ['Blink', 'Gecko', 'WebKit', 'Trident'], answer: 2, explanation: 'Safari uses WebKit; Chrome and Edge use Blink; Firefox uses Gecko.' },
    { q: 'What is the best basis for a browser support matrix?', options: ['The tester’s favourite browsers', 'Your own traffic and revenue analytics, plus contractual requirements', 'Every browser ever released', 'Only the latest Chrome'], answer: 1, explanation: 'Real usage data shows where users are; contracts add combinations that must be supported regardless.' },
    { q: 'Why does Chrome DevTools device mode not replace iPhone testing?', options: ['It cannot change the viewport', 'It still runs Chrome’s Blink engine, not WebKit', 'It cannot take screenshots', 'It only works offline'], answer: 1, explanation: 'Emulation changes viewport and user agent but the engine stays Blink.' },
    { q: 'For a breakpoint at 768px, which widths are most useful to test?', options: ['Only 768', '767 and 768', '100 and 2000', 'Any width'], answer: 1, explanation: 'Layouts switch at the boundary; testing just below and at it catches overflow and overlap bugs.' },
  ],
  qna: [
    { q: 'How do you decide which browsers and devices to test?', a: 'Start from analytics: traffic and revenue by browser, version, OS and device. Cover the combinations that make up most real usage, making sure all three engines (Blink, WebKit, Gecko) and the main mobile platforms are represented. Add anything required by contract. Assign support tiers with different test depth, document the matrix in the test strategy and review it regularly.' },
    { q: 'Emulators, simulators or real devices?', a: 'Emulators and simulators (and browser device mode) are fast and cheap for layout and basic functional checks during development. Real devices are needed for performance on low-end hardware, touch and keyboard behaviour, camera and sensors, OS dialogs and final sign-off. Cloud device grids give access to many real devices without maintaining a lab.' },
    { q: 'How do you avoid user-agent sniffing bugs?', a: 'Prefer feature detection: CSS @supports, checking whether an API exists before using it, and progressive enhancement. User-agent strings change, are spoofed and are being reduced, so code that branches on them breaks silently. As a tester, check that unsupported features degrade gracefully instead of breaking the page.' },
  ],
  revision: {
    oneLiner: 'Cover engines and platforms your users actually use, defined by an analytics-driven, tiered matrix, with real devices for sign-off.',
    mustKnow: [
      'Engines: Blink, WebKit, Gecko.',
      'iOS browsers use WebKit.',
      'Matrix from analytics, with support tiers.',
      'Test breakpoints and the width just below each.',
      'Device mode is emulation, not a real engine.',
      'Playwright projects run one suite across engines.',
    ],
    interviewFocus: [
      'How would you build a browser matrix?',
      'Emulators vs real devices.',
      'A layout bug appears only on Safari — how do you investigate?',
    ],
  },
};
