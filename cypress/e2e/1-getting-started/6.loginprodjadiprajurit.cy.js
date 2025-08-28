// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadiprajurit.id/')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiYnRGVFV2UU1KT0RQeFduTUc0bm1UTE0zMGJhQlMzaGZOM2daZTdkMkVFaTMzb1FjYWdzT243N1hoREpRNTRWaWxKaTJCbG1RUDBYcjRXbzBLWG16Q2FuN0MwSGJobU1FeWlXXC9QRHJiWU1LNWs4NmNUTXFkT0ZyYkxqSkFFQ0hmYXJkYlJLM0JRZW9idFkwcVBWdEpPYjBQU3BrZUhxOFVIVGUrVmF5Uk1aOD0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik5qVXpPQT09IiwiZGF0YSI6IlVKSHd5NlFoYWthSzNPODk2U1BlTm9qSStpeSt4bDB1UFl3SUtUalZpNXFZdWY2NDlQKzVOUHRVaUVhODJ5R1BPTGpFcUswQ0Y0bXFJMjB3WWZXM1Vmczh2Qk5OSzRLc1NlU3Ftd2l5S1JXZ0lGbEV5UkJvdTUxT282c0QzY00yNXluRDBYdysxaWpuRVdhXC9BTjFSRDFzZVlvcU9LekRBT0hTYzg2MmxiSDg9IiwiaWF0IjoxNzI5NzM5OTg0LCJuYmYiOjE3Mjk3Mzk5ODQsImV4cCI6MTc2MDg0Mzk4NCwic2NvcGVzIjpbXX0.sQxhe3jfG-TOSQmTH2yF5hsrYzxCInsfZzPnhvaVrOshYCfgihDW1MAou6PSfjFPjYrG3IFIunVCWAejg6KCLcxRONYTmNfKxt2R4LAn1Mryp8Hn-ZHdaaLYd2DHrVliOUZy5L5McTBb1n_crC_BKeSaV88A4VSsdiucxmj15ZI')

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