import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    // Base URL for the Parcel dev server
    baseUrl: "http://localhost:1234",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    setupNodeEvents(on, config) {
      // No custom node event listeners needed for this project
      return config;
    },
  },
});
