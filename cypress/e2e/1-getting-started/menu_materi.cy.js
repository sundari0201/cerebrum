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
      'https%3A%2F%2Fapp-dev.jadinakes.id%2F', 
      { secure: true }
    );

    cy.setCookie('__Secure-next-auth.session-token', 
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..lI_tpTDiBC8RM0dX.fJdOiOwXwE4Oljh2rVuo9gG9-0E36t0kl21AgHSTADUDuRaJDQCxIdfNuo5g1CwyG9KxMdtn1u0unnf_iTIFHdSbDltNNa6GgHCfkfPK8WHa-i3SQrpnV641rqMbAG477NnDFqTKOjjP4iTT2QaSCrqHFz8mUMaZhAzQGbgGUwC0udpKeRkbtNoA2X2yldyIZVprNgQSYva8ipV3y_FABP3NAkgSLnIzfXm5vmqu2KpeqbQf9EGisukm5Fcj62PcPRyohI35OOG4idjQ9SCbo9pTXNmPJ_BnpWRUM4Iw9Cp5ld7Yz1DQf8D52feN9KOjdI0UhQmh6GwEWCY4AxNVdD66yr7OJHFbevKxoJ7lHSC5iKxJpF2uUVVzVdeKuoNKGCmVtOSthlqkLVBq7BTeMnj97TcYUjQ4Z78t7qTJI1dbIjIsN_GhAQZaDv0CZUDXl4tbhtbgkNxMSm0UEL5NQyekErF-yHPnNruh-UuTYjDOLj4Kuid0g7BcDz4-ZofWFieDShEMA7n8LrzFarcQZjZ-FQZy5qo9vv-z2NfsKIS-6Gq54bPyOLSScMdr0U5OWG0PIqjsyp_l6ZE2XqjYXqX89ENYT2hYUjlZM2Qfyc-4693vVaI6FNx-M_5LQ943fxqqQ4eZYg7nhYr9i31_v-MZWWRIv7_9gWpD9nSjvCVm9inPIwllv3nrGYzHSPy67vzBgLiJ5Ln-YbKuELs6AoY05_5L6Ni0YCWCsjKNK5sZflWyaTBsv1neQ49wX1Gs1zzv9QdjI9JLVkOW1L8_l2WRicRvKBpNqHOhEZr_Ul8zKON5_xcVoMc7m0Hk8FKY4_phOrWGv1Ys8Z0iQKuT65vRQPMsl-Vrfnn6fQ_7S1FHM7jIvmONo_bQ6qPIUVpCN0KwjyuZrjKwdC1sYceoufDfGW3nNB4r_-ER3ew0fKFCpNe-ASZ4VcNndKDkZTWM2b0QTek59X7Q2O7lKem2FNmvyNXvc1gMOAH4A7eCcnuatebbV5yoJ1sGtS6qiMepDFbDPuDBiTeUbykO6okF3B2mKh6mIjyZEpsMo-8tykAvS4D3__Ju4_E9NXE7HI0AOh3IB1-l1L9Es1CFSlmX63UIMnUVY06g6lqJ-BdeCb06jBHXlIsIFrgA68p3ZZEcjerBKrmd5JFI-GLNm2vi5eDKWGNroIbzMloMEYJbSlcRLF-U5TaS3J4buFI3MYBo-hq48bF5mMltk0E997nNeCBMnyG_omW9PTa3I_p-DEv_RLrNHRe456HbmLk_8YIXvoamBNdxqTaR75OAS3AYsz6bpcpTZxQbp9IgIxeOGLa92k34QtjOTZLRHc7tXt8sLGIdkjsyKGNU4fLuLYiK8mVmbWScd1W88LhV6fVwvBq67fhKENfNkDfSggNgq12ldx4CpaVea-HkGiU24Of-v3RTjIXN2koZS-hMHveDkegefvzPH06VVsINkP7c7FfExUN3aoa_odvXqB52j_gwcGlDtvj5HY16P41Dacb54q2UD0Vj663pUAhAQTyEfSDsZcwe0rfUZdO62aYR-1dPTrQdfipQ-Bcrt2bA1_n76YdwvruoK-WeSTNztekEm5YXdmuDuKDf004ynOQhLIch_qKD3noLDG73ekkmeyn0PXoauLPAGI9hfdDUvrQBJApB0W65GxP575o8fxUkiAGrMrxKksgXoWjoBFdZheLwnfIoWSAJ2Aw0zLgN2A5FSLnV5A7i-KYmEGI0Y68z4fNGDWKaX7XkoPFEVsHJTWzHVV8qPlrHVoIn_SqCRc0KBFTEhoI7JquAeSIIFuBYzmSQO1lucs-PILwPPdsf4ADfAkr18tBb2nxdPW491hdZASklWL7IdBYcgNxGp-rWvnyZYw4MuU7FaS_AZaNghAHho7qiSpqY73XxBIq0gW8HD5ytCDY5fvJqXYSlJLdmlyTOM0tprirEdHCUWafVuraHXligolEwtSa-mYX9Ip8-nJEf1me9F-eegltka--B3FT_oYQizCjUjH_gqsxxP6P4VV9vAp7CJARfOwIdJ2M-s1eORYcYzjJyvBbpy8TmBU3oRMWMyww_OWSdavOuzY94-InSba06dYkQ.opXA2QaeSp5uzXUfSX6EVA',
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
    cy.get(':nth-child(3) > .py-1 > .md\\:basis-full')
  .should('exist')
  .click();
    // Verifikasi breadcrumb muncul dengan teks "Simulasi"
   cy.wait(3000) 
    
  // cy.get('.py-2 > .relative > .absolute > .w-8').click({ multiple: true });
        //  .should('exist')
        //  .should('be.visible')

   cy.get('#category-16 > .m-2 > .my-4 > :nth-child(1)').click();

   cy.wait(2000)
   //Verfifikasi judul lesson 
   cy.get('.text-sm > .text-white').should('be.visible');
   cy.wait(2000)
   //verifikasi kategori di judul lesson 
   cy.get('.text-white\\/70').should('be.visible');

   cy.get(':nth-child(1) > .flex.items-center > :nth-child(3) > .focus\\:outline-none > span').click();

   // 1) Verifikasi data item video di list chapter 
    cy.get(':nth-child(1) > .bg-white > .gap-2').should('include.text', '03:00:00');
    //Klik item video 
    cy.get('.shadow.active > .bg-white > .gap-4 > .flex-auto').click({ multiple: true });

    //Verifikasi Judul video nampil
    cy.get(':nth-child(4) > .flex > .block').should('be.visible');
    //Verifikasi icon Judul like nampil
    cy.get(':nth-child(3) > .p-2 > :nth-child(1)').should('be.visible');
    //Verifikasi icon dislike nampil
    cy.get(':nth-child(3) > .p-2 > :nth-child(2)').should('be.visible');
    //Verifikasi icon share nampil 
    cy.get('.p-2 > :nth-child(3)').should('be.visible');
    //Verifikasi icon report nampil 
    cy.get('.p-2 > :nth-child(4)').should('be.visible');
    //Verifikasi icon save nampil 
    cy.get('.p-2 > :nth-child(5)').should('be.visible');
    //Verifikasi tab daftar konsep nampil 
    cy.get('#headlessui-tabs-tab-39Q85lIXra_1').should('be.visible');
    // veirifkasi detail data daftar konsep 
    cy.get('#headlessui-tabs-panel-39Q85lIXra_3 > :nth-child(1) > .space-y-3 > .text-neutral-500 > p').should('be.visible');
     //Verifikasi tab Timeline nampil 
    cy.get('#headlessui-tabs-tab-39Q85lIXra_2').should('be.visible');
    //Klik back ke chapter 
    cy.get(':nth-child(3) > .flex > .block').click();
    
    cy.wait(3000) 

   //2) Verifikasi data item Tugas di list chapter 
    cy.get('.timeline-course > :nth-child(2) > .bg-white > .gap-2').should('include.text', 'Tugas');
    // Klik item tugas 
    cy.get(':nth-child(2) > .bg-white > .gap-4 > .flex-auto').click();
    // Verifikasi judul page tugas nampil 
    cy.get('[class*="h-[calc(100vh-76px)"]')
    .find('.sm\\:hidden > .py-4')
    .should('be.visible');
    //Verifikasi tombol submit nampil 
    cy.get('.bg-gray-50 > .bg-primary-500 > span').should('be.visible');
    //klik back ke halaman chapter 
    cy.get('.sm\\:hidden > .left-4 > .iconify').click();

    
    cy.wait(2000) 
  //3) Verifikasi data item Flashcard di list chapter 
    cy.get(':nth-child(3) > .bg-white > .gap-2').should('include.text', '5 Total Kartu');
  // Verifikasi klik item flashcard 
  cy.get(':nth-child(3) > .bg-white > .gap-4').click();
  // Verifikasi judul page flashcard nampil 
  cy.get('.sm\\:hidden > .my-2').should('be.visible');
  // Verifikasi cardnya nampil
  cy.get('.card-front').should('be.visible');
  // Verifikasi tombol selanjutnya nampil 
  cy.get('.space-y-4 > .px-2\\.5').should('be.visible');
  // verifikasi icon back ke page chapter
  cy.get('.left-0 > .iconify').click();

   cy.wait(2000) 
  //4) Verifikasi data item Rangkuman di list chapter 
  cy.get(':nth-child(4) > .bg-white > .gap-2').should('include.text', 'Rangkuman');
  //Verifikasi klik item rangkuman 
  cy.get(':nth-child(4) > .bg-white > .gap-4 > .flex-auto').click();
  //Verifikasi judul page rangkuman 
  cy.get('.relative > .py-4').should('be.visible');
  //Verifikasi icon report rangkuman 
  cy.get('.right-4 > .iconify').should('be.visible');
  // Verifikasi klik icon back ke page chapter 
  cy.get('[class*="h-[calc(100vh-56px)"]')
  .find('.relative > .left-4 > .iconify')
  .click();

  cy.wait(2000)
  //5) Verifikasi data item kuis di list chapter 
  cy.get(':nth-child(7) > .bg-white > .gap-2').should('include.text', '2 Pertanyaan');
  //Verifikasi klik item rangkuman 
  cy.get(':nth-child(7) > .bg-white > .gap-4').click();
  //Verifikasi judul page kuis 
  cy.get('.justify-center > .flex-auto').should('be.visible');
  //Verifikasi jumlah soal nampil 
  cy.get('.mt-4 > p').should('be.visible');
  cy.get('.min-w-\\[400px\\] > .relative > .px-2 > #btn-0').click();
  cy.get('.flex-wrap > :nth-child(2)').click();
  cy.wait(2000)
  cy.get('.font-semibold').should('be.visible');
  cy.get('.space-y-2 > :nth-child(1)').click();
  cy.get('.mb-4.flex').should('be.visible');
  //Klik icon close pembahasaan 
  cy.get('.sm\\:px-6 > .flex > .focus\\:outline-none').click();
  //Klik icon kembali chapter 
  cy.get('.left-4 > .iconify').click();
  });
});
