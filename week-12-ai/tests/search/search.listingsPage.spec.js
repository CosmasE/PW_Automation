const { test, expect } = require("../../fixtures/fixtures.js");
const FeaturedListingsPage = require("../../page_objects/FeaturedListingsPage");

test.describe("Featured Listings Page - Search", () => {
  test("Should search by title", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    await featuredListingsPage.goto();
    await featuredListingsPage.searchByKeyword(listing.title);

    await expect(featuredListingsPage.listingTitle(listing.title)).toBeVisible();
  });

  test("Should search by bedrooms", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    await featuredListingsPage.goto();
    await featuredListingsPage.searchByBedrooms("3+");

    const bedrooms = await featuredListingsPage.getFirstListingBedrooms();
    await expect(bedrooms).toBeGreaterThanOrEqual(3);
  });

  test("Should search by city", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    await featuredListingsPage.goto();
    await featuredListingsPage.searchByCity(listing.city);

    const city = await featuredListingsPage.getFirstListingCity();
    await expect(city).toBe(listing.city);
  });

  test("Should search by price", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    const price = Number(listing.price);
    const min = price - 1000;
    const max = price + 1000;

    await expect(async () => {
      await featuredListingsPage.searchByPrice(min, max);
      await expect(featuredListingsPage.listings.first()).toBeVisible({
        timeout: 2000,
      });
    }).toPass({ timeout: 10000 });

    const count = await featuredListingsPage.getListingCount();
    await expect(count).toBeGreaterThan(0);
  });
});
