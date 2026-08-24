const base = require("@playwright/test");
const { faker } = require("@faker-js/faker");
const UserApi = require("../api/user.api.js");
const ListingApi = require("../api/listing.api.js");

function generateListingData(overrides = {}) {
  return {
    title: `Kw${faker.string.alphanumeric({ length: 20 })}`,
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: `QaCity${Date.now()}`,
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode("#####"),
    price: faker.number.int({ min: 550000, max: 900000 }),
    bedrooms: faker.number.int({ min: 3, max: 6 }),
    bathrooms: faker.number.int({ min: 1, max: 4 }),
    garage: faker.number.int({ min: 0, max: 3 }),
    sqft: faker.number.int({ min: 500, max: 5000 }),
    lotSize: faker.number.int({ min: 1000, max: 10000 }),
    isPublished: true,
    ...overrides,
  };
}

exports.test = base.test.extend({
  apiToken: async ({ request }, use) => {
    const userApi = new UserApi(request);
    const token = await userApi.login(
      process.env.ADMIN_EMAIL,
      process.env.ADMIN_PASSWORD,
    );
    await use(token);
  },

  listingApi: async ({ request, apiToken }, use) => {
    await use(new ListingApi(request, apiToken));
  },

  listing: async ({ listingApi }, use) => {
    const listing = await listingApi.createListing(generateListingData());
    await use(listing);
    await listingApi.deleteListing(listing.id);
  },
});

exports.expect = base.expect;
