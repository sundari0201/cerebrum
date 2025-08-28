// Cypress test case

describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app.jadippg.id')

    // Menambahkan cookie 'at'
    cy.setCookie('at', 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJqYWRpYXNuLXRva2VuIiwiYXVkIjoiWFwvcjQ4WDlvVTlaa3ZCMXBMXC9WUkQraWFIaDFBSWw2QmF6UDVvK1dNWEI3emhFZ1JoaWMwbk5MVHhsQWVcL3RCQ2M3SW5DTVpXNzRqMVh3cnN2UzJnbHJLbU92MVhMaDRqOEdMWDBCZm9HSlwvRUNDVmtGKzc4ekhFWkUwS3V3Mmk1b1p0Vm16WXZFRWZCY0JXTStZXC9wZW1UUTJXK0Ezd3IwRXNJamJ2aU9RUkE9IiwianRpIjoiNTZkYzI3OGJmODc1NDBiZDRiNTYzZDI3NWIzNzNjNTAyYmYwZjVlZjQ1MjYwYzg1NmExMTI4YWI1NGFmOTE3OWVmMjZiNDVhY2MxNWY4ODkiLCJzdWIiOiJNekU1IiwiZGF0YSI6IkViTDlab1dSendaVStHMURoNElJZHVjbjdueHViT2RzYnN5UGhlQ3N1OE5tWndUZ1NlM1NtNXZoUGxFUFkwRHhrOG9nMHZKbHQreFVHODBxMUxiRkZLQU45a08rYnEzbEZIQnBvTWVHK3BROUgydkthT2JPWlwvWXFWZ28xbFNvT1wvZ3I5TFZPSFlVdnRyUlUzNjFHclBoUkdYVkFQclZPVzZGakJYMGxcL2tRcz0iLCJpYXQiOjE3Mjk3NDAzOTMsIm5iZiI6MTcyOTc0MDM5MywiZXhwIjoxNzYwODQ0MzkzLCJzY29wZXMiOltdfQ.azhR0XulWkuet1FEA6Cw0-tJwOpcBGakgiURwKTGruzyLpTZ8-8jdUzBn17JQLoGWrfjG-6o3DsNaUs0DcJ1Km_1GY2KRsT4bfDGVF5MXk6BxgI9zOmCwXwtSeTWvu6DgX3LxE7Efhm1sSOLppw7aIQFJAZ66xcdnU4WdcGhNzY')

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