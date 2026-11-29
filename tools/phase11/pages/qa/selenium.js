module.exports = {
  slug: 'selenium',
  subtitle: 'Selenium WebDriver is the long-standing standard for browser automation and the W3C WebDriver protocol it inspired. Learn how a command travels from your test to the browser, choose robust locators, replace sleeps with explicit waits, structure tests with the Page Object Model and scale out with Selenium Grid.',
  readingTime: 19,
  prerequisites: [{ label: 'Test Automation Fundamentals', route: '/qa/automation-fundamentals' }],
  apis: ['WebDriver', 'By locators', 'WebDriverWait', 'ExpectedConditions', 'Page Object', 'Selenium Grid', 'Selenium Manager'],
  tip: 'Never mix implicit and explicit waits. Keep the implicit wait at zero and use WebDriverWait with a clear condition for anything that appears asynchronously.',
  gotchas: [
    'Selenium Manager (bundled since Selenium 4.6) downloads matching drivers automatically — manual chromedriver downloads are usually no longer needed.',
    'A located WebElement can go stale if the DOM re-renders; locate again instead of caching elements for long.',
    'Thread.sleep makes tests slow and still flaky; it is not a synchronisation strategy.',
  ],
  quickRef: [
    { name: 'WebDriver', type: 'class', desc: 'Interface for controlling a browser (ChromeDriver, FirefoxDriver, ...)' },
    { name: 'By.id / By.cssSelector / By.xpath', type: 'method', desc: 'Locator strategies, prefer id and CSS over long XPath' },
    { name: 'findElement / findElements', type: 'method', desc: 'One element (throws if missing) / list (empty if none)' },
    { name: 'WebDriverWait', type: 'class', desc: 'Explicit wait that polls until a condition is true or times out' },
    { name: 'ExpectedConditions', type: 'class', desc: 'Ready-made conditions: visibilityOfElementLocated, elementToBeClickable ...' },
    { name: 'Page Object Model', type: 'keyword', desc: 'Class per page exposing user actions, hiding locators' },
    { name: 'Selenium Grid', type: 'keyword', desc: 'Runs tests remotely and in parallel across browsers and machines' },
  ],
  theory: [
    { heading: 'Architecture', points: [
      'Selenium 4 uses the W3C WebDriver protocol: the client library (Java, C#, Python, JavaScript, Ruby) sends HTTP commands to a browser driver (chromedriver, geckodriver, msedgedriver, safaridriver), which controls the browser.',
      'Since Selenium 4.6, Selenium Manager finds or downloads the right driver for the installed browser automatically.',
      'RemoteWebDriver sends the same commands to Selenium Grid or a cloud provider instead of a local driver.',
      'Selenium 4 also exposes Chrome DevTools Protocol and is moving to WebDriver BiDi for features such as network interception and console logs.',
    ] },
    { heading: 'Locators', points: [
      'Prefer stable, meaningful locators: id, name, data-testid attributes, and short CSS selectors. Ask developers to add test ids to important elements.',
      'XPath is powerful (text matching, moving to parents) but long absolute XPath such as /html/body/div[3]/div[2]/button breaks with any layout change.',
      'Selenium 4 relative locators (above, below, toLeftOf, toRightOf, near) help when elements have no good attributes, but they depend on layout.',
      'Use findElements when absence is expected — it returns an empty list instead of throwing NoSuchElementException.',
    ] },
    { heading: 'Synchronisation', points: [
      'Implicit wait: a global timeout applied to every findElement. Explicit wait: WebDriverWait polls a specific condition. Fluent wait adds a custom polling interval and ignored exceptions.',
      'Selenium documentation warns against mixing implicit and explicit waits because the timeouts combine unpredictably.',
      'Wait for what the test needs: element visible, clickable, text present, URL changed, or a spinner gone.',
      'StaleElementReferenceException means the element was replaced in the DOM; locate it again after the action that re-renders the page.',
    ] },
    { heading: 'Structure and scale', points: [
      'Page Object Model: one class per page or component, with methods for user actions (login, addToCart) and locators kept private. Tests read like scenarios and locator changes are fixed in one place.',
      'Keep assertions in tests rather than in page objects, and return the next page object from navigation methods to make flows explicit.',
      'Selenium Grid 4 has a hub/router and nodes; it can run in standalone, hub-and-node or fully distributed mode, often in Docker. Combine it with your test runner’s parallel execution.',
      'Run each test with its own data and browser session so parallel tests do not interfere.',
    ] },
  ],
  codeTabs: [
    { label: 'Explicit wait (Java)', language: 'java', code: `import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class LoginTest {
  public static void main(String[] args) {
    WebDriver driver = new ChromeDriver(); // Selenium Manager resolves chromedriver
    try {
      driver.get("https://shop.example/login");
      driver.findElement(By.id("email")).sendKeys("qa@example.com");
      driver.findElement(By.id("password")).sendKeys(System.getenv("QA_PASSWORD"));
      driver.findElement(By.cssSelector("button[type='submit']")).click();

      WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
      WebElement heading = wait.until(
          ExpectedConditions.visibilityOfElementLocated(By.cssSelector("[data-testid='dashboard-title']")));
      System.out.println(heading.getText());
    } finally {
      driver.quit();
    }
  }
}` },
    { label: 'Page Object (Java)', language: 'java', code: `public class LoginPage {
  private final WebDriver driver;
  private final WebDriverWait wait;
  private final By email = By.id("email");
  private final By password = By.id("password");
  private final By submit = By.cssSelector("button[type='submit']");
  private final By error = By.cssSelector("[role='alert']");

  public LoginPage(WebDriver driver) {
    this.driver = driver;
    this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
  }

  public DashboardPage loginAs(String user, String pass) {
    driver.findElement(email).sendKeys(user);
    driver.findElement(password).sendKeys(pass);
    driver.findElement(submit).click();
    return new DashboardPage(driver);
  }

  public String errorMessage() {
    return wait.until(ExpectedConditions.visibilityOfElementLocated(error)).getText();
  }
}

// In a JUnit test:
// DashboardPage dash = new LoginPage(driver).loginAs("qa@example.com", pwd);
// assertEquals("Welcome back", dash.title());` },
    { label: 'Grid with Docker', language: 'yaml', code: `# docker-compose.yml - Selenium Grid 4 hub with Chrome and Firefox nodes
services:
  selenium-hub:
    image: selenium/hub:latest      # pin an exact 4.x tag in real projects
    ports: ["4442:4442", "4443:4443", "4444:4444"]
  chrome:
    image: selenium/node-chrome:latest
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443
  firefox:
    image: selenium/node-firefox:latest
    shm_size: 2gb
    depends_on: [selenium-hub]
    environment:
      - SE_EVENT_BUS_HOST=selenium-hub
      - SE_EVENT_BUS_PUBLISH_PORT=4442
      - SE_EVENT_BUS_SUBSCRIBE_PORT=4443
# Tests: new RemoteWebDriver(new URL("http://localhost:4444"), new ChromeOptions())` },
  ],
  mistakes: [
    { title: 'Thread.sleep instead of waits', wrong: `driver.findElement(By.id("save")).click();
Thread.sleep(5000);
driver.findElement(By.id("toast"));`, right: `driver.findElement(By.id("save")).click();
new WebDriverWait(driver, Duration.ofSeconds(10))
    .until(ExpectedConditions.visibilityOfElementLocated(By.id("toast")));`, explanation: 'Fixed sleeps waste time on fast runs and still fail on slow ones. Explicit waits continue as soon as the condition is met.' },
    { title: 'Mixing implicit and explicit waits', wrong: `driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
new WebDriverWait(driver, Duration.ofSeconds(15)).until(...);`, right: `// implicit wait left at 0
new WebDriverWait(driver, Duration.ofSeconds(15)).until(...);`, explanation: 'Selenium’s documentation warns that combining them can produce unpredictable wait times.' },
    { title: 'Absolute XPath locators', wrong: `By.xpath("/html/body/div[2]/div/div[3]/form/button[2]")`, right: `By.cssSelector("[data-testid='checkout-submit']")`, explanation: 'Absolute paths break whenever the layout changes. Dedicated test ids or short, meaningful selectors survive redesigns.' },
    { title: 'Locators scattered through tests', wrong: `Every test repeats By.id("email"), By.id("password") ...`, right: `LoginPage owns the locators and exposes loginAs(user, pass).`, explanation: 'With the Page Object Model a locator change is fixed once, and tests read as user actions.' },
  ],
  challenge: {
    title: 'Locator smell checker',
    language: 'typescript',
    playgroundUrl: 'https://www.typescriptlang.org/play',
    description: 'Write reviewLocator(kind, value) for a locator in a test review. kind is "id" | "css" | "xpath". Return a list of warnings: "absolute xpath" if an xpath starts with "/html" or with a single "/"; "index-based" if the value contains a positional index like [3] (a number in square brackets); "too long" if the value is over 60 characters; "generated id" if an id or css #id contains 5 or more consecutive digits. Return ["ok"] if nothing is found.',
    hints: ['Absolute XPath starts with "/" but not "//".', 'Use /\\[\\d+\\]/ for positional indexes.', 'Use /\\d{5,}/ for generated ids.'],
    starterCode: `function reviewLocator(kind: 'id' | 'css' | 'xpath', value: string): string[] {
  return ['ok']; // TODO
}`,
    solution: `function reviewLocator(kind: 'id' | 'css' | 'xpath', value: string): string[] {
  const warnings: string[] = [];
  if (kind === 'xpath' && value.startsWith('/') && !value.startsWith('//')) warnings.push('absolute xpath');
  if (/\\[\\d+\\]/.test(value)) warnings.push('index-based');
  if (value.length > 60) warnings.push('too long');
  const idPart = kind === 'id' ? value : (value.match(/#([\\w-]+)/)?.[1] ?? '');
  if (kind !== 'xpath' && /\\d{5,}/.test(idPart)) warnings.push('generated id');
  return warnings.length ? warnings : ['ok'];
}

console.log(reviewLocator('xpath', '/html/body/div[3]/form/button[2]').join(','));
console.log(reviewLocator('css', "[data-testid='checkout-submit']").join(','));
console.log(reviewLocator('id', 'ember1048213').join(','));
console.log(reviewLocator('xpath', "//button[normalize-space()='Pay']").join(','));
// absolute xpath,index-based
// ok
// generated id
// ok`,
  },
  quiz: [
    { q: 'Which protocol does Selenium 4 use to talk to browser drivers?', options: ['JSON Wire Protocol only', 'W3C WebDriver', 'SOAP', 'FTP'], answer: 1, explanation: 'Selenium 4 is fully based on the W3C WebDriver standard.' },
    { q: 'An element appears after an AJAX call. What is the best way to wait for it?', options: ['Thread.sleep(5000)', 'WebDriverWait with visibilityOfElementLocated', 'Increase the implicit wait to 60 s', 'Refresh the page'], answer: 1, explanation: 'An explicit wait polls for the exact condition and continues as soon as it is met.' },
    { q: 'What does StaleElementReferenceException mean?', options: ['The locator is wrong', 'The element was removed or re-rendered after you located it', 'The browser crashed', 'The page is still loading'], answer: 1, explanation: 'Locate the element again after the action that changed the DOM.' },
    { q: 'What is the main benefit of the Page Object Model?', options: ['Faster browsers', 'Locators and page actions live in one place, so tests are readable and changes are made once', 'No need for waits', 'Parallel execution'], answer: 1, explanation: 'POM separates the page structure from the test intent.' },
  ],
  qna: [
    { q: 'What is the difference between implicit, explicit and fluent waits?', a: 'An implicit wait sets a global timeout for every findElement. An explicit wait (WebDriverWait) waits for a specific condition on a specific element up to a timeout. A fluent wait is an explicit wait with a configurable polling interval and exceptions to ignore. Prefer explicit waits, keep the implicit wait at zero and never mix the two.' },
    { q: 'How does Selenium Grid work?', a: 'Tests create a RemoteWebDriver pointing at the Grid URL with the desired browser options. The Grid router and distributor match the request to a node that has that browser and forward commands to it, so many tests run in parallel across browsers and machines. Selenium Grid 4 can run standalone, as hub and nodes, or fully distributed, commonly with Docker images.' },
    { q: 'How do you choose locators?', a: 'Prefer stable, unique and meaningful attributes: id, name or dedicated data-testid attributes agreed with developers, then short CSS selectors. Use XPath when you need text matching or to navigate to a parent, but avoid absolute and index-based XPath. Avoid generated ids and styling classes that change with redesigns. Keep locators in page objects.' },
  ],
  revision: {
    oneLiner: 'Selenium drives browsers via W3C WebDriver; stable locators, explicit waits, page objects and Grid make suites reliable and scalable.',
    mustKnow: [
      'Client library -> HTTP WebDriver commands -> browser driver -> browser.',
      'Selenium Manager resolves drivers automatically since 4.6.',
      'Prefer id, data-testid and short CSS; avoid absolute XPath.',
      'Explicit waits; do not mix with implicit waits; no Thread.sleep.',
      'Page Object Model: locators private, actions as methods.',
      'Grid 4 runs tests in parallel on remote nodes.',
    ],
    interviewFocus: [
      'Explain Selenium’s architecture.',
      'Implicit vs explicit vs fluent waits.',
      'How do you fix StaleElementReferenceException?',
    ],
  },
};
