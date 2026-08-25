const { test, expect } = require("@playwright/test");
const HomePage = require("../../page_objects/HomePage");
const RegistrationPage = require("../../page_objects/RegistrationPage");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.beforeEach(async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
});

test.describe("Register", () => {
  test("Should register a new account", async ({ page }) => {
    const registration = new RegistrationPage(page);
    const dashboard = new DashBoardPage(page);

    const email = `testuser_${Date.now()}@test.com`;

    await page.goto("/");

    await registration.registerLink.click();

    await registration.register("testuser", "testuser", email, "Testing@123");

    await expect(dashboard.userFullName).toContainText("testuser");
  });

  test("Should not register with an already existing email account", async ({
    page,
  }) => {
    const registration = new RegistrationPage(page);
    await page.goto("/");

    await registration.registerLink.click();

    await registration.register(
      "testuser",
      "testuser",
      "cosmasenya25@gmail.com",
      "Testing@123",
    );

    await expect(page.getByText("Input data validation failed")).toBeVisible();

    await expect(page.getByText("Register as Realtor")).toBeVisible();
  });

  test("Should not register without filling in the required fields", async ({
    page,
  }) => {
    const registration = new RegistrationPage(page);
    await page.goto("/");

    await registration.registerLink.click();
    await registration.registration.click();

    await expect(page.getByText("First name required")).toBeVisible();
    await expect(page.getByText("Last name required")).toBeVisible();
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();

    await expect(page.getByText("Register as Realtor")).toBeVisible();
  });
});