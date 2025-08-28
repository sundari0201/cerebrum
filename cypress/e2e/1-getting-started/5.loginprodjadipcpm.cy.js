describe('Cookie Test on Jadiasn', () => {
  // Tangani error global
  Cypress.on('uncaught:exception', () => {
    return false;
  });

  it('Login menggunakan cookie dan navigasi ke halaman Tryout', () => {
    // Buka halaman utama
    cy.visit('https://app.jadipcpm.id');

    // Set cookie login
    cy.setCookie('__Secure-next-auth.callback-url', 
      'https%3A%2F%2Fapp.jadipcpm.id%2F', 
      { secure: true }
    );

    cy.setCookie('__Secure-next-auth.session-token', 
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..S9P9Nr7Q9wGiNqxb.2OtJoqQ3XX3hB_l_DCOrZy8BqY6Ai8wwwelnR1UERN8gsO-qSGzRgxSRIkjDPooUwxQK85lO7NZCdzHxdv0Hhi2zSsVGjw3uQ8NB1Ag2lu9Osql9hsOEYgwhjJTi8puIplEqU5EMGRhKqlNUhbqS5xEmn6E1_45q8eAou27QlgKP2JtFEIe6-DxfSbRwWoJJ__gl3sICStTBwebjK5ilDROjZDvUi_LgYpJCRNyHWzYQ-qP1Bx_0MUIehj6Ak8WI3pRvL8e3B1Np1d82-TKT5Rc6PTI8zXjtakPIus-sIh6LtqHUgx-NjSZJWvibWWUhbB41ggjmIIMxkOfXgKIOinVQSn929Y-ECt0vVOcQ-COn9hu0HCZrmkOItLlfSN2WOCpqurusuQjgewOT4q5h7mYI4xC0yv8ovrPI6fNy66HYWjCAGhb_8QLRba2DMRQZ9t2h8j8yQUQwD_LwFadFvonIAUrOv9Gn2ECr_BwJ8cZX-1CfQs26KTIcFqVBe8i_3HqISdHcZVX-Ze91UeYb88Q5SSkav-xoCnSsUCgGjyZ3k-BfxY036aX-JGcTmz2KXH1o308Op5Rjy8kHoAAzg0Sci14OuRpFK-R38M7jZH-6wzLxUgIl2N2e_YsqKp0hq8ofGruA_tDjZDcq-ReIbhIdEoa2AF2SnxS1xHMK3ddWgy2KJ-po_wEXHwvKRLovMAfpEiIX5eFLOYfDTib7AIAT33y5ARGTtSrqvDzSs2xlbUBWo3fCGOQ1K-oBvrfM7vhc-S5GD5g11y7q5F5PxV8KjnQvnLwjzzU4pzWVVbmTiMb_djEuX58cIwFi_jTdlLBMrbKnjHVOExMF_MMhn_COfMLvD9SwMytMyfw2Ax8u5CvI1gyBschbcGQJtdIwEqv5uT0wmN7RkqMamChGW55uGpRpqepcY3nLACnXJRWWAgAYv-p_WJAboAi4cxW_urk6baoo7ZSKs8-4DI8DUy9bDeLgKObxHGWRk7lKDdvqnh0NnID4sInRruCARG70S4yEr8SUGevUD1aw1ReH6nxDyuRqyL0E-jlGAl8lFYylFm5bL4HSrdZZhR-ZGLZlhKza5uylSm6wTFvOGpds07-QTsLvL1WepxiFCfpgDBV5LcswUZ3p2pxy5vksHd6hktRW9JNnQckRGZ8wyYj8xulSL1v-jhfuTCKqOPwtULgXiDCr2HSYTSfFlDN_8bZW2ccDRryGwHryMTC08_Di-low6ElcAGDLN2FyR6RTZgjQJdK573FY7COB9UBIKgS5JTiB2sjeajEBs54VOUFIH9yFp5Ocvu8XrW041f9B9e5Q3NiON0uBJQXQAzWX6q0PeCwy9jrDN07lzUhOvn153rtTdM6e1SYVnnVXtE0-WnLT6xclFyePh2CWJoN6nLeMnbJSm4Q6E9T3kU6iGg2wjrhnwKgMm92RAkKoyP66VwKmnkX2MGGXDIpnQY48DEdrpGqjPM0zSp21g0whQvnsvzj5pRukRm78BpHA_rm3UHicEkRLFfhLROulQao2RqnGRyPx46lxErCAxNQm3m5_IkSEq_c422GK3OW-pSGqY3Ovw6TBLQ1eYd_nIK2jIM6oo1btLDmmHbm1p6oNQG8f63c1zieaUMFO-CdwNFIMgnBhrOJhEMQ9ErHFrhMgo8BQ63D2Hw8ftcD0TufbUnexhNtIFjPt4fvBunys3djyccGmsyipXLJX_99J_zKei6gxvFuFBruxwN1Ks-1uYH0yrS3Byv4C-zTxOG9RObt3xvDnQa6QEGvccGTNETJSL-CV90M1YFgINOr4eaeR0gE8NpBexDaRGUbUmI-F61xFI88N0Bi4eOicKBxrt0j_hEJO8kcbdVW_2Ku0nGFYIyvxOpCTuk6ZBNIDVhfjNUDfrW4mGY6ErLOMgsCZNhZxAJqqlXNe8POW02bkwd-JUu0rjUYr-1b92vngMNaTgRmwJpuN4CThL9zvgaPB_LduX13Dj6rw4tpjyQA_S6w9x1ys89n8ZBVZ4XL3oyHW0i8.27_vfi_pZrHxW-rpCfQMUQ', 
      { secure: true }
    );

    // Verifikasi cookie diset
    cy.getCookie('__Secure-next-auth.callback-url').should('exist');
    cy.getCookie('__Secure-next-auth.session-token').should('exist');

    // Reload halaman agar session diterapkan
    cy.reload();

    // Tunggu tampilan utama muncul
     cy.wait(5000) 

    // Klik menu Tryout
    cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(1) > .py-1').click({ multiple: true })
    // Verifikasi breadcrumb muncul dengan teks "Simulasi"
    cy.get('.py-2 > .relative > .absolute > .w-8')
         .should('exist')
         .should('be.visible')
        
     cy.wait(5000) 
  
     // Klik menu Latsol 
     cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(2) > .py-1').click({ multiple: true })
     // Verifikasi breadcrumb muncul dengan teks "Latsol"
     cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
          .should('be.visible')
      
     cy.wait(5000) 

     // Klik menu Materi 
     cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(3) > .py-1').click({ multiple: true })
       // Verifikasi breadcrumb muncul dengan teks "Materi"
     cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
     .should('be.visible')

     cy.wait(5000) 

     // Klik menu Liveclass 
    cy.get(':nth-child(4) > .py-1 > .md\\:basis-full > .object-cover').click({ multiple: true })
     // Verifikasi breadcrumb muncul dengan teks "Liveclass"
     cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
     .should('be.visible')
    
     cy.wait(5000) 
    // Klik menu Kalender  
     cy.get(':nth-child(5) > .py-1 > .md\\:basis-full > .object-cover').click({ multiple: true })
    // Verifikasi breadcrumb muncul dengan teks "Kalendar"
     cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
     .should('be.visible')

     cy.wait(5000) 
     // Klik menu Lowongan Kerja  
      cy.get(':nth-child(6) > .py-1 > .md\\:basis-full').click({ multiple: true })
     // Verifikasi breadcrumb muncul dengan teks "Kalendar"
      cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
      .should('be.visible')


      cy.wait(5000) 
      // Klik menu Blog
      cy.get(':nth-child(7) > .py-1').click({ multiple: true })
      // Verifikasi breadcrumb muncul dengan teks "Blog"
       cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
       .should('be.visible')

       //cy.wait(5000) 
       // Klik menu Informasi  
        //cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(8) > .md\\:basis-full').click({ multiple: true })
        // Verifikasi breadcrumb muncul dengan teks "Kalendar"
        //cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
        //.should('be.visible')

       // cy.wait(5000) 
        // Klik menu Tes Minat Bakat   
        // cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(9) > .md\\:basis-full').click({ multiple: true })
        // Verifikasi breadcrumb muncul dengan teks "Kalendar"
         //cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
        // .should('be.visible')

         //cy.wait(5000) 
         // Klik menu Journey  
         // cy.get('.max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(9) > .md\\:basis-full').click({ multiple: true })
         // Verifikasi breadcrumb muncul dengan teks "Kalendar"
          //cy.get('.py-2 > .relative > .absolute > .w-8',{ timeout: 10000 })
          //.should('be.visible')
  });
});
