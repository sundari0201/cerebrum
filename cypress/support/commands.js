// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Command custom (opsional)
// cypress/support/commands.js
Cypress.Commands.add('loginJadiasn', () => {
  cy.session('loginJadiasn', () => {
    // Set cookie yang dibutuhkan
    cy.setCookie('__Secure-next-auth.callback-url',
      'https%3A%2F%2Fapp-dev.jadinakes.id%2F',
      {secure: true}
    );

    cy.setCookie('__Secure-next-auth.session-token',
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0....',
      {secure: true}
    );

    // Mengunjungi aplikasi dan memastikan memang login
    cy.visit('https://app-dev.jadinakes.id'); // baseURL diberlakukan
    cy.wait(5000);
    cy.get('.text-base').should('exist'); // Verifikasi tampilan
  });
});
