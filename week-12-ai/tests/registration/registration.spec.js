const { faker } = require("@faker-js/faker");
const { test, expect } = require("../../fixtures/fixtures.js");
const HomePage = require("../../page_objects/HomePage");
const RegistrationPage = require("../../page_objects/RegistrationPage");
const DashBoardPage = require("../../page_objects/DashBoardPage");

function generateAccount() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const email = `testuser_${Date.now()}_${faker.string.alphanumeric(6)}@example.com`.toLowerCase();
  const password = `Test${Date.now()}@1a`;
  return { firstName, lastName, email, password };
}

test.describe("registration", () => {
  test("Should register a new account", async ({ page }) => {
    const home = new HomePage(page);
    const registration = new RegistrationPage(page);
    const dashboard = new DashBoardPage(page);
    const { firstName, lastName, email, password } = generateAccount();

    await home.goto();
    await registration.registerLink.click();
    await registration.register(firstName, lastName, email, password);

    await expect(dashboard.loggedInRole).toBeVisible();
    await expect(dashboard.userFullName).toContainText(firstName);
  });

  test("Should not register with an already existing email account", async ({
    page,
  }) => {
    const home = new HomePage(page);
    const registration = new RegistrationPage(page);
    const dashboard = new DashBoardPage(page);
    const account = generateAccount();

    await home.goto();
    await registration.registerLink.click();
    await registration.register(
      account.firstName,
      account.lastName,
      account.email,
      account.password,
    );
    await expect(dashboard.loggedInRole).toBeVisible();

    await dashboard.avatar.click();
    await dashboard.logout.click();

    await home.goto();
    await registration.registerLink.click();
    await registration.register(
      account.firstName,
      account.lastName,
      account.email,
      account.password,
    );

    await expect(registration.validationFailedMessage).toBeVisible();
    await expect(registration.registerHeading).toBeVisible();
  });

  test("Should not register without filling in the required fields", async ({
    page,
  }) => {
    const home = new HomePage(page);
    const registration = new RegistrationPage(page);

    await home.goto();
    await registration.registerLink.click();
    await registration.registerButton.click();

    await expect(registration.firstNameRequired).toBeVisible();
    await expect(registration.lastNameRequired).toBeVisible();
    await expect(registration.emailRequired).toBeVisible();
    await expect(registration.passwordRequired).toBeVisible();
    await expect(registration.registerHeading).toBeVisible();
  });
});
