// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.psikoteskerja.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiU2EzbXMyQUxlNGNhTzVrcFRpMm5JMlEzR25ZOHd4RkpwUjNxRE9VTE1uczBSaTNyalZiZXN4VUtxQit4aXFITzRUTmJidWc1RSsxV3pyQTBMNWhNYzQzVHc1MGlsWEFyenZDOXhhRmZnZitEZGh1XC9Ec1NBUlhOdVUzU2FsbkdpYzRtQ3RHSTIrQzJUY01BdXMzVDNZZWZSeDIreGVIZTNJb3d1ZGpUZjhJcz0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik5UWTUiLCJkYXRhIjoiWStianJFRzVRaStxcmY1XC9lc2RLcHUyYUU3aDY0T2hMR3BPamN2cHRnYnFnK09DWjM0RksraU5uMjZvV1AxU1I5dTBSR0lZT1RZeUVQWjREUWFLQ0JMdHdwaFBsdDJZcVFtcG0zSHF3SmhHcmo4MzZFQTV6MWs5ZEN4akJlMm5OTXJOakY1TXBNclljeUcycVNsRUl1OGNcL05DQzh0aFwvVUFpSFlJSnpMSjlJPSIsImlhdCI6MTcyOTc0MDU1NCwibmJmIjoxNzI5NzQwNTU0LCJleHAiOjE3NjA4NDQ1NTQsInNjb3BlcyI6W119.lpFvqABjOOH-OcM2ckv_nhtdHqPWk3SN2uLhwSseBViKWpyK92AEftnwGP1lBuPUupXxks5R4gVvk4fZq9U_QptqAceKoKfOMwexDNr0DtDg1J82b9E0szs9o1_scBPMxVEiZCiy9zVj1VzBaoW4WLPa3zMSFWz_cHKp5qAkWDk')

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