class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.registerLink = page.getByRole("link", { name: "Register" });
    this.firstNameInput = page.getByLabel("First Name");
    this.lastNameInput = page.getByLabel("Last Name");
    this.emailInput = page.getByLabel("Email address");
    this.passwordInput = page.getByLabel("password");
    this.registration = page.getByRole("button", { name: "Register" });
  }

  async register(firstName, lastName, email, password) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.registration.click();
  }
}

module.exports = RegistrationPage;