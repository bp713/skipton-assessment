# React TypeScript Starter

A starter template for a **React** project using **TypeScript**, with **Jest** for unit testing and **Playwright** for end-to-end (E2E) testing.

---

## Features

- React + TypeScript
- Jest for unit and integration tests
- Playwright for E2E tests

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Running Tests

### Jest (Unit & Integration Tests)

```bash
npm test
```

### Playwright (E2E Tests)

1. **Install Playwright browsers** (needed only once per machine):

```bash
npx playwright install
```

2. **Make sure your dev server is running before running E2E tests**:

```bash
npm start
```

3. **Commands**:

```bash
npm run test:e2e
```

Run tests in headed mode (to see the browser):

```bash
npm run test:e2e:headed
```

Generate and view the HTML test report:

```bash
npm run test:e2e:report
```
