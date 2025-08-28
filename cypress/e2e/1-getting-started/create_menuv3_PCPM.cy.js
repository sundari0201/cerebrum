// Cypress test case

describe('Cookie Test on Jadiasn', () => {
    it('Should open the browser, navigate, and add cookies', () => {
      // Buka URL yang ditentukan
      cy.visit('https://admin.jadipcpm.id')
  
      // Menambahkan cookie 'at'
      cy.setCookie('ZBVjhwd0Ox0ar9YJ2MZPLzCScD5SI5pQK3pFaOnt', 'eyJpdiI6ImFham1Pdkx5dmQ3N29nN2VXblVSMGc9PSIsInZhbHVlIjoiR1J3OWlnaExmWGg1OXpyQ3RWeitVMmV5dXh2UTRYZHdrdU5EblJvczh3NThNY2tZQ2hLaXFGUUU5Qk5vL2lRRUpUOGZ4U3dhUXJYZyszODVzT3pzS0pMVUw1eTk3c0xjRzFyeEZCcEx2MVRHZTJLejhNYUtVa3dZVnN2WkM4SEpJR1N0U1l6MEZMSWc1b0QreVJWeC9GNFlybUxLZGZOS3JpVjk0RGIxbkZHZjVPTWd6TE44OWV6NVpXM2tXM0FBV2owL1MzTkkzWFAweUZ0b2hoUUlkNzdIaDU0cjhLODJOdEtCM0xsVTBNTFhQVXZDY3dCeG8rdlB0V0RPb0UrTmpsVDFxNTA0MjJKanJmMjIzNW9RTUtoR0FGNFRqRTFXYmIvRUtuZ0d0YnlMRm5OQ0hSbmZxdXY2d0pSTFZTN2pCZlBrT2JIQ2hOYlJWK1FtWnRySGhQU3MySDlVUEF2b1gzWElDcGFBRkRkZDdxQ1VHSnVvTmVvZi82bnNuZDVJUG13aUtSOGUzcm9MNXFZSHJWbmVBSStFTUFmc0plNmxrTThKVmUzNktyRTZGY0p2UENyTk01bTRpaWJMRlQ0MHk1TjFRWFdDQnNMYW5RREhYQWpCSk5zM2xMVkk1bXdlV3kzNXZ0TmZxUzdTMDNnSEI4cWtxU0tZclJ1RGt4Y1NmLzhyYXUyQklZRUZoZHB1VUtrK0pXTlRKajhGbW01d2pyOUtXd3lsNWdCNloyaEp0aFI5dmdaQTJSbmhFckJwdEZoazFwcm1xcDdTdTQveldra24reEh1SU10OFVTTGdncW5LYW1KUGY2V05hUmF4VE5zcHpEUm5maUdQYlQvMGM4clhEWDdPTTFxMHNOZmtWNUorb1RtcEVLVHRtSXVGMWxqNy9OWDI0Z0piN2JuU2Z4V2JHV0VNN3A4SjgzaWdFajcrNVIwelJPeFZSUU1jSm0vNUkvbVRneEYxQWkzZWVKNlBVMHhIK1UyNHpVWVBvSWZtM0hQRXlRaEV1L2FsIiwibWFjIjoiZWM5YjczNzhiNGJjNWI4MzQxNWNkNzdiOTYzMGE3MGNhMWIzMmI4Yzk3YzU1MjRkYTk3NDU0NzY0MGJkYjQzMiIsInRhZyI6IiJ9')
  
      // Menambahkan cookie 'is_register'
      cy.setCookie('jadipcpm_session', 'eyJpdiI6Ii8rTlVicDB6ZzM5LzNTc1phS2tFV0E9PSIsInZhbHVlIjoiNUgzKy82cEpjZ0tBY1dJY3NTeTZsMjZUL2F5TzVkNndLQW5PRlFXTzdURXBOM1M5UnBqZTk0SUN6bHZid0FxOVFXaVU1SjJZVEZmNkh6Z010RStyRTNxSUdkZ0lldG1LRVdCYVVRaGNKZlJoWElvSlovTEpwMzEvY3V5UkhpTlMiLCJtYWMiOiI5YzI5MDIyMmY3MWYwNzBlY2Y1YjBhYzNmZGZjOWYwMDMwNjBiOWY3OTk3ZmFkODQ2MGNmMWQzZGIyMmNmMTVhIiwidGFnIjoiIn0%3D')
  
      // Verifikasi bahwa cookie telah ditambahkan
      cy.getCookie('ZBVjhwd0Ox0ar9YJ2MZPLzCScD5SI5pQK3pFaOnt').should('exist')
      cy.getCookie('jadipcpm_session').should('exist')
  
      // Reload page untuk memastikan cookie diterapkan
      cy.reload()
  
      // Verifikasi ulang setelah reload
      cy.getCookie('ZBVjhwd0Ox0ar9YJ2MZPLzCScD5SI5pQK3pFaOnt').should('exist')
      cy.getCookie('jadipcpm_session').should('exist')
      Cypress.on('uncaught:exception', (err, runnable) => {
        // Return false untuk mencegah Cypress menghentikan tes
        return false

      })
      cy.get(':nth-child(4) > .has-arrow').click()
      cy.get('.mm-active > .sub-menu > :nth-child(5) > a').click()
    })
  })