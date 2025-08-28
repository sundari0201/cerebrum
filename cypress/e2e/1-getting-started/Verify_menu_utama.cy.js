describe('Cookie Test on Jadiasn', () => {
    beforeEach(() => {
      // Load cookies dari file fixture
      cy.fixture('cookies.json').then((cookies) => {
        Object.keys(cookies).forEach((name) => {
          cy.setCookie(name, cookies[name], { secure: true })
        })
      })
  
      // Kunjungi halaman utama
      cy.visit('https://app-dev.jadinakes.id')
    })
  
    it('1. Akses menu simulasi', () => {
      // Langsung akses menu "Simulasi"
      cy.get('[href="/tryout"] > .flex-auto').click()
      cy.get('.text-gray-800').should('have.text', 'Simulasi')


    })
    
    it('2. Akses menu Latsol', () => {
        // Langsung akses menu "Simulasi"
        cy.get('[href="/latsol"]').click()
        cy.get('.text-gray-800').should('have.text', 'Kategori Latsol')
  
        
      })

      it('3. Akses menu Materi', () => {
        // Langsung akses menu "Simulasi"
        cy.get('[href="/course"]').first().click()
        cy.get('.text-gray-800').should('have.text', 'Materi')
  
    })

    it('4. Akses menu Liveclass', () => {
      // Langsung akses menu "Simulasi"
      cy.get('[href="/course"]').first().click()
      cy.get('.text-gray-800').should('have.text', 'Materi')
        
      })
      
  })
  