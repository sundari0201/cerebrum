// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadipppk.id/')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiVFp4dWNxdGVYNU1pR1dEWjdnM2VLQmwyamNlUWtUYnhKTFhldkFmbnRMaVYydGw1RWw2eTVvTWhpMnc0U1NmK0t1M3d4d1BqY1ZxVGUzSXRXUzZRdzNwM3JoUTVXQ0Y2dnpVZmhEbmZOdnRRa04xc0tTb3lwZ0ltXC9jWDZqZ0JTNDRVeGJmc29cL3RpTHdadUNnTm11V1BpZ29qdUVuaVwvT1EyN0JcLzZDZndxVT0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik5qWTVORGc9IiwiZGF0YSI6IklcL084eHJYYnNtRU1xejBQR1ZrV0V6NXZ2eWdleFpLZHZDQkNVb1lsdFNqOXJYQUorOCtMQ3FhTE8yd21FcU11dEwyVUhVMlwvTlZoWFBmNTFyeStxSExcL0VBSnkwOGI4ek1tQmZsVlpiSWgyMnF0Z05icEZNcUJmR2RDNGtVVDcrcUlPOXg0bkFcLzBRU29iUUt4aDhieldvZXFsTEJRbVViQk9NaDVqU2laZG89IiwiaWF0IjoxNzI5NzQwMjAwLCJuYmYiOjE3Mjk3NDAyMDAsImV4cCI6MTc2MDg0NDIwMCwic2NvcGVzIjpbXX0.bsEitb9ct59BgRK1RWg0-N-gthAhmH4L4ZJ2_ASLtwJzPMwj3BskW3oPhFKLy3xzOA0ekpqBDB1msHVBbc57tyTyxuVO5eKQwyBIHetLjGTsMwvigtRTWnlCh6xGJ4h3BQsjVuYy1Al-qQFRN77DT_W9m_otw3LLH2J30nV4eZY')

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