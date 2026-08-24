class HomePage {
  constructor(page) {
    this.page = page;
    this.loginLink = page.getByRole("link", { name: "Login" });
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.cityInput = page.getByRole("textbox", { name: "City" });
    this.searchButton = page.getByRole("button", { name: "Start Search" });
    this.bedroomDropdown = page.getByRole("button", { name: "Bedrooms" });
    this.listingCard = page.locator(".MuiCardContent-root");
    this.listings = page.locator(".MuiCard-root");
  }

  listingTitle(title) {
    return this.page.getByText(title);
  }

  async goto() {
    await this.page.goto("/");
  }

  async clickLoginLink() {
    await this.loginLink.click();
  }

  async gotoWithSearch(params) {
    const query = new URLSearchParams({
      price: "0-10000000",
      ...params,
    }).toString();
    await this.page.goto(`/featured-listings?${query}`);
  }

  async search(term) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async searchByBedrooms(bedrooms) {
    await this.bedroomDropdown.click();
    await this.page.getByRole("option", { name: bedrooms }).click();
    await this.searchButton.click();
  }

  async searchByCity(city) {
    await this.cityInput.fill(city);
    await this.searchButton.click();
  }

  async searchByPrice(min, max) {
    await this.page.goto(`/featured-listings?price=${min}-${max}`);
  }

  async getListingCount() {
    await this.listings
      .first()
      .waitFor({ state: "visible", timeout: 5000 })
      .catch(() => {});
    return await this.listings.count();
  }

  async getFirstListingTitle() {
    const title = this.listingCard.first().locator(".MuiTypography-h5");
    await title.waitFor();
    return (await title.textContent()).trim();
  }

  async getFirstListingBedrooms() {
    const text = await this.listingCard
      .first()
      .getByText(/Bedrooms:\s*\d+/)
      .innerText();
    return parseInt(text.replace(/[^0-9]/g, ""), 10);
  }

  async getFirstListingCity() {
    const text = await this.listingCard
      .first()
      .getByText(/City:\s*\S+/)
      .innerText();
    return text.replace("City:", "").trim();
  }
}

module.exports = HomePage;
