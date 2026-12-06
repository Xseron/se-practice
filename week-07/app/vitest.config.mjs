import { defineConfig } from "vitest/config";

// Only the Vitest suite in src/. checker.test.js is the Week 06 plain-Node script (node checker.test.js).
export default defineConfig({ test: { include: ["src/**/*.test.js"] } });
