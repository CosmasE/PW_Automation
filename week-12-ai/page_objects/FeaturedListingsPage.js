class FeaturedListingsPage {
  constructor(page) {
    this.page = page;
    this.listings = page.locator(".MuiCard-root");
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.cityInput = page.getByRole("textbox", { name: "City" });
    this.searchButton = page.getByRole("button", { name: "Start Search" });
    this.bedroomDropdown = page.getByRole("button", { name: "Bedrooms" });
    this.titles = page.locator(".MuiCardContent-root .MuiTypography-h5");
  }

  listingTitle(title) {
    return this.page.getByText(title);
  }

  async goto() {
    await this.page.goto("/featured-listings");
  }

  async gotoWithSearch(params) {
    const query = new URLSearchParams({
      price: "0-10000000",
      ...params,
    }).toString();
    await this.page.goto(`/featured-listings?${query}`);
  }

  async searchByKeyword(keyword) {
    await this.searchBox.fill(keyword);
    await this.searchButton.click();
  }

  async searchByBedrooms(value) {
    await this.bedroomDropdown.click();
    await this.page.getByRole("option", { name: value }).click();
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
    await this.listings.first().waitFor({ timeout: 5000 }).catch(() => {});
    return await this.listings.count();
  }

  async getFirstListingTitle() {
    const title = this.titles.first();
    await title.waitFor();
    return (await title.textContent()).trim();
  }

  async getFirstListingBedrooms() {
    const text = await this.listings
      .first()
      .locator("text=/Bedrooms:\\s*\\d+/")
      .textContent();
    return Number(text.match(/\d+/)[0]);
  }

  async getFirstListingCity() {
    const text = await this.listings
      .first()
      .locator("text=City:")
      .textContent();
    return text.replace("City:", "").trim();
  }
}

module.exports = FeaturedListingsPage;
