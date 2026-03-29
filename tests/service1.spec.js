// ============================================================
//  SERVICE 1 - Activities API Tests
//  Covers: GET, POST, PUT operations
// ============================================================

import { test, expect } from "@playwright/test";
import { ApiHelper } from "../utils/api.helper.js";
import { ENV } from "../config/env.config.js";
import { headers } from "../config/headers.config.js";
import { service1Data } from "../test-data/service1.data.js";

// ---- Shared API Helper instance ----
let api;

test.beforeEach(async ({ request }) => {
  api = new ApiHelper(request, ENV.baseURL_service1, headers.service1);
});

// ================================================================
//  GET TESTS
// ================================================================
test.describe("Service1 - GET Operations", () => {

  test("GET all activities - should return 200 and array", async () => {
    const resp = await api.get("/Activities");
    const body = await api.parseJSON(resp);
    api.logResponse("GET All Activities", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(resp.ok()).toBeTruthy();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("GET activity by valid ID - should return single activity", async () => {
    const resp = await api.get(`/Activities/${service1Data.get.validId}`);
    const body = await api.parseJSON(resp);
    api.logResponse("GET Activity by ID", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(body).toHaveProperty("id", service1Data.get.validId);
    expect(body).toHaveProperty("title");
    expect(body).toHaveProperty("completed");
  });

  test("GET activity by invalid ID - should return 404", async () => {
    const resp = await api.get(`/Activities/${service1Data.get.invalidId}`);
    api.logResponse("GET Activity Invalid ID", resp.status(), null);

    expect(resp.status()).toBe(404);
  });

});

// ================================================================
//  POST TESTS
// ================================================================
test.describe("Service1 - POST Operations", () => {

  test("POST create new activity - should return 200 with body", async () => {
    const resp = await api.post("/Activities", service1Data.post.valid);
    const body = await api.parseJSON(resp);
    api.logResponse("POST Create Activity", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(resp.ok()).toBeTruthy();
    expect(body).toHaveProperty("title", service1Data.post.valid.title);
    expect(body).toHaveProperty("completed", service1Data.post.valid.completed);
  });

  test("POST create completed activity - should return 200", async () => {
    const resp = await api.post("/Activities", service1Data.post.completed);
    const body = await api.parseJSON(resp);
    api.logResponse("POST Completed Activity", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(body).toHaveProperty("completed", true);
  });

});

// ================================================================
//  PUT TESTS
// ================================================================
test.describe("Service1 - PUT Operations", () => {

  test("PUT update activity - should return 200 with updated data", async () => {
    const resp = await api.put(
      `/Activities/${service1Data.put.updateActivity.id}`,
      service1Data.put.updateActivity
    );
    const body = await api.parseJSON(resp);
    api.logResponse("PUT Update Activity", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(resp.ok()).toBeTruthy();
    expect(body).toHaveProperty("title", service1Data.put.updateActivity.title);
    expect(body).toHaveProperty("completed", service1Data.put.updateActivity.completed);
  });

});
