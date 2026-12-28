import { test, expect } from "@playwright/test";

test.describe("ZIKA Authentication E2E", () => {
  test("loads login page and validates empty submission", async ({ page }) => {
    await page.goto("/en/login");
    await expect(page.locator("h1")).toContainText("Sign in");
    await page.click('button[type="submit"]');
    // HTML5 validation or error state check
    await expect(page.locator("#login-email")).toHaveAttribute("required", "");
  });

  test("loads registration page and validates password fields", async ({ page }) => {
    await page.goto("/en/register");
    await expect(page.locator("h1")).toContainText("Create account");
    await expect(page.locator("#register-email")).toBeVisible();
    await expect(page.locator("#register-password")).toBeVisible();
    await expect(page.locator("#register-confirm-password")).toBeVisible();
  });

  test("loads forgot password page", async ({ page }) => {
    await page.goto("/en/forgot-password");
    await expect(page.locator("h1")).toContainText("Reset password");
    await expect(page.locator("#recovery-email")).toBeVisible();
  });

  test("supports Amharic localization on login", async ({ page }) => {
    await page.goto("/am/login");
    await expect(page.locator("h1")).toContainText("ግባ");
  });
});
