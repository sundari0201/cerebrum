// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadisekdin.id/')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiTjVjYXE3Q05DeFRvdmR5bldLUUpIaXNpV2pDYnVianpcL1FJWTVEczRMbVNjSEZvWkRycHhxcTRXVEVRSVFXdCtPWkM2aUpsck41b3ZcL0VEV3lqN3VvQWw3ODB3SUNRakdxblVLbDc4bkpmZFNaaUl2Rkl5cWVpYmpJYWQ5K29SeHhcL0x2WnhiMDJJZVRJVXFobnh0b3ppYWs5NktjNTVYdnRBckRHQkc4Mm9JPSIsImp0aSI6IjU2ZGMyNzhiZjg3NTQwYmQ0YjU2M2QyNzViMzczYzUwMmJmMGY1ZWY0NTI2MGM4NTZhMTEyOGFiNTRhZjkxNzllZjI2YjQ1YWNjMTVmODg5Iiwic3ViIjoiTWpJNU1qa3kiLCJkYXRhIjoic3pXckkxRnJuMlo0YVlCNmE0NnVXcllVNldja08zXC8xVFpXUHRpYlVzeFN4MUNSc21tSWhLU2d0YW5PZ3pwSU90NEQyY2N0Q09QeUlScTU4N3E3aGhCMzYxWm4yeDl2MkZzcUJLMUZlUDBhXC9HdVM4bko4aldQc3h3VDVpSE1iNkZSZlNuXC9iTDF1TElOYXRLOCtlT0hmZG84TzA0eWI0eXplT0M1QlYweDY0PSIsImlhdCI6MTcyOTc0MDA5NiwibmJmIjoxNzI5NzQwMDk2LCJleHAiOjE3NjA4NDQwOTYsInNjb3BlcyI6W119.fetSvEIo3nnpEYBScURfeKbYnL7SnHYeY5cNmR0Oi_M_LQ5g1vRxsgACFUh2Jt0H_MrgDkyDkR5RAKCV050vi5YGx1_VD6hFqFPoyCZDOGx3j8aRPr5FHGFGBLvUjWRekKQVaXq9kf-XyRjxMsN-MEMUnGn7hUd-boIo907PtiQ')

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