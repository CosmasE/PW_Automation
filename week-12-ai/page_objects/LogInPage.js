class LogInPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByLabel("Email address");
    this.passwordInput = page.getByLabel("Password");
    this.logInButton = page.getByRole("button", { name: "Login" });
    this.signInHeading = page.getByRole("heading", { name: "Sign in to Delek Homes" });
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await Promise.all([
      this.page.waitForURL(/dashboard/, { timeout: 10000 }),
      this.logInButton.click(),
    ]);
  }
}

module.exports = LogInPage;
