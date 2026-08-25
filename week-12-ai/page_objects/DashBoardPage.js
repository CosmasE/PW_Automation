class DashBoardPage {
  constructor(page) {
    this.page = page;
    this.userFullName = page.locator("h6.MuiTypography-subtitle2");
    this.userRole = page.getByText(/role:\s*admin/i);
    this.loggedInRole = page.getByText(/role:/i);
    this.avatar = page.getByRole("banner").getByRole("button");
    this.logout = page.getByRole("menuitem", { name: /logout/i });
  }
}

module.exports = DashBoardPage;
