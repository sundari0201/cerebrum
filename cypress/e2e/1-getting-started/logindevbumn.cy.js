// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app-dev.jadibumn.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiZjVyYWE2cjRyRmJaSEpqeERIRUlZeW8rT05rR0ozQVVKaGRBbkN5NzRyNzhSZ3FIN0dXeWpzZTYyR2JBNDRyZE9ta1RhY29RNG9cLzdaNUF3bVlwMHBreXBlNjlsRWtjVUdzcjVkajhmVXJcL01NV1pFV1FpRVp1RFN3b2ZqcEl5dFhBbnA5WE4xcVQxaGswV25YQTBLUTRPalpNTjREZDJtTkdsWWVcLzdLbktzPSIsImp0aSI6IjU2ZGMyNzhiZjg3NTQwYmQ0YjU2M2QyNzViMzczYzUwMmJmMGY1ZWY0NTI2MGM4NTZhMTEyOGFiNTRhZjkxNzllZjI2YjQ1YWNjMTVmODg5Iiwic3ViIjoiTWpBNE5EUXoiLCJkYXRhIjoialBiSGpsNGpLb09wVTNpWW1kNXNvWW9id3NIY21rRlh1Sm9WSzN3SllcL0l6T09jN0VMUmJXXC91MkN3MnAwWFQxa1JCWkRtRU9KMjFhandiaEEzVTJDWmowVkpkSzBRN3pnM2dIczlZSEpjOFlBQzJqb2t4SEdVNGl2WWsyZGNNWkNFTk1Pd2krWmlUTm9rRGRhOE1KbTh1TnVtZkZ4NEZoYkRnc1JwbkJrNE09IiwiaWF0IjoxNzI4MDMyMzM5LCJuYmYiOjE3MjgwMzIzMzksImV4cCI6MTc1OTEzNjMzOSwic2NvcGVzIjpbXX0.X0Im-wmPMDjjL29PLAFvX5DjTVaaUC8fWBlnEG7oCM_R2V7T_kdaw_ryBpezDu_fEZp4qeIypt5_Enu_66FgdSg4WYTbz_NNslnOqlIk3YC29dsp9d_fgoKE3pACEL1MSLwjITC7xlUmaB6aONrV4BNsBhDm5SBAsrvs3fuWnLI')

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
    //menu liveclass 
    // cy.get('.q-router-link--exact-active').click()
    // cy.get('.justify-start').should('have.text', 'Liveclass')
    
    // cy.wait(5000)
    // cy.get('.q-pr-md > .q-btn > .q-btn__wrapper > .q-btn__content > .block').should('have.text', 'Siaran Ulang')

    cy.wait(5000)
    //menu latsol 
  //   it('menu latsol', () => {
  //   // cy.get('[href="/latsol"]').click()
  //   // cy.get('.q-breadcrumbs__el').should('have.text', 'Latsol')

  //   // Cypress.on('uncaught:exception', (err, runnable) => {
  //   //   // Return false untuk mencegah Cypress menghentikan tes
  //   //   return false
   
  //   })
  // })

    //menu simulasi 
    cy.get('.q-router-link--exact-active > .q-item__section--avatar > .q-icon > img').click()
    cy.get('.q-breadcrumbs__el').should('have.text', 'Simulasi')

    cy.get('[href="/materi"]').click()
    cy.get('.q-breadcrumbs__el').should('have.text', 'Materi')

    cy.get('[href="/latsol"]').click()
    cy.get('.q-breadcrumbs__el').should('have.text', 'Latsol')

    cy.get('[href="/pembelian"]').click()
    cy.get('.q-breadcrumbs__el').should('have.text', 'Pembelian')

    cy.get('[href="/akun"]').click()
    cy.get('.q-breadcrumbs__el').should('have.text', 'Akun')



    })
  })
