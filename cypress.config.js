const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost:5173',
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    pageLoadTimeout: 60000,
    video: false,
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    chromeWebSecurity: false,
    experimentalRunAllSpecs: true,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    env: {
      qaUrl: 'https://sif-frontend-ru-sif.qa.ocp.pbh.gov.br',
    },
    setupNodeEvents(on, config) {
      require('@cypress/grep/src/plugin')(config);
      
      const envFile = require('./cypress.env.json');
      if (envFile.baseUrl) {
        config.baseUrl = envFile.baseUrl;
      }
      config.env = { ...config.env, ...envFile };
      
      return config;
    },
  },
});
