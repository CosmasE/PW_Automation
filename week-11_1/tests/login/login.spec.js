// tests/login.spec.js
const { test, expect } = require("../../fixtures/fixtures.js");
const HomePage = require("../../page_objects/HomePage");
const LogInPage = require("../../page_objects/LogInPage");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.describe("login", () => {
  test("verify login with existing account as an admin", async ({ page }) => {
    const home = new HomePage(page);
    const login = new LogInPage(page);
    const dashboard = new DashBoardPage(page);

    await page.goto("/");
    await home.clickLoginLink();
    await login.login(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);

    await expect(dashboard.userFullName).toHaveText("Admin Adminuk");
    await expect(dashboard.userRole).toHaveText("role: admin");
  });

  test("Verify user can log out", async ({ page, apiToken }) => {
    const dashboard = new DashBoardPage(page);

    await page.addInitScript((token) => {
      window.localStorage.setItem("accessToken", token);
    }, apiToken);

    await page.goto("/dashboard/user/profile");

    await expect(dashboard.userFullName).toHaveText("Admin Adminuk");
    await expect(dashboard.userRole).toHaveText("role: admin");

    await dashboard.avatar.click();
    await dashboard.logout.click();

    await expect(page.getByText("Sign in to Delek Homes")).toBeVisible();
  });
});