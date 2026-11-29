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
  selector: 'app-qa-mobile-testing',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './mobile-testing.html',
  styleUrl: './mobile-testing.scss'
})
export class QaMobileTesting {
  readingTime = 17;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-mobile-testing';
  nextRoute = '/qa/automation-fundamentals';
  nextLabel = "Test Automation Fundamentals";

  prerequisites: Prerequisite[] = [
    {
      "label": "Cross-Browser & Cross-Device Testing",
      "route": "/qa/cross-browser"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "Emulator (Android) / Simulator (iOS)",
      "type": "keyword",
      "desc": "Virtual devices for fast functional checks during development"
    },
    {
      "name": "Real device testing",
      "type": "keyword",
      "desc": "Needed for performance, sensors, camera, push and final sign-off"
    },
    {
      "name": "App lifecycle",
      "type": "keyword",
      "desc": "Foreground, background, suspended, killed and restored states"
    },
    {
      "name": "Interruptions",
      "type": "keyword",
      "desc": "Calls, notifications, alarms, low battery, rotation, switching apps"
    },
    {
      "name": "Runtime permissions",
      "type": "keyword",
      "desc": "Camera, location, notifications - granted, denied or revoked later"
    },
    {
      "name": "Appium",
      "type": "keyword",
      "desc": "Open-source automation for native, hybrid and mobile web apps using the WebDriver protocol"
    },
    {
      "name": "Espresso / XCUITest",
      "type": "keyword",
      "desc": "Native platform UI test frameworks for Android / iOS"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "What makes mobile different",
      "points": [
        "Fragmentation: many manufacturers, screen sizes, densities, OS versions and vendor skins on Android; fewer but still several iOS versions and device sizes.",
        "Lifecycle: the OS can pause, stop or kill the app at any time to save memory or battery. The app must save and restore state correctly.",
        "Hardware and environment: touch gestures, sensors, camera, GPS, biometrics, battery, storage limits and constantly changing networks.",
        "Distribution: builds go through app stores with review, staged rollouts and users who do not update. Old app versions must keep working against new APIs."
      ]
    },
    {
      "heading": "Emulators vs real devices",
      "points": [
        "Emulators and simulators are free, fast to reset and easy to automate. Use them for most functional and UI checks during development and in CI.",
        "Real devices are needed for performance and battery, memory pressure, camera and sensors, push notifications, biometrics, carrier networks and final release sign-off.",
        "Choose the real device set the same way as a browser matrix: from analytics (OS versions, manufacturers, screen sizes), plus at least one low-end device. Cloud device farms (BrowserStack, Sauce Labs, Firebase Test Lab, AWS Device Farm) give access to many models."
      ]
    },
    {
      "heading": "Mobile test checklist",
      "points": [
        "Install, update from the previous store version (data migrated), uninstall and reinstall.",
        "Interruptions: incoming call, notification, alarm, switching apps, locking the screen, low battery mode; the app resumes in the same state without data loss.",
        "Rotation and split screen: layout adapts and form input is kept.",
        "Network: offline, slow 3G, switching Wi-Fi to mobile data mid-request, captive portals; clear error messages and retries without duplicated orders.",
        "Permissions: first-time prompt, deny, \"allow once\", revoke later in settings; the app explains why it needs a permission and works in a degraded way when denied.",
        "Accessibility: TalkBack and VoiceOver labels, dynamic font sizes, sufficient touch target size."
      ]
    },
    {
      "heading": "Automation options",
      "points": [
        "Espresso (Android) and XCUITest (iOS) run inside the platform tooling, are fast and stable, and are usually written by developers in Kotlin or Swift.",
        "Appium drives native, hybrid and mobile web apps from outside using the W3C WebDriver protocol, with drivers such as UiAutomator2 for Android and XCUITest for iOS. One test language (Java, JavaScript, Python and more) can target both platforms.",
        "Use accessibility identifiers (accessibility id) as stable locators instead of XPath, which is slow and brittle on native view hierarchies.",
        "Keep end-to-end mobile UI suites small; push most checks down to unit and API tests."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Appium (WebdriverIO)",
      "code": "// wdio.conf.ts (excerpt) - Android emulator with UiAutomator2\nexport const config = {\n  port: 4723,\n  capabilities: [{\n    platformName: 'Android',\n    'appium:automationName': 'UiAutomator2',\n    'appium:deviceName': 'Pixel_7_API_34',\n    'appium:app': './build/app-release.apk',\n  }],\n};\n\n// login.e2e.ts\ndescribe('login', () => {\n  it('signs in with valid credentials', async () => {\n    await $('~email').setValue('qa@example.com');      // ~ = accessibility id\n    await $('~password').setValue(process.env.QA_PASSWORD!);\n    await $('~signIn').click();\n    await expect($('~homeTitle')).toBeDisplayed();\n  });\n});",
      "language": "typescript"
    },
    {
      "label": "Interruption checks",
      "code": "screen: Checkout - payment details\nprecondition: cart with 2 items, card number partly typed\nchecks:\n  - action: press Home, wait 60 s, reopen\n    expect: same screen, typed digits kept (or securely cleared with a message)\n  - action: rotate to landscape and back\n    expect: layout adapts, input kept\n  - action: incoming call during \"Pay\" request\n    expect: one order only after return; no duplicate charge\n  - action: enable \"Don't keep activities\" (Android dev options), background, reopen\n    expect: state restored from saved instance state\n  - action: switch Wi-Fi -> mobile data during request\n    expect: request retried or clear error; no crash",
      "language": "yaml"
    },
    {
      "label": "Device selection",
      "code": "interface Device { model: string; os: string; share: number; lowEnd: boolean }\n\nconst devices: Device[] = [\n  { model: 'Galaxy A14', os: 'Android 14', share: 11, lowEnd: true },\n  { model: 'iPhone 15', os: 'iOS 18', share: 18, lowEnd: false },\n  { model: 'iPhone 12', os: 'iOS 17', share: 9, lowEnd: false },\n  { model: 'Pixel 8', os: 'Android 15', share: 6, lowEnd: false },\n  { model: 'Redmi 12', os: 'Android 13', share: 7, lowEnd: true },\n];\n\nconst byShare = [...devices].sort((a, b) => b.share - a.share);\nconst picked = byShare.slice(0, 3);\nif (!picked.some(d => d.lowEnd)) picked.push(byShare.find(d => d.lowEnd)!);\nconsole.log(picked.map(d => `${d.model} (${d.os})`).join(', '));\n// iPhone 15 (iOS 18), Galaxy A14 (Android 14), iPhone 12 (iOS 17)",
      "language": "typescript"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Testing only on emulators",
      "wrong": "All mobile testing on the latest Pixel emulator and iOS Simulator.",
      "right": "Emulators for daily checks; a small real-device set (including a\nlow-end Android) for performance, camera, push and release sign-off.",
      "explanation": "Simulators do not reproduce real performance, memory pressure, sensors or carrier networks."
    },
    {
      "title": "Never testing state restoration",
      "wrong": "Forms tested start-to-finish without leaving the app.",
      "right": "Background, rotate, interrupt and kill-restore every key screen;\nuse \"Don't keep activities\" on Android.",
      "explanation": "The OS destroys background apps regularly. Lost input and crashes on resume are among the most common mobile defects."
    },
    {
      "title": "Assuming permissions are granted",
      "wrong": "Test account always grants camera and location on first prompt.",
      "right": "Test grant, deny, \"only this time\" and revoke-later paths, and\nthe explanation screen shown before the system prompt.",
      "explanation": "Users deny and revoke permissions. The app must explain, degrade gracefully and recover when permission is later granted."
    },
    {
      "title": "XPath everywhere in Appium tests",
      "wrong": "$('//android.widget.LinearLayout[3]/android.widget.Button[2]')",
      "right": "$('~checkoutButton')   // accessibility id set by developers",
      "explanation": "Index-based XPath on native view trees is slow and breaks with any layout change. Accessibility ids are stable and also help screen reader users."
    }
  ];

  challenge: Challenge = {
    "title": "Pick a device set",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write pickDevices(devices, target). Choose devices in descending share until their combined share is at least target. Then guarantee coverage: if no chosen device is lowEnd, add the highest-share lowEnd device; if the chosen set does not include both \"Android\" and \"iOS\" platforms, add the highest-share device of each missing platform. Return the model names in the order they were added.",
    "hints": [
      "Derive the platform from the os string (startsWith).",
      "Do the share loop first, then the extra coverage rules.",
      "Skip devices already chosen."
    ],
    "starterCode": "interface Device { model: string; os: string; share: number; lowEnd: boolean }\n\nfunction pickDevices(devices: Device[], target: number): string[] {\n  return []; // TODO\n}",
    "solution": "interface Device { model: string; os: string; share: number; lowEnd: boolean }\n\nfunction pickDevices(devices: Device[], target: number): string[] {\n  const sorted = [...devices].sort((a, b) => b.share - a.share);\n  const chosen: Device[] = [];\n  let covered = 0;\n  for (const d of sorted) {\n    if (covered >= target) break;\n    chosen.push(d);\n    covered += d.share;\n  }\n  const add = (d?: Device) => { if (d && !chosen.includes(d)) chosen.push(d); };\n  if (!chosen.some(d => d.lowEnd)) add(sorted.find(d => d.lowEnd));\n  for (const platform of ['Android', 'iOS']) {\n    if (!chosen.some(d => d.os.startsWith(platform))) add(sorted.find(d => d.os.startsWith(platform)));\n  }\n  return chosen.map(d => d.model);\n}\n\nconsole.log(pickDevices([\n  { model: 'iPhone 15', os: 'iOS 18', share: 30, lowEnd: false },\n  { model: 'iPhone 13', os: 'iOS 17', share: 25, lowEnd: false },\n  { model: 'Galaxy S24', os: 'Android 14', share: 20, lowEnd: false },\n  { model: 'Galaxy A14', os: 'Android 14', share: 15, lowEnd: true },\n  { model: 'Moto G', os: 'Android 13', share: 10, lowEnd: true },\n], 50).join(', '));\n// iPhone 15, iPhone 13, Galaxy A14"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "Which is the main reason to test on real devices?",
      "options": [
        "They are cheaper than emulators",
        "Performance, sensors, camera, push and real networks are not faithfully reproduced by emulators",
        "Emulators cannot run apps",
        "App stores require it"
      ],
      "answer": 1,
      "explanation": "Simulators and emulators are excellent for functional checks but not for hardware, performance and environment behaviour."
    },
    {
      "q": "What does Android’s \"Don’t keep activities\" option help you test?",
      "options": [
        "Battery usage",
        "Whether the app restores state when the OS destroys background activities",
        "Network speed",
        "Permissions"
      ],
      "answer": 1,
      "explanation": "It destroys each activity as soon as you leave it, reproducing state-loss bugs quickly."
    },
    {
      "q": "Which locator is preferred in Appium?",
      "options": [
        "Absolute XPath",
        "Accessibility id",
        "Screen coordinates",
        "Class name with index"
      ],
      "answer": 1,
      "explanation": "Accessibility ids are fast, stable across layout changes and improve screen reader support."
    },
    {
      "q": "Which protocol does Appium use to drive apps?",
      "options": [
        "JDWP",
        "W3C WebDriver",
        "gRPC",
        "Chrome DevTools Protocol only"
      ],
      "answer": 1,
      "explanation": "Appium implements the W3C WebDriver protocol with platform drivers such as UiAutomator2 and XCUITest."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What would you test in a mobile app that you would not test on a website?",
      "a": "App lifecycle and state restoration (background, kill, restore), interruptions such as calls and notifications, rotation and split screen, runtime permissions (grant, deny, revoke), install, update and migration from the previous store version, offline behaviour and network switching, push notifications and deep links, battery and memory usage, and behaviour across OS versions and device manufacturers."
    },
    {
      "q": "When would you use Appium instead of Espresso or XCUITest?",
      "a": "Appium suits QA teams who want one language and framework for both Android and iOS, black-box tests against the release build, and hybrid or mobile web apps. Espresso and XCUITest are faster and more stable because they run inside the platform tooling, so developers often use them for component-level UI tests. Many teams use both: native frameworks for most UI tests, Appium for a small cross-platform end-to-end suite."
    },
    {
      "q": "How do you choose which devices to test on?",
      "a": "Use analytics for your own users: OS versions, manufacturers, screen sizes and memory. Cover the devices making up most usage, include at least one low-end Android and the oldest supported OS versions, and both platforms. Use emulators for breadth during development and a cloud device farm or small lab for real-device sign-off. Revisit the list as usage changes."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Mobile testing adds lifecycle, interruptions, permissions, networks and device fragmentation; use emulators for speed and real devices for truth.",
    "mustKnow": [
      "Emulators/simulators for fast checks; real devices for hardware, performance and sign-off.",
      "Test background, kill and restore; use \"Don’t keep activities\".",
      "Interruptions: calls, notifications, rotation, low battery.",
      "Permissions: grant, deny, revoke.",
      "Update from the previous store version.",
      "Appium uses W3C WebDriver; prefer accessibility ids."
    ],
    "interviewFocus": [
      "Mobile-specific test ideas for a payment screen.",
      "Emulator vs real device.",
      "Appium vs Espresso/XCUITest."
    ]
  };
}
