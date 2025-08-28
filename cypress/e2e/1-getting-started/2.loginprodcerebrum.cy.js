// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.cerebrum.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoialdXM0pmV3N3QjVqZFh2VGhHUzh0TDBGTUhrbGZaUGxUNmtwUGQwRUVqa2RMaXNGSzVLVm1rT29aaGlhMFdGb3ZheUJsdUVEdENNZU1TMGY4M3lMaXJIZVwvOGxUVFk2eXZJMmRFZFV6VjRFWFVMU0QzN2hmVHd2bGwrRFM3cTE1OFJleFFuc1dCTU5SN3Jqb0t3VWUxcndpMlFUY3Fhb200bkJYRFlpald2Yz0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik1qQTRORFF6IiwiZGF0YSI6IkVqcGt3YUYzelJHQmlZUExPUnk3T1J6VG5hYTBpS3BNRklzNUdXOHJqNXdCb2VBQ05KclVrcFRsWkl2MmhJMEVBbVpXZnZBRzFaS2dNUFpoejRnRHVYdVNZZjlNd0N2a0pEMGhDM0NqYUhPOVZETzhkRW5iSEtCVFJ3RlBnK1hLb3RSZkZ0VTlsSlpOV2VOTjEwYStuQ1dIckszQlI1SjVmUUVVeHpNOXR3az0iLCJpYXQiOjE3Mjg5NjUwNjEsIm5iZiI6MTcyODk2NTA2MSwiZXhwIjoxNzYwMDY5MDYxLCJzY29wZXMiOltdfQ.p1wNaI-o1UWmIF4UhvXrDHINLkKfaKExdmMWwKGneXjfH6iiNi8dUsUmiBqTX9MXXKzT8zDsgWgK_HpCwGSd8kNgY6ev-84UgV5bi20X5AkaG1eacad0Mn480T05daH9JgTELTHgB-LLACwd2ZI7MWrCmWkLP__XGUQLHPAa8l8')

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