# Skipton Building Society Assessment

A simple app that fetches posts from JSON placeholder and displays them in a list.

## Features

- **Post Display**: Clean card-based layout for posts
- **Responsive Pagination**: Adapts posts per page based on screen size (4/6/9)
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: WCAG compliant with ARIA labels, focus management, and keyboard navigation
- **Error Handling**: Graceful loading and error states

## Testing Strategy

**Following the Testing Pyramid:**

- **Unit Tests**: Individual components and hooks with jest-axe accessibility testing
- **Integration Tests**: Page-level component interactions and user workflows
- **E2E Tests**: Complete user journeys with Playwright
- **Accessibility**: Comprehensive a11y testing at all levels

## Potential Improvements

I kept the app intentionally simple for this tech test, but for an enterprise-scale application I would consider:

- **Data fetching & caching**: Use something like React Query for built-in caching, retries, background refetching, and request deduplication.
- **User experience**: Add skeleton loaders or shimmer placeholders instead of plain "Loading..." text for smoother perceived performance.
- **Error resilience**: Wrap key components in an `ErrorBoundary` with a user-friendly fallback UI.
- **Error handling**: Differentiate between error types (404 not found, 500 server error, timeouts) and provide actionable messages or retry options.
- **State management**: Currently, local state and custom hooks are sufficient. For more complex scenarios, a global state library like Redux could be considered.
- **Performance optimizations**:
  - Memoize frequently re-rendered components (`React.memo` for `PostCard` / `PostCardList`).
  - Defer loading non-critical components with `React.lazy` and `Suspense`.
  - Virtualization (react-window) is not required here because pagination already limits DOM size, but would be useful if switching to infinite scroll with large datasets.
- **Accessibility**: Expand beyond basic focus management with skip links, reduced motion support, and richer screen reader announcements using `aria-live`.
- **Telemetry**: Add production insights including error tracking, performance metrics, and user analytics to monitor app health and user experience.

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

### Code Quality

```bash
npm run lint
```

Linting is configured with ESLint, TypeScript, and Testing Library rules to maintain code quality and consistency.
