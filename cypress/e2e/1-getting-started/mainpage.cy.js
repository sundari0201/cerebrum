describe('Access Menu Page with Saved Cookies', () => {
  
    before(() => {
      // Simulasi login dan simpan cookies
      cy.visit('https://app.jadiasn.id/login');
  
      // Asumsi login dengan form input
      ///cy.get('input[name=username]').type('your_username');
      //cy.get('input[name=password]').type('your_password');
      //cy.get('button[type=submit]').click();
  
      // Pastikan login berhasil dengan memeriksa URL atau elemen tertentu
     // cy.url().should('include', '/dashboard'); 
  
      // Simpan cookies setelah login berhasil
      cy.getCookies().then((cookies) => {
        cookies.forEach(cookie => {
          cy.setCookie(cookie.name, cookie.value);
        });
      });
    });
  
    it('Should access the menu page directly', () => {
      // Gunakan cookies yang disimpan untuk mengakses halaman materi
      cy.visit('https://app.jadiasn.id/materi');

      cy.getCookie('at').should('exist')
      cy.getCookie('is_register').should('exist')
      Cypress.on('uncaught:exception', (err, runnable) => {
        // Return false untuk mencegah Cypress menghentikan tes
        return false
     
      })
      
      // Verifikasi halaman berhasil dimuat
      cy.url().should('include', '/materi');
      cy.contains('Menu Page').should('be.visible'); // Sesuaikan dengan teks atau elemen di halaman
     
    });
  });
  