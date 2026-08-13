class DashBoardPage {
  constructor(page) {
    this.page = page;
    this.userFullName = page.locator("h6.MuiTypography-subtitle2");
    this.userRole = page.locator("a p.MuiTypography-body2");
    this.avatar = page.locator("button div img.MuiAvatar-img");
    this.logout = page.locator("li.MuiMenuItem-gutters");
  }
}

module.exports = DashBoardPage;