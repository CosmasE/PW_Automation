const { test, expect } = require("../../fixtures/fixtures.js");
const HomePage = require("../../page_objects/HomePage");

test.describe("Home Page - Search", () => {
  test("Should search by title", async ({ page, listing }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.search(listing.title);

    await expect(homePage.listingTitle(listing.title)).toBeVisible();
  });

  test("Should search by bedrooms", async ({ page, listing }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.searchByBedrooms("3+");

    const bedrooms = await homePage.getFirstListingBedrooms();
    await expect(bedrooms).toBeGreaterThanOrEqual(3);
  });

  test("Should search by city", async ({ page, listing }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.searchByCity(listing.city);

    const city = await homePage.getFirstListingCity();
    await expect(city).toBe(listing.city);
  });

  test("Should search by price", async ({ page, listing }) => {
    const homePage = new HomePage(page);
    const price = Number(listing.price);
    const min = price - 5000;
    const max = price + 5000;

    await homePage.goto();

    await expect(async () => {
      await homePage.searchByPrice(min, max);
      await expect(homePage.listings.first()).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 10000 });

    const count = await homePage.getListingCount();
    await expect(count).toBeGreaterThan(0);
  });
});
