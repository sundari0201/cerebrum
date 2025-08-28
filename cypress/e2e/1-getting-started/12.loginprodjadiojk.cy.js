// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadiojk.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiSG14UkNndVRvOVpvMlNGTXMrUUc4WlluWnNSNjd3Wng1bzQyQ3lRb1wvbWliNkxCVVJPWEtGS3l4bUpBKzl0cVh2emN1aGtVSE90b0paWXpoSVhnQmpDRnBQeTU0SFBSbUpYMklYOEVraGVxYlhwOWsxR1RpMTRkcDUwbHNvSndpRSswTVpiOGc1NkV2bHROdGJ1c0dKUGwzVVUxOHBLb1g0aVJZZ3g0b3YxRT0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik1UTXgiLCJkYXRhIjoiVTc5aXRLTlY4WXJ4eTBqSUppNTUwNjZPYlpcL3VOd3B4ekl0Z0pjajdVVzFtYXBQVGdDMWY2YmN2MDYxTlhHN3ZBYnNBbGtxQThMczhCNkdvRjlwUDZxdjYxVWl0STBJWUtmY3dSVjVMRmg3cFJRb0RJNSs2dDY2cHdLRFwvSVlJcDJwR2pFV2xlMHhtV3NTUUdIbkp5d043MUdSNDFMTm9SbDUwSHZ5ODZQY0E9IiwiaWF0IjoxNzI5NzQwNDczLCJuYmYiOjE3Mjk3NDA0NzMsImV4cCI6MTc2MDg0NDQ3Mywic2NvcGVzIjpbXX0.K4DaVcrVQ9o_kJYVRW0_pKgoyTskMB1DeY5A5owCZSJ0l9_ayCPaOdNuRff00uD_zvP40BwVyrbA9cn1k6Wu-5CTh30wDypzwkZeqOsGfzk5Cu-KL0ebcdyjUZut4vqJQchEYmUQ2600OUJTEaryLNbhBvtavDjT5Zc3vLbmKgo')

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