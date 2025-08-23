import { test, expect } from "@playwright/test";

test("homepage displays posts", async ({ page }) => {
  await page.route("**/posts", async (route) => {
    await route.fulfill({
      json: [
        { id: 1, title: "Test Post", body: "Test content", userId: 1 },
        { id: 2, title: "Another Post", body: "More content", userId: 1 },
      ],
    });
  });

  await page.goto("http://localhost:3000");
  await expect(page.getByRole("heading", { name: "Posts" })).toBeVisible();
  await expect(page.getByText("Test Post")).toBeVisible();
});
