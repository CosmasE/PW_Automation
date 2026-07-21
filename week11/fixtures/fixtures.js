const base = require("@playwright/test");
const { faker } = require("@faker-js/faker");
const UserApi = require("../api/user.api.js");
const ListingApi = require("../api/listing.api.js");
const credentials = require("../test_data/userCredentials.json");

function generateListingData(overrides = {}) {
  return {
    title: faker.location.streetAddress(),
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode(),
    price: faker.number.int({ min: 100000, max: 900000 }),
    bedrooms: faker.number.int({ min: 1, max: 6 }),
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
    const token = await userApi.login(credentials.admin.email, credentials.admin.password);
    await use(token);
  },

  listingApi: async ({ request, apiToken }, use) => {
    const listingApi = new ListingApi(request, apiToken);
    await use(listingApi);
  },

  listing: async ({ listingApi }, use) => {
    const listingData = generateListingData();
    const listing = await listingApi.createListing(listingData);

    await use(listing);

    await listingApi.deleteListing(listing.id);
  },
});

exports.expect = base.expect;