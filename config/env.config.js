// ============================================================
//  ENVIRONMENT CONFIGURATION
//  Switch environment by changing ACTIVE_ENV variable
//  Options: "dev" | "preview" | "prod"
// ============================================================

const ACTIVE_ENV = process.env.ENV || "dev"; // set via CLI: ENV=prod npx playwright test

const environments = {
  dev: {
    baseURL_service1: "https://fakerestapi.azurewebsites.net/api/v1",
    baseURL_service2: "https://jsonplaceholder.typicode.com",
  },
  preview: {
    baseURL_service1: "https://preview.fakerestapi.azurewebsites.net/api/v1",
    baseURL_service2: "https://preview.jsonplaceholder.typicode.com",
  },
  prod: {
    baseURL_service1: "https://prod.fakerestapi.azurewebsites.net/api/v1",
    baseURL_service2: "https://prod.jsonplaceholder.typicode.com",
  },
};

export const ENV = environments[ACTIVE_ENV];
export const CURRENT_ENV = ACTIVE_ENV;
