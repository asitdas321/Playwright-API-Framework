# 🚀 API Automation Framework — Playwright + JavaScript

## 📁 Project Structure

```
api-framework/
├── config/
│   ├── env.config.js         → Base URLs for each environment
│   └── headers.config.js     → API headers (clientid, apikey)
├── test-data/
│   ├── service1.data.js      → Test data for Service 1
│   └── service2.data.js      → Test data for Service 2
├── tests/
│   ├── service1.spec.js      → Service 1 test cases (GET, POST, PUT)
│   └── service2.spec.js      → Service 2 test cases (GET, POST, PUT)
├── utils/
│   └── api.helper.js         → Reusable API helper functions
├── reports/
│   ├── html-report/          → Playwright HTML report output
│   └── allure-results/       → Allure report output
├── .env.example              → Template for environment variables
├── .gitignore
├── package.json
└── playwright.config.js      → Main Playwright configuration
```

---

## ⚙️ Setup Instructions

### 1. Install Node.js
Download LTS from https://nodejs.org

### 2. Clone / Download the project
```bash
cd your-project-folder
```

### 3. Install dependencies
```bash
npm install
npx playwright install
```

### 4. Install Allure CLI (for Allure reports)
```bash
npm install -g allure-commandline
```

### 5. Setup your .env file
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your real credentials
```

---

## ▶️ Running Tests

```bash
# Run all tests (default: dev environment)
npm test

# Run on specific environment
npm run test:dev
npm run test:preview
npm run test:prod

# Run specific service only
npm run test:service1
npm run test:service2
```

---

## 📊 Viewing Reports

### HTML Report
```bash
npm run report:html
```

### Allure Report
```bash
npm run report:allure
```

---

## 🔐 Switching Environments

Edit `.env` file:
```
ENV=dev       # development
ENV=preview   # preview / staging
ENV=prod      # production
```

Or pass inline via CLI:
```bash
ENV=prod npx playwright test
```

---

## 🔒 SSL Certificate Fix
`ignoreHTTPSErrors: true` is already set in `playwright.config.js` — no action needed.

---

## ➕ Adding a New Service

1. Add base URLs in `config/env.config.js`
2. Add headers in `config/headers.config.js`
3. Add test data in `test-data/serviceN.data.js`
4. Create tests in `tests/serviceN.spec.js`
