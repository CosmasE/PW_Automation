const { expect } = require("@playwright/test");

class FeaturedListingsPage {
  constructor(page) {
    this.page = page;

    this.listings = page.locator(".MuiCard-root");
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.searchButton = page.getByRole("button", { name: "Start Search" });
    this.bedroomDropdown = page.getByRole("button", { name: "Bedrooms" });
    this.titles = page.locator(".MuiCardContent-root .MuiTypography-h5");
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

  async waitForResults() {
    await this.listings.first().waitFor();
  }

  async getListingCount() {
    await this.listings.first().waitFor({ timeout: 5000 }).catch(() => {});
    return await this.listings.count();
  }

  async getAllListingTitles() {
    await this.titles.first().waitFor();
    return await this.titles.allTextContents();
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

  async getFirstListingGarage() {
    const text = await this.listings
      .first()
      .locator("text=/Garage:\\s*\\d+/")
      .textContent();
    return Number(text.match(/\d+/)[0]);
  }

  async getFirstListingBathrooms() {
    const text = await this.listings
      .first()
      .locator("text=/Bathrooms:\\s*\\d+/")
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

  async getFirstListingData() {
    return {
      title: await this.getFirstListingTitle(),
      bedrooms: await this.getFirstListingBedrooms(),
      garage: await this.getFirstListingGarage(),
      bathrooms: await this.getFirstListingBathrooms(),
      city: await this.getFirstListingCity(),
    };
  }

  async openListingDataByTitle(title) {
    const card = this.page
      .locator(".MuiCardContent-root")
      .filter({ hasText: title })
      .first();

    await card.waitFor();
    const moreInfoBtn = card.getByRole("link", { name: /more info/i });

    await Promise.all([
      this.page.waitForURL(/featured-listings\/\d+/),
      moreInfoBtn.click(),
    ]);
  }
}

module.exports = FeaturedListingsPage;