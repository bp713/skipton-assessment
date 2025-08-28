/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  extends: ["plugin:playwright/recommended"],
  env: {
    node: true,
  },
};
