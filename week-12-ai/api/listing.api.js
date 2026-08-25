const fs = require("fs");
const path = require("path");

class ListingApi {
  constructor(request, token) {
    this.request = request;
    this.token = token;
  }

  async createListing(listingData) {
    const imagePath = path.resolve(__dirname, "../test_data/house-small.jpg");

    const response = await this.request.post("/api/estate-objects", {
      headers: { Authorization: `Bearer ${this.token}` },
      multipart: {
        title: listingData.title,
        description: listingData.description,
        address: listingData.address,
        city: listingData.city,
        state: listingData.state,
        zipCode: listingData.zipCode,
        price: String(listingData.price),
        bedrooms: String(listingData.bedrooms),
        bathrooms: String(listingData.bathrooms),
        garage: String(listingData.garage),
        sqft: String(listingData.sqft),
        lotSize: String(listingData.lotSize),
        isPublished: String(listingData.isPublished),
        images: fs.createReadStream(imagePath),
      },
    });

    if (!response.ok()) {
      const status = response.status();
      const body = await response.text();
      throw new Error(`Create listing failed (${status}): ${body}`);
    }
    return await response.json();
  }

  async deleteListing(id) {
    const response = await this.request.delete(`/api/estate-objects/${id}`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    if (!response.ok()) {
      throw new Error(`Delete listing failed (${response.status()})`);
    }
  }
}

module.exports = ListingApi;
