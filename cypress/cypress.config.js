// module.exports = {
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// };
// const { defineConfig } = require("cypress");
// const allureWriter = require('@shelex/cypress-allure-plugin/writer');

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       allureWriter(on, config);
//       return config;
//     },
//     baseUrl: 'https://app-dev.jadinakes.id', // Sesuaikan dengan project-mu
//   },
// });
const { defineConfig } = require('cypress');
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      allureWriter(on, config);
      return config;
    },
    baseUrl: 'https://app-dev.jadinakes.id',
  },
});
