// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.belajaringgris.id/')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiVEVIeGdzeDUzTUZsRGRpVThKcmNTSngxYzRMRGhaU2FKYzNqRlpoMGNzR1QrVk9IOEZsUGdsUGYrRCtYeWsySlNHRTlXeGl3aU92ZTdOV09TRHgxZXRqQzc3bVY5RnRhcjlKbExUdjZqYlBKQVdKNFdRRGFHMGVNQWhTZVFROGVQWFRVRUhBaHdVSlo0eU1vQWRLdVNvNFM4XC9LMHIzXC9wd0pnSmdVTjM4ZG89IiwianRpIjoiNTZkYzI3OGJmODc1NDBiZDRiNTYzZDI3NWIzNzNjNTAyYmYwZjVlZjQ1MjYwYzg1NmExMTI4YWI1NGFmOTE3OWVmMjZiNDVhY2MxNWY4ODkiLCJzdWIiOiJOelV3TXc9PSIsImRhdGEiOiJoNFRkdHRcL2JYdVhRMnVwNjBRVktqOHozaW1icUJ3MUpvSXNiSkRBbTdGMjl4NjBWWEJhaEdSQTIyNmxqYnBBZnpaSktyZ3hzRTcyamlSWDdXaEZhUW5mVHFQbUhpME5ZMXBcL1lSQU5JOTZ0TUlRc1Q4NWprOTdEcGNOcEtNRnRXMWhwUzE2RVBjVjlRNnlTUVh1emx4bjVKZWx6ZUY4bFVlK2xnNGNuSnhEVT0iLCJpYXQiOjE3Mjk3NDA3NjQsIm5iZiI6MTcyOTc0MDc2NCwiZXhwIjoxNzYwODQ0NzY0LCJzY29wZXMiOltdfQ.p6YCtn3zVUaW-mNo3bFo6djivQmuw2Un6NzCXyAftVo7nXn0GJdxAqZW1E15w4M9-UnUdqVQ2lukpfuAZuSopG3Hhnm2S8a6HIFT7t8GTAW1S9eQ5wEgStChGOgohu_vCKhKAVbyagUSD427xVaCHvVwmT0EhR-TCfDvXssTBxk')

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