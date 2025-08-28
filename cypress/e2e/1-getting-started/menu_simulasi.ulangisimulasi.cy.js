describe('Cookie Test on Jadiasn', () => {
  // Tangani error global
  Cypress.on('uncaught:exception', () => {
    return false;
  });

  it('Login menggunakan cookie dan navigasi ke halaman Tryout', () => {
    // Buka halaman utama
    cy.visit('https://app-dev.jadinakes.id');

    // Set cookie login
   cy.setCookie('__Secure-next-auth.callback-url', 
      'https%3A%2F%2Fapp-dev.jadinakes.id%2Fphysical', 
      { secure: true }
    );

    cy.setCookie('__Secure-next-auth.session-token', 
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..LOkygr99rwt0ZWGA.JR7gRiVkHiWPja9qy5ivchP-HRGDjpLYjGSWGaTynFURX3dLsSqpxJZeLmbpnrKhug8BAvEMXzYK7aTth9siRj7JdFVDtzHa6RtS-Oj1Ql4BOwhUGJLtn3bXY7IL8qQnUm17DV6pmLX4Kk6s0AF0iXk8k4gGE9RG4Vyed_2ZwSMzeR9pJNaTOSnSwNZdjlscrPcacx1N5U3bCBTdX4ZUAbb95v-IR6en8hYioKAQs_jxU2qN7fD4NOPiFN4U-ebLfGpF7ZOjSs4WvLjnrBXWeWnQYs_hZVKuADk5ux4uIyvh_B6JyV9xUHtk1Alj2g-_LzthHnoO9ZmbZQPt38DcKCzGgqaQ9anBsVrR-JwL89Qcj_e7V2W_3BUADfquQpehRRESkQpzlrZ177P6y6irVzb48aaiFFTzhc2VTY_pf2fjL5pLCzgwmxONiDeCmCf7yW2d8sChYx93_GGYob-oLkVsOfJjID6nzgSmd8V7M67yZT3JKlmKZaMEqruAv4j6-n50sdWCh1iXGee1xJDwNsPbnUG_OSurpsvQ9u9OW8ohuKzj_n8EuzlmAKlyy9-2uhyWKuv49O2-b8EJMf6qTjvBKNJTSipxXQq8hVmoq0TnF68Hsulev67A0gl4OGcHCBi8mRUIG4en6VaIns0_ae94xd9SxbLTkfZBBw2oglf0xp7bYYsrKlAoOW5NwtomBMppHmG0slL06gASGkENAGWZK9c9oAtPmOhAk-u2L6WiPlN1e_N8u4hZ5gktkahGFJU8MgcDUkx-Qh4d-EN1oAwsdctpdkVLAginA-CODxZY3RtM2F2HPM7ZD-FL0ed-MvHt37K8m4pgvjTHbPxDWKAAxE3RJTWoUYB5UJuhwTfACihUr9kihp7aC9XWO0C1zeXh5cMdFIES4UlmCUs90KnS4w_RvuaIMfXQLEFZFi24eeIED1qtarjrxYyollBWMISuhY4b9lY1Vd6Qk-yA9KIWz-Jjots6_gGcBdEDceGflHl-w1UkDjlXgPTTMo_Fo-S_eGJIQz1urJMSpWlBkk1IurdZ6XIflnVFPs8ikblFiQ_kpIi-gRwpzdpFWsm_Vgsxt0Qm-g8zjcce7PL_hzGmI_3XJBNmnzvERCWixssPkRbzJ-a3NqlVQamq4XQwyTRxIz6H60oHpUT55LqdHq1mH0xs9K_fqDcEAqhjF3x72-gOos8G1n1wbEBJeaDpgW-1i0wN1Le5TstqYUr0Z1W1z7vqAagzORsBtHwkVNJxM3G5ocMTu6Cmf8Xln-d-CclvxzqFzPvlGB8yJEZkhtnLqvMScQLVCN_J-E7ecPetojP4Lx4oQIp0LpwFu3EOEbG7zk1ccZA78QTKbLtOyUDQV67fvLHqTRFVCOWerpPBNxIwFzL00BMA6qT0pixpvJkgSr5ltA6_lgIJa_VjmbqFMoQWF6Anuk7LE82XPK8PtyqAA-RlbQ488_Du5WlKzEWdc3NDUZDSeFGcIVekX91ky6KnWcXhwy0q9HxwaU-Yzzdbc3e9Fp3SqiCCb2mD4oa_ulwXJkRIQIUxMpJt_O7_DyvOX8A-IScdfpuFqExPY3Ly1AuPaF971Dv3ARsFkzg9BE_On5XkRwkl4hPsM4sTSEuPDi9VQgavFS_9DjF5aloDDw9HhIfTVgvE0hULTQrL7FjnWyzpI4eRzHc3Y8ji6B51E5RVV9qmA9tUnRNsiA1O0WSIhNCVISIaFb7TRHxz4TtJTrNmBGiZB372DK2Y0a9CBm1f6p8KYdPhiBtCmIWt_rV2n4X3P-NfV0FM5aW60udpLc5uDneaRejQdFzEvz5DGO2FNJG39GZm0HCOjTINkrhh2q740Ou9fNPs7Kss-BR81REarlW36WMIacFH4ysxBELjxadpg6R8Er6HHHGaIPYZ1SUJ5Jsf1jDQEdEMg0PSrhw_QPBphFypGibNzfy-DDZNLzjo-pV-SJNmjYLVhPxu1HSOoaCsGuGPSXdoi0hDgbQ9ji-1tz64zFyI1lUJklCK_FjUKCdbrtQf6Yhram98tYf57H5XF13OwZEz4RIOgttDnYPJoTazUARLj0U_qS5vbSq00Q9ef06KSU2Q6r39.39RItPDwkXpG6MKD3CghtQ',
       { secure: true }
    );

    // Verifikasi cookie diset
   cy.getCookie('__Secure-next-auth.callback-url').should('exist');
   cy.getCookie('__Secure-next-auth.session-token').should('exist');

    // Reload halaman agar session diterapkan
    cy.reload();

    // Tunggu tampilan utama muncul
   cy.get('.text-base', { timeout: 5000 });
     cy.wait(3000) 

    // Klik menu Tryout
    cy.get(':nth-child(1) > .py-1 > .md\\:basis-full')
  .should('exist')
  .click();
    // Verifikasi breadcrumb muncul dengan teks "Simulasi"
   cy.wait(3000) 
    
   cy.get('.py-2 > .relative > .absolute > .w-8').click({ multiple: true });
        //  .should('exist')
        //  .should('be.visible')

   cy.wait(3000) 
   cy.get(':nth-child(1) > .flex-auto > .mb-1').click();
   cy.wait(3000) 
   cy.get('.overflow-auto > .space-y-4 > :nth-child(1) > .flex-auto > .font-medium').click();
   cy.wait(3000)
   cy.get('.text-base', { timeout: 5000 });
   cy.wait(3000)
   cy.get('.focus\\:outline-none > .iconify').click();
   cy.wait(3000)
   cy.get('.shadow-\\[rgba\\(0\\,0\\,0\\,0\\.2\\)_0px_-4px_3px_-3px\\] > :nth-child(1) > .focus-visible\\:outline-0').click();
   cy.wait(5000)
   cy.get('.justify-end > .focus\\:outline-none', { timeout: 10000 }) // Tunggu hingga 10 detik
     .should('be.visible')
    .click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(1)', { timeout: 10000 }).click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(2)', { timeout: 10000 }).click();
   cy.wait(3000)
   //Nomor soal 11
   cy.get('#btn-0010').click();
   cy.wait(3000)
   //jawab soal 11 jawabannya D 
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(3000)
   // jawaban soal 22 
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(3000)
  //Pemahaman Bacaan dan menulis --- No. 1
   cy.get('#btn-010 > .focus\\:outline-none').click();
   cy.wait(3000)

   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(3000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(3000)
   cy.get('#btn-013 > .focus\\:outline-none').click();
   cy.wait(3000)
//jawaban 33 
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
  cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
  cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)

   //jawaban 44 
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('#btn-020').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
    cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
  cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
 //jawaban 55
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
    cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
  cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)

 //jawaban 66
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(5)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(3)').click();
   cy.wait(2000)
   cy.get('.flex-wrap > :nth-child(4)').click();
   cy.wait(2000)
   

   cy.get('.gap-2 > .bg-red-500').click();
   cy.wait(3000)
    cy.get('.text-base', { timeout: 5000 });

   cy.get('.space-y-2 > .focus-visible\\:outline-0').click();

  });
});
