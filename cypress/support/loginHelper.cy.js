// cypress/support/loginHelper.js

export function login() {
    // Kunjungi halaman aplikasi
    cy.visit('https://app-dev.jadibumn.id');
  
    // Tambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9...');
  
    // Tambahkan cookie 'is_register'
    cy.setCookie('is_register', 'true');
  
    // Reload halaman untuk memastikan cookie diterapkan
    cy.reload();
  
    // Verifikasi bahwa cookie telah ditambahkan
    cy.getCookie('at').should('exist');
    cy.getCookie('is_register').should('exist');
  }