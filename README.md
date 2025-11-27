# Playwright API Framework JS Full

A **JavaScript-based Playwright API automation framework** with best practices for API testing, logging, environment management, and CI/CD integration.

---

## Features

- **JavaScript Only:** No TypeScript required, easy for JS developers.
- **Environment Management:** Uses `.env` file with `dotenv` for credentials, URLs, and tokens.
- **Logging:** Winston logging for info, warnings, and errors with timestamped logs.
- **API Service Layer:** Reusable service classes for all API endpoints.
- **Fixtures:** Centralized authentication token management for API tests.
- **Playwright API Tests:** Well-structured, modular, and CI-ready.
- **GitHub Actions CI/CD:** Automatically run API tests on push and pull requests.

---

## Folder Structure

```
playwright-api-framework-js-full/
│
├── package.json
├── playwright.config.js
├── .gitignore
├── .env
├── README.md
│
├── fixtures/
│   └── auth.fixture.js
│
├── services/
│   └── user.service.js
│
├── tests/
│   └── api/
│       └── user.api.spec.js
│
├── utils/
│   ├── logger.js
│   └── env.js
│
└── .github/
    └── workflows/
        └── ci.yml
```

---

## Diagram Flow

```
+-----------------+
|  .env Config    | --> Stores BaseURL, credentials
+-----------------+
          |
          v
+-----------------+
|  Utils          | --> logger.js, env.js
+-----------------+
          |
          v
+-----------------+
|  Fixtures       | --> Auth token generation
+-----------------+
          |
          v
+-----------------+
|  Services       | --> API wrapper classes
+-----------------+
          |
          v
+-----------------+
|  Tests          | --> API test scripts using Playwright
+-----------------+
          |
          v
+-----------------+
|  GitHub Actions | --> CI/CD execution
+-----------------+
```

---

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd playwright_api_testing
```

Install dependencies:

```bash
npm install
npx playwright install
```

---

## Run Tests

Run all tests:

```bash
npm test
```

Run only API project tests:

```bash
npm run test:api
```

---

## Add Environment Variables

Create `.env` file at the root:

```
BASE_URL=https://reqres.in
TEST_USER_EMAIL=eve.holt@reqres.in
TEST_USER_PASSWORD=cityslicka
```

> You can use GitHub Secrets for CI/CD in `ci.yml`.

---

## Logging

Logs are saved in `logs/test.log` using **Winston**. Console logs are also colorized for easier debugging.

---

## CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs the API tests automatically on:

- Push to `main` branch
- Pull requests

Secrets required:

- `BASE_URL`
- `TEST_USER_EMAIL`
- `TEST_USER_PASSWORD`

---

## Notes

- Extend the `services` folder for new API endpoints.
- Use fixtures for reusable tokens or shared data.
- Logging and environment management are already integrated for scalable testing.
