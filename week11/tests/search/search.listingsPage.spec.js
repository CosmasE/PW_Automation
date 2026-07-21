const { test, expect } = require("../../fixtures/fixtures.js");
const FeaturedListingsPage = require("../../page_objects/FeaturedListingsPage");
const ListingDetailsPage = require("../../page_objects/ListingDetailsPage");

test.describe("Featured Listings Page - Search", () => {
  test("Should search by title", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    await featuredListingsPage.goto();
    await featuredListingsPage.searchByKeyword(listing.title);

    const firstTitle = await featuredListingsPage.getFirstListingTitle();

    await expect(firstTitle).toContain(listing.title);
  });

  test("Should search by bedrooms", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    await featuredListingsPage.goto();
    await featuredListingsPage.searchByBedrooms("3");

    const bedrooms = await featuredListingsPage.getFirstListingBedrooms();

    await expect(bedrooms).toBeGreaterThanOrEqual(3);
  });

  test("Should search by city", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    const detailsPage = new ListingDetailsPage(page);

    await featuredListingsPage.gotoWithSearch({ city: listing.city });
    const cardData = await featuredListingsPage.getFirstListingData();
    await featuredListingsPage.openListingDataByTitle(cardData.title);
    await detailsPage.waitForPage();

    await expect(detailsPage.title).toHaveText(cardData.title);
    await expect(detailsPage.bedroomsLocator).toContainText(`${cardData.bedrooms}`);
    await expect(detailsPage.garageLocator).toContainText(`${cardData.garage}`);
    await expect(detailsPage.bathroomsLocator).toContainText(`${cardData.bathrooms}`);
  });

  test("Should search by price", async ({ page, listing }) => {
    const featuredListingsPage = new FeaturedListingsPage(page);
    const price = Number(listing.price);
    const min = price - 1000;
    const max = price + 1000;

    await expect(async () => {
      await featuredListingsPage.gotoWithSearch({ price: `${min}-${max}` });
      await expect(featuredListingsPage.listings.first()).toBeVisible({ timeout: 2000 });
    }).toPass({ timeout: 10000 });

    const count = await featuredListingsPage.getListingCount();

    await expect(count).toBeGreaterThan(0);
  });
});