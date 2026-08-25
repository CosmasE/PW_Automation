const { expect } = require("@playwright/test");

class HomePage {
  constructor(page) {
    this.page = page;

    this.loginLink = page.getByRole("link", { name: "Login" });
    this.searchBox = page.getByRole("textbox", { name: "Search" });
    this.cityInput = page.getByRole("textbox", { name: "City" });
    this.searchButton = page.getByRole("button", { name: "Start Search" });
    this.bedroomDropdown = page.getByRole("button", { name: "Bedrooms" });
    this.minPriceSlider = page.locator('input[type="range"][data-index="0"]');
    this.darkModeToggle = page.locator('input[type="checkbox"]');

    this.listingCard = page.locator(".MuiCardContent-root");
  }

  async goto() {
    await this.page.goto("/");
  }

  async clickLoginLink() {
    await this.loginLink.click();
  }

  async enableDarkMode() {
    if (!(await this.darkModeToggle.isChecked())) {
      await this.darkModeToggle.click();
    }
  }

  async setMinPrice(value) {
    await this.minPriceSlider.evaluate((el, val) => {
      el.value = val;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }, String(value));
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
    const cards = this.listingCard;
    await cards.first().waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    return await cards.count();
  }

  async getFirstListingTitle() {
    const firstCard = this.listingCard.first();
    return await firstCard.locator(".MuiTypography-h5").innerText();
  }

  async getFirstListingBedrooms() {
    const firstCard = this.listingCard.first();
    const text = await firstCard.getByText(/Bedrooms:\s*\d+/).innerText();
    return parseInt(text.replace(/[^0-9]/g, ""), 10);
  }

  async getFirstListingGarage() {
    const firstCard = this.listingCard.first();
    const text = await firstCard.getByText(/Garage:\s*\d+/).innerText();
    return parseInt(text.replace(/[^0-9]/g, ""), 10);
  }

  async getFirstListingBathrooms() {
    const firstCard = this.listingCard.first();
    const text = await firstCard.getByText(/Bathrooms:\s*\d+/).innerText();
    return parseInt(text.replace(/[^0-9]/g, ""), 10);
  }

  async getFirstListingCity() {
    const firstCard = this.listingCard.first();
    const text = await firstCard.getByText(/City:\s*\S+/).innerText();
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

  async openFirstListingDetails() {
    const firstCard = this.listingCard.first();
    const moreInfoBtn = firstCard.getByRole("link", { name: /more info/i });

    await Promise.all([
      this.page.waitForURL(/featured-listings\/\d+/),
      moreInfoBtn.click(),
    ]);
  }
}

module.exports = HomePage;