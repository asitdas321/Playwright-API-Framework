// ============================================================
//  PLAYWRIGHT CONFIGURATION
//  - SSL certificate fix (ignoreHTTPSErrors)
//  - HTML Reporter
//  - Allure Reporter
//  - Environment switching support
// ============================================================

import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";
dotenv.config();

export default defineConfig({

  // ---- Test directory ----
  testDir: "./tests",

  // ---- Run tests in parallel ----
  fullyParallel: false,

  // ---- Retry failed tests once ----
  retries: 1,

  // ---- Number of parallel workers ----
  workers: 2,

  // ---- Timeout per test (30 seconds) ----
  timeout: 30000,

  // ---- Global settings ----
  use: {
    // ✅ Fix SSL / Certificate issues
    ignoreHTTPSErrors: true,

    // ---- Extra HTTP headers applied globally ----
    extraHTTPHeaders: {
      "Accept": "application/json",
    },
  },

  // ================================================================
  //  REPORTERS
  //  1. HTML Report  → open with: npx playwright show-report
  //  2. Allure Report → open with: npx allure serve allure-results
  // ================================================================
  
  reporter: [
  ["html", { outputFolder: "reports/html-report", open: "never" }],
  ["allure-playwright"],   // ← simplify this line, remove outputFolder
  ["list"],
],

});
