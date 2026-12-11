import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/playwright",
  use: {
    baseURL: "http://127.0.0.1:5173/Portofolio-Abdul-Wafa/",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 5173 --strictPort",
    url: "http://127.0.0.1:5173/Portofolio-Abdul-Wafa/",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
