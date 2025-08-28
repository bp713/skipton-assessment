# Skipton Building Society Assessment

A simple app that fetches posts from JSON placeholder and displays them in a list.

## Features

Displays Posts on Cards.
Uses Pagination to limit the number displayed on one screen at any time.
Number of cards and layout is responsive to screen size
Accessibility has been considered. Adding appropriate aria labels and controlling focus when switching pages.

## Testing

Tests have been added following the Testing Pyramid.
A high level End to End tests has been added using playwright.
A few Integration tests have been added at the page level.
Add Unit Tests to each component and hook.
Also added jest-axe tests to check accessibility.

---

## Tools

- React + TypeScript
- Jest for unit and integration tests
- Playwright for E2E tests
- Tailwind for styling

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
