// ============================================================
//  HEADERS CONFIGURATION
//  Centralized place for all API headers
//  Sensitive values loaded from .env file
// ============================================================

import dotenv from "dotenv";
dotenv.config();

export const headers = {
  service1: {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "x-client-id": process.env.SERVICE1_CLIENT_ID || "your-client-id-here",
    "x-api-key": process.env.SERVICE1_API_KEY || "your-api-key-here",
  },
  service2: {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "x-client-id": process.env.SERVICE2_CLIENT_ID || "your-client-id-here",
    "x-api-key": process.env.SERVICE2_API_KEY || "your-api-key-here",
  },
};
