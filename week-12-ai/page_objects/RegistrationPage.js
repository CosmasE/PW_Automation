class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.registerLink = page.getByRole("link", { name: "Register" });
    this.firstNameInput = page.getByLabel("First name");
    this.lastNameInput = page.getByLabel("Last name");
    this.emailInput = page.getByLabel("Email address");
    this.passwordInput = page.getByLabel("Password");
    this.registerButton = page.getByRole("button", { name: "Register" });
    this.realtorCheckbox = page.getByRole("checkbox", { name: "Register as Realtor" });
    this.firstNameRequired = page.getByText("First name required");
    this.lastNameRequired = page.getByText("Last name required");
    this.emailRequired = page.getByText("Email is required");
    this.passwordRequired = page.getByText("Password is required");
    this.validationFailedMessage = page.getByText("Input data validation failed");
    this.registerHeading = page.getByRole("heading", {
      name: "Get started absolutely free.",
    });
  }

  async register(firstName, lastName, email, password) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.registerButton.click();
  }
}

module.exports = RegistrationPage;
