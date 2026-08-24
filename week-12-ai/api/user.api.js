class UserApi {
  constructor(request) {
    this.request = request;
  }

  async login(email, password) {
    const response = await this.request.post("/api/users/login", {
      data: { email, password },
    });

    if (!response.ok()) {
      const status = response.status();
      const body = await response.text();
      throw new Error(`Login failed (${status}): ${body}`);
    }

    const body = await response.json();
    if (!body.accessToken) {
      throw new Error(
        `Login succeeded but no accessToken in response: ${JSON.stringify(body)}`,
      );
    }
    return body.accessToken;
  }
}

module.exports = UserApi;
