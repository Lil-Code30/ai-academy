// A simple API client for making requests to a REST API
export class MyApiClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(
    apikey: string,
    baseUrl = "https://api.openweathermap.org/data/2.5/weather",
  ) {
    this.apiKey = apikey;
    this.baseUrl = baseUrl;
  }

  // A helper method to make GET requests to the API
  async get(path: string, params = {}) {
    const url = new URL(`${this.baseUrl}${path}`);

    // adding parameters to the URL
    Object.entries(params).forEach(([key, value]) =>
      url.searchParams.append(key, String(value)),
    );

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
    });

    if (!res.ok) {
      throw new Error(
        `API request failed with status ${res.status}: ${await res.text()}`,
      );
    }

    return res.json();
  }

  // A helper method to make POST requests to the API
  async post(path: string, body: unknown) {
    const url = new URL(`${this.baseUrl}${path}`);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(
        `API request failed with status ${res.status}: ${await res.text()}`,
      );
    }

    return res.json();
  }
}
