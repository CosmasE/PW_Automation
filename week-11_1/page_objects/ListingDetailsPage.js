const { expect } = require("@playwright/test");

class ListingDetailsPage {
  constructor(page) {
    this.page = page;

    this.title = page.getByRole("heading", { level: 3 });
    this.bedroomsLocator = page.locator("text=/Bedrooms:\\s*\\d+/");
    this.garageLocator = page.locator("text=/Garage:\\s*\\d+/");
    this.bathroomsLocator = page.locator("text=/Bathrooms:\\s*\\d+/");
  }

  async waitForPage() {
    await this.title.waitFor();
  }

  async getTitle() {
    await this.title.waitFor();
    return (await this.title.textContent()).trim();
  }

  async getBedrooms() {
    const text = await this.bedroomsLocator.first().textContent();
    return Number(text.match(/\d+/)[0]);
  }

  async getGarage() {
    const text = await this.garageLocator.first().textContent();
    return Number(text.match(/\d+/)[0]);
  }

  async getBathrooms() {
    const text = await this.bathroomsLocator.first().textContent();
    return Number(text.match(/\d+/)[0]);
  }

  async getAllData() {
    return {
      title: await this.getTitle(),
      bedrooms: await this.getBedrooms(),
      garage: await this.getGarage(),
      bathrooms: await this.getBathrooms(),
    };
  }
}

module.exports = ListingDetailsPage;