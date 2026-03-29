// ============================================================
//  SERVICE 2 - Posts API Tests
//  Covers: GET, POST, PUT operations
// ============================================================

import { test, expect } from "@playwright/test";
import { ApiHelper } from "../utils/api.helper.js";
import { ENV } from "../config/env.config.js";
import { headers } from "../config/headers.config.js";
import { service2Data } from "../test-data/service2.data.js";

// ---- Shared API Helper instance ----
let api;

test.beforeEach(async ({ request }) => {
  api = new ApiHelper(request, ENV.baseURL_service2, headers.service2);
});

// ================================================================
//  GET TESTS
// ================================================================
test.describe("Service2 - GET Operations", () => {

  test("GET all posts - should return 200 and array", async () => {
    const resp = await api.get("/posts");
    const body = await api.parseJSON(resp);
    api.logResponse("GET All Posts", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(resp.ok()).toBeTruthy();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test("GET post by valid ID - should return single post", async () => {
    const resp = await api.get(`/posts/${service2Data.get.validId}`);
    const body = await api.parseJSON(resp);
    api.logResponse("GET Post by ID", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(body).toHaveProperty("id", service2Data.get.validId);
    expect(body).toHaveProperty("title");
    expect(body).toHaveProperty("body");
    expect(body).toHaveProperty("userId");
  });

  test("GET post by invalid ID - should return 404", async () => {
    const resp = await api.get(`/posts/${service2Data.get.invalidId}`);
    api.logResponse("GET Post Invalid ID", resp.status(), null);

    expect(resp.status()).toBe(404);
  });

});

// ================================================================
//  POST TESTS
// ================================================================
test.describe("Service2 - POST Operations", () => {

  test("POST create new post - should return 201 with body", async () => {
    const resp = await api.post("/posts", service2Data.post.valid);
    const body = await api.parseJSON(resp);
    api.logResponse("POST Create Post", resp.status(), body);

    expect(resp.status()).toBe(201);
    expect(resp.ok()).toBeTruthy();
    expect(body).toHaveProperty("title", service2Data.post.valid.title);
    expect(body).toHaveProperty("body", service2Data.post.valid.body);
    expect(body).toHaveProperty("userId", service2Data.post.valid.userId);
  });

  test("POST create another post - should return 201", async () => {
    const resp = await api.post("/posts", service2Data.post.anotherPost);
    const body = await api.parseJSON(resp);
    api.logResponse("POST Another Post", resp.status(), body);

    expect(resp.status()).toBe(201);
    expect(body).toHaveProperty("userId", service2Data.post.anotherPost.userId);
  });

});

// ================================================================
//  PUT TESTS
// ================================================================
test.describe("Service2 - PUT Operations", () => {

  test("PUT update post - should return 200 with updated data", async () => {
    const resp = await api.put(
      `/posts/${service2Data.put.updatePost.id}`,
      service2Data.put.updatePost
    );
    const body = await api.parseJSON(resp);
    api.logResponse("PUT Update Post", resp.status(), body);

    expect(resp.status()).toBe(200);
    expect(resp.ok()).toBeTruthy();
    expect(body).toHaveProperty("title", service2Data.put.updatePost.title);
    expect(body).toHaveProperty("body", service2Data.put.updatePost.body);
  });

});
