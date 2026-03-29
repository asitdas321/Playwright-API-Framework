// ============================================================
//  API HELPER UTILITY
//  Reusable functions for all API operations
// ============================================================

export class ApiHelper {

  constructor(request, baseURL, headers) {
    this.request = request;
    this.baseURL = baseURL;
    this.headers = headers;
  }

  // ---- GET Request ----
  async get(endpoint) {
    const resp = await this.request.get(`${this.baseURL}${endpoint}`, {
      headers: this.headers,
    });
    return resp;
  }

  // ---- POST Request ----
  async post(endpoint, body) {
    const resp = await this.request.post(`${this.baseURL}${endpoint}`, {
      headers: this.headers,
      data: body,
    });
    return resp;
  }

  // ---- PUT Request ----
  async put(endpoint, body) {
    const resp = await this.request.put(`${this.baseURL}${endpoint}`, {
      headers: this.headers,
      data: body,
    });
    return resp;
  }

  // ---- DELETE Request ----
  async delete(endpoint) {
    const resp = await this.request.delete(`${this.baseURL}${endpoint}`, {
      headers: this.headers,
    });
    return resp;
  }

  // ---- Parse Response JSON ----
  async parseJSON(resp) {
    try {
      return await resp.json();
    } catch {
      return null;
    }
  }

  // ---- Log Response ----
  logResponse(testName, status, body) {
    console.log(`\n📌 [${testName}]`);
    console.log(`   Status : ${status}`);
    console.log(`   Body   :`, JSON.stringify(body, null, 2));
  }

}
