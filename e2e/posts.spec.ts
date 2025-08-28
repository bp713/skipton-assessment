import { test, expect } from "@playwright/test";

const mockPosts = [
  { id: 1, title: "Test Post", body: "Test content", userId: 1 },
  { id: 2, title: "Another Post", body: "More content", userId: 1 },
];

test.describe("Posts Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/posts", async (route) => {
      await route.fulfill({ json: mockPosts });
    });
  });

  test("displays posts page correctly", async ({ page }) => {
    await page.goto("http://localhost:3000");

    // Check page structure
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("header")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Posts" })).toBeVisible();
    await expect(page.getByRole("list")).toBeVisible();
    
    // Check posts content
    await expect(page.getByText("Test Post")).toBeVisible();
    await expect(page.getByText("Test content")).toBeVisible();
    await expect(page.getByText("Another Post")).toBeVisible();
    await expect(page.getByText("More content")).toBeVisible();
  });
});
