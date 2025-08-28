// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadilpdp.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiSmlmRjhZSnhON1pIS3YzT2FqXC93SmZqQVdIWDgrUGZRVGhCTHd3YjhubVdnYUxsVHpEa1BySXlSQzFKT0xocVdmVnNjbXFiTjBVbnI3WkhzRk9WQUpvbzQ4NXRYckdVTTFLdVQzVmNrcEFCa3h0WGRxSzZoRHJBUFg5RGZLT1p5eE51NzB6U0dPejZQYmlVSm9XRlJNUnZsaEZ5TmFMdzRrQnl4MUNXeDNvaz0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik9EUXoiLCJkYXRhIjoiWVVMejkrNEd5OGtQRDdpVlBrekhiTUJTTHNNb1RtSFV6a2dURHM4Zmo1cGtzSW1DUjFpcmppMFMyRXBCajJMTjljSVlMWXdpM1g2cmY2ZEhCS0tOd215a2RaejlaelwvekV6Rlljc1wvQlFyTE5uaXBqamt6ZXF6Z3JSY0V1WGJjSlNXMFRwT0ROdndXblp1UVA2azhSTk1mWStqM3NwMEttSG1RbUVKb1dqQ0E9IiwiaWF0IjoxNzI5NzQwMzEwLCJuYmYiOjE3Mjk3NDAzMTAsImV4cCI6MTc2MDg0NDMxMCwic2NvcGVzIjpbXX0.bAtFTJux0l7rbG5Qr79v-qJEJpxcp7qoiYYlicN6Dfsvj-66RHInFjiOeqTrMvTC3NOw55qHbI9g0rAGa0aduxZVY0cJYaOkdCT9V-A9Iz0lU3gmDZgCk2ELMwgusFBwMBn_aXpw0cenualq0tGdHV9NlwItururvjSvqBufNzE')

    // Menambahkan cookie 'is_register'
    cy.setCookie('is_register', 'true')

    // Verifikasi bahwa cookie telah ditambahkan
    cy.getCookie('at').should('exist')
    cy.getCookie('is_register').should('exist')

    // Reload page untuk memastikan cookie diterapkan
    cy.reload()

    // Verifikasi ulang setelah reload
    cy.getCookie('at').should('exist')
    cy.getCookie('is_register').should('exist')
    Cypress.on('uncaught:exception', (err, runnable) => {
      // Return false untuk mencegah Cypress menghentikan tes
      return false
    })

  })
})