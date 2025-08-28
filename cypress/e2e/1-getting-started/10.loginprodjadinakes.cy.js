// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadinakes.id/')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiUnl6QThjTktGdlpIb09ObUhtOFI0UjRDRkoxaXEyVytjazQ3TWlOQzRhOUpYXC9LXC9hV3g3XC9yS1FRa1RLNmwySTk3bUpwRmFMUzRxcHBKbXZIeE5Cek1NVWJNeEZiQ0h4YVc0bjFxOEJEXC93S3FKSXdVaTVCS05qYTZDREI3bEVIQ05nV2dMWHJOb3RUUVVJYWV6UnBaNk11QmpFQ3VUbGtsdkJ6a2lWanJkRT0iLCJqdGkiOiI1NmRjMjc4YmY4NzU0MGJkNGI1NjNkMjc1YjM3M2M1MDJiZjBmNWVmNDUyNjBjODU2YTExMjhhYjU0YWY5MTc5ZWYyNmI0NWFjYzE1Zjg4OSIsInN1YiI6Ik1UTXciLCJkYXRhIjoiTFdJVkhBWGJMNWJUcVk4dTdORzJyZFZlaXhrMUozT3lFYmo2WklcL3JFWTZZZmtZTENPYzNXSGZxM29KaURZMjJXc29EblYrRXlsc3U0U0UzajVRaEZuaGhMbStDUVNmTkFJRnJ5N0hpVFdKWWplcW5pdEhnRmR1V2E5ejhlYkdkQmRGRmtjaUs5MnlDcFNTUXk4ekFac1ZqTThyTHVNWUsyUTRPSjcyUDBNZz0iLCJpYXQiOjE3MjA0MDUwNTIsIm5iZiI6MTcyMDQwNTA1MiwiZXhwIjoxNzUxNTA5MDUyLCJzY29wZXMiOltdfQ.b6l0brd8qrYN1aOh0cL2wwXBVG0SDpexZk-8phuZ-MXFkjtxJp3NVDliL4XnSlNRRPCqmUeFeaxBTYNAHW9yX_0pBfT6atjOOGJ_MW9gUAOi-RMXRyTi3f2WZwpZEyynMtdZZhk9GWMKnOeJl7BDOGldObb0MXTrYv5VJrli0Rc')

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