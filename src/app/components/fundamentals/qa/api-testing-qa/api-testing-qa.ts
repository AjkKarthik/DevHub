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
  selector: 'app-qa-api-testing-qa',
  standalone: true,
  imports: [PageMetaComponent, PrerequisitesComponent, QuickRefComponent, TheoryBlockComponent, CodeBlockComponent, CommonMistakesComponent, ChallengeBlockComponent, QuizBlockComponent, QnaBlockComponent, RevisionCardComponent, PageCompleteComponent],
  templateUrl: './api-testing-qa.html',
  styleUrl: './api-testing-qa.scss'
})
export class QaApiTestingQa {
  readingTime = 18;
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'intermediate';
  since = "QA";
  route = 'qa-api-testing-qa';
  nextRoute = '/qa/framework-design';
  nextLabel = "Automation Framework Design";

  prerequisites: Prerequisite[] = [
    {
      "label": "Test Automation Fundamentals",
      "route": "/qa/automation-fundamentals"
    }
  ];

  quickRef: QuickRefItem[] = [
    {
      "name": "2xx / 4xx / 5xx",
      "type": "keyword",
      "desc": "Success / client error / server error status code classes"
    },
    {
      "name": "pm.test(name, fn)",
      "type": "function",
      "desc": "Defines a Postman test assertion in a request script"
    },
    {
      "name": "pm.response.to.have.status(200)",
      "type": "method",
      "desc": "Assert the status code"
    },
    {
      "name": "pm.environment.set / get",
      "type": "method",
      "desc": "Store and read environment variables between requests"
    },
    {
      "name": "newman run",
      "type": "syntax",
      "desc": "Run a Postman collection from the command line or CI"
    },
    {
      "name": "JSON Schema",
      "type": "keyword",
      "desc": "Describes the expected shape and types of a response body"
    },
    {
      "name": "REST Assured",
      "type": "class",
      "desc": "Java DSL: given().when().then() for API tests"
    }
  ];

  theory: TheoryPoint[] = [
    {
      "heading": "What to check in an API",
      "points": [
        "Status code matches the outcome: 200 or 201 for success, 400 or 422 for invalid input, 401 when not authenticated, 403 when not allowed, 404 for unknown resources, 409 for conflicts.",
        "Body: correct values, required fields present, correct types and formats (validated against a JSON schema or OpenAPI contract), no leaked internal fields such as passwords or stack traces.",
        "Headers: Content-Type, caching headers, Location for created resources, security headers, CORS where relevant.",
        "Business rules and side effects: the order really exists after creation, stock decreased, an e-mail event was published, the operation is idempotent where promised.",
        "Non-functional basics: response time within agreed limits, pagination, and rate-limit behaviour."
      ]
    },
    {
      "heading": "Postman collections and environments",
      "points": [
        "A collection groups requests in folders; scripts can run before a request (pre-request) and after the response (tests, written with pm.test and Chai-style pm.expect).",
        "Environments hold values such as baseUrl and tokens per environment (dev, staging). Variables are referenced as {{baseUrl}} in requests.",
        "Chain requests by saving values from a response (for example a created order id) with pm.environment.set or pm.collectionVariables.set and reading them in later requests.",
        "Use data files (CSV or JSON) with the Collection Runner or Newman to run the same request with many input rows."
      ]
    },
    {
      "heading": "Running in CI with Newman",
      "points": [
        "Newman is Postman’s command-line runner. Export or reference the collection and environment and run newman run collection.json -e staging.json.",
        "Use reporters (cli, junit, htmlextra) so results show up in the CI system and failures fail the pipeline.",
        "Inject secrets with --env-var on the command line from CI secret storage instead of storing them in exported files."
      ]
    },
    {
      "heading": "Code-based API tests",
      "points": [
        "Java teams often use REST Assured with JUnit or TestNG: given() sets up the request, when() sends it, then() asserts the response.",
        "JavaScript/TypeScript teams use Playwright’s request fixture, supertest or plain fetch with a test runner; Python teams use requests with pytest.",
        "Code-based tests live with the application in version control, review and CI, and are easier to refactor; Postman is quicker for exploration and for teams without strong coding skills. Many teams use both."
      ]
    }
  ];

  codeTabs: CodeTab[] = [
    {
      "label": "Postman test script",
      "code": "// Tests tab of \"POST {{baseUrl}}/api/orders\"\npm.test('status is 201 Created', () => {\n  pm.response.to.have.status(201);\n});\n\npm.test('Location header points to the new order', () => {\n  pm.expect(pm.response.headers.get('Location')).to.match(/\\/api\\/orders\\/\\d+$/);\n});\n\nconst body = pm.response.json();\n\npm.test('body has the expected fields', () => {\n  pm.expect(body).to.have.property('id');\n  pm.expect(body.status).to.eql('PENDING');\n  pm.expect(body.total).to.be.a('number');\n  pm.expect(body).to.not.have.property('internalNotes');\n});\n\npm.test('responds within 800 ms', () => {\n  pm.expect(pm.response.responseTime).to.be.below(800);\n});\n\n// Save the id for the next request: GET {{baseUrl}}/api/orders/{{orderId}}\npm.environment.set('orderId', body.id);",
      "language": "typescript"
    },
    {
      "label": "Newman in CI",
      "code": "npm install -g newman newman-reporter-htmlextra\n\nnewman run collections/orders.postman_collection.json \\\n  -e environments/staging.postman_environment.json \\\n  --env-var \"token=$API_TOKEN\" \\\n  -d data/orders.csv \\\n  -r cli,junit,htmlextra \\\n  --reporter-junit-export results/newman.xml \\\n  --reporter-htmlextra-export results/newman.html\n# Non-zero exit code when any test fails, so the pipeline fails too",
      "language": "bash"
    },
    {
      "label": "REST Assured (Java)",
      "code": "import static io.restassured.RestAssured.*;\nimport static org.hamcrest.Matchers.*;\n\nclass OrdersApiTest {\n  @org.junit.jupiter.api.Test\n  void createOrderReturns201() {\n    given()\n        .baseUri(System.getenv(\"BASE_URL\"))\n        .auth().oauth2(System.getenv(\"API_TOKEN\"))\n        .contentType(\"application/json\")\n        .body(\"{\\\"sku\\\":\\\"SHIRT-M\\\",\\\"qty\\\":2}\")\n    .when()\n        .post(\"/api/orders\")\n    .then()\n        .statusCode(201)\n        .header(\"Location\", matchesPattern(\".*/api/orders/\\\\d+\"))\n        .body(\"status\", equalTo(\"PENDING\"))\n        .body(\"total\", greaterThan(0f));\n  }\n\n  @org.junit.jupiter.api.Test\n  void missingTokenReturns401() {\n    given().baseUri(System.getenv(\"BASE_URL\"))\n    .when().get(\"/api/orders\")\n    .then().statusCode(401);\n  }\n}",
      "language": "java"
    }
  ];

  mistakes: CommonMistake[] = [
    {
      "title": "Checking only the status code",
      "wrong": "pm.test('ok', () => pm.response.to.have.status(200));",
      "right": "Status + body fields and types (or schema) + key headers +\nbusiness side effect + response time.",
      "explanation": "Many defects return 200 with wrong, missing or leaked data. The body and side effects need assertions too."
    },
    {
      "title": "Only testing the happy path",
      "wrong": "One request per endpoint with valid data.",
      "right": "Per endpoint: valid input, invalid input (400/422), no token (401),\nwrong user (403), unknown id (404), duplicate (409).",
      "explanation": "Error handling and authorisation are where APIs most often fail — and where security bugs hide."
    },
    {
      "title": "Secrets inside exported environments",
      "wrong": "staging.postman_environment.json committed with \"token\": \"eyJhbGci...\"",
      "right": "newman run ... --env-var \"token=$API_TOKEN\"   # from CI secret store",
      "explanation": "Exported files end up in repositories and chat messages. Keep secrets in a secret store and inject them at run time."
    },
    {
      "title": "Hidden dependencies between requests",
      "wrong": "\"Get order\" works only when \"Create order\" ran just before it,\nusing a hard-coded id 1234.",
      "right": "Create order saves pm.environment.set('orderId', body.id);\nGet order uses {{orderId}}; or each test creates its own data.",
      "explanation": "Hard-coded ids and implicit ordering make collections fail when run alone, in another environment or in parallel."
    }
  ];

