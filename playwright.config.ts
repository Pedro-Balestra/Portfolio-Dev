import { defineConfig, devices } from "@playwright/test";

const PORTA = 3200;
const baseURL = `http://localhost:${PORTA}`;

export default defineConfig({
  testDir: "./tests",

  retries: 0,
  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",

  use: {
    baseURL,
    screenshot: "only-on-failure",
  },

  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],

  webServer: {
    command: "npm run qa:build && npm run qa:start",
    url: baseURL,
    // Inclui o tempo de build.
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
  },
});
