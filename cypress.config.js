module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};

const { defineConfig } = require('cypress');

module.exports = defineConfig({ 
  e2e: {
    baseUrl: 'https://app-dev.jadinakes.id',
    setupNodeEvents(on, config) {
      // event handlers
    },
  },
});