  challenge: Challenge = {
    "title": "Mini response validator",
    "language": "typescript",
    "playgroundUrl": "https://www.typescriptlang.org/play",
    "description": "Write validate(response, spec). response is { status, headers, body, ms }. spec is { status, maxMs, required: Record<string, \"string\" | \"number\" | \"boolean\">, forbidden: string[] }. Return a list of failure messages: wrong status, response too slow, each required field missing or of the wrong type, and each forbidden field that is present. Return an empty list when everything passes.",
    "hints": [
      "typeof gives \"string\", \"number\" or \"boolean\".",
      "Use \"key in body\" for presence.",
      "Report each problem as its own message."
    ],
    "starterCode": "interface Res { status: number; headers: Record<string, string>; body: Record<string, unknown>; ms: number }\ninterface Spec { status: number; maxMs: number; required: Record<string, 'string' | 'number' | 'boolean'>; forbidden: string[] }\n\nfunction validate(res: Res, spec: Spec): string[] {\n  return []; // TODO\n}",
    "solution": "interface Res { status: number; headers: Record<string, string>; body: Record<string, unknown>; ms: number }\ninterface Spec { status: number; maxMs: number; required: Record<string, 'string' | 'number' | 'boolean'>; forbidden: string[] }\n\nfunction validate(res: Res, spec: Spec): string[] {\n  const failures: string[] = [];\n  if (res.status !== spec.status) failures.push(`status ${res.status}, expected ${spec.status}`);\n  if (res.ms > spec.maxMs) failures.push(`took ${res.ms} ms, limit ${spec.maxMs} ms`);\n  for (const [field, type] of Object.entries(spec.required)) {\n    if (!(field in res.body)) failures.push(`missing field: ${field}`);\n    else if (typeof res.body[field] !== type) failures.push(`${field} should be ${type}, got ${typeof res.body[field]}`);\n  }\n  for (const field of spec.forbidden) {\n    if (field in res.body) failures.push(`forbidden field present: ${field}`);\n  }\n  return failures;\n}\n\nconst spec: Spec = { status: 201, maxMs: 800, required: { id: 'number', status: 'string', total: 'number' }, forbidden: ['passwordHash'] };\nconsole.log(JSON.stringify(validate({ status: 201, headers: {}, body: { id: 7, status: 'PENDING', total: 59.9 }, ms: 120 }, spec)));\nconsole.log(JSON.stringify(validate({ status: 200, headers: {}, body: { id: '7', status: 'PENDING', passwordHash: 'x' }, ms: 950 }, spec)));\n// []\n// [\"status 200, expected 201\",\"took 950 ms, limit 800 ms\",\"id should be number, got string\",\"missing field: total\",\"forbidden field present: passwordHash\"]"
  };

  quiz: QuizQuestion[] = [
    {
      "q": "A request without a token returns 200 and an empty list. What is the likely issue?",
      "options": [
        "Nothing, it is fine",
        "Missing authentication enforcement; expected 401",
        "A performance problem",
        "The response should be 404"
      ],
      "answer": 1,
      "explanation": "Unauthenticated access to a protected resource should be rejected with 401."
    },
    {
      "q": "Which status code is most appropriate after successfully creating a resource?",
      "options": [
        "200",
        "201",
        "204",
        "302"
      ],
      "answer": 1,
      "explanation": "201 Created, usually with a Location header pointing to the new resource."
    },
    {
      "q": "What is Newman?",
      "options": [
        "A Postman mock server",
        "Postman’s command-line collection runner, used in CI",
        "A JSON schema validator",
        "A load testing tool"
      ],
      "answer": 1,
      "explanation": "Newman runs Postman collections from the command line with reporters for CI."
    },
    {
      "q": "How should a Postman request use an id created by a previous request?",
      "options": [
        "Hard-code the id",
        "Save it with pm.environment.set and reference {{orderId}}",
        "Copy it manually each run",
        "Use a random id"
      ],
      "answer": 1,
      "explanation": "Variables make chained requests work in any environment and run."
    }
  ];

  qna: QnaItem[] = [
    {
      "q": "What do you test for a REST API endpoint?",
      "a": "The happy path and expected status code; response body values, required fields, types and schema; important headers such as Content-Type and Location; invalid and boundary input (400/422); authentication and authorisation (401/403, including accessing another user’s resource); unknown resources (404); conflicts and idempotency; side effects in the database or events; response time and pagination; and that no sensitive internal data leaks."
    },
    {
      "q": "Postman or code-based API tests?",
      "a": "Postman is fast for exploring APIs, sharing requests and building tests without much code, and Newman runs collections in CI. Code-based tests (REST Assured, Playwright request, supertest, pytest) live next to the application code, benefit from code review, refactoring and reuse, and scale better for large suites. Many teams explore in Postman and keep the long-term regression suite in code."
    },
    {
      "q": "How do you run API tests in a pipeline securely?",
      "a": "Store collections and environments without secrets in version control, keep tokens and passwords in the CI secret store, and inject them at run time (for example newman --env-var or environment variables read by the test code). Use dedicated test accounts with minimal permissions, publish JUnit results so failures block the pipeline, and avoid logging full responses that may contain personal data."
    }
  ];

  revision: RevisionSummary = {
    "oneLiner": "Test APIs for status, body, schema, headers, auth, errors and side effects; automate with Postman/Newman or code, and keep secrets out of files.",
    "mustKnow": [
      "Check status AND body, headers, schema and side effects.",
      "Negative tests: 400/422, 401, 403, 404, 409.",
      "pm.test with pm.expect; pm.environment.set to chain requests.",
      "newman run with -e, --env-var, -d and reporters.",
      "REST Assured: given().when().then().",
      "Secrets come from CI, never from committed files."
    ],
    "interviewFocus": [
      "List test cases for a create-order endpoint.",
      "Difference between 401 and 403.",
      "How do you run Postman tests in CI?"
    ]
  };
}
