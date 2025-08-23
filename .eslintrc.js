/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  env: { node: true },
  extends: ["react-app", "@typescript-eslint/recommended"],
  overrides: [
    {
      // React unit tests
      files: ["**/__tests__/**/*.ts", "**/__tests__/**/*.tsx"],
      env: { jest: true, browser: true },
      extends: ["plugin:testing-library/react", "plugin:jest/recommended"],
      plugins: ["testing-library", "jest"],
    },
    {
      // Playwright E2E tests
      files: ["e2e/**/*.ts", "e2e/**/*.spec.ts", "e2e/**/*.e2e.ts"],
      env: { node: true },
      extends: ["plugin:playwright/recommended"],
      plugins: ["playwright"],
    },
  ],
};
