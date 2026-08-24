const { test, expect } = require("../../fixtures/fixtures.js");
const HomePage = require("../../page_objects/HomePage");
const LogInPage = require("../../page_objects/LogInPage");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.describe("login", () => {
  test("admin can log in through the UI", async ({ page }) => {
    const home = new HomePage(page);
    const login = new LogInPage(page);
    const dashboard = new DashBoardPage(page);

    await home.goto();
    await home.clickLoginLink();
    await login.login(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);

    await expect(dashboard.userRole).toBeVisible();
  });

  test("admin can log out after API login", async ({ page, apiToken }) => {
    const dashboard = new DashBoardPage(page);
    const login = new LogInPage(page);

    await page.addInitScript((token) => {
      window.localStorage.setItem("accessToken", token);
    }, apiToken);

    await page.goto("/dashboard/user/profile");
    await expect(dashboard.userRole).toBeVisible();

    await dashboard.avatar.click();
    await dashboard.logout.click();

    await expect(login.signInHeading).toBeVisible();
  });
});
