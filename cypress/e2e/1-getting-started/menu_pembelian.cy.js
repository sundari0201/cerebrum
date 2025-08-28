describe('Cookie Test on Jadiasn', () => {
  // Tangani error global
  Cypress.on('uncaught:exception', () => {
    return false;
  });

  beforeEach(function(){
    // Mengembalikan sesi yang disimpan
    cy.loginJadiasn();
  });


  it('1. Checkout Alfamart', () => {
    // Buka halaman utama
    cy.visit('https://app-dev.jadinakes.id');

  //   // Set cookie login
  //  cy.setCookie('__Secure-next-auth.callback-url', 
  //     'https%3A%2F%2Fapp-dev.jadinakes.id%2F', 
  //     { secure: true }
  //   );

  //   cy.setCookie('__Secure-next-auth.session-token', 
  //     'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..xnzm48-9Ia_VuX2C.SYPailT9MyOPrFm-AxnW1SAeiV9xcYqUaopBpvaaKPCuDELRKHvRgDGq9YOXeAiMXJ_gxXLojB_OoAjz60L8MHlaWoS3d7jNmhpQyHYzTZCyRAyjuNpW5-VfCS6AztQS0ySkJqwf30DH4fju42VMuWXKx3CCShHaFq-0HuhIz9q2s9tdPIpgUnR_LMg-qIHQE7F5-FCelEOJiiARRkID_PfG7edsd7W4FNeOQj-kTMcG4flq39Ifhb7_TipI4UWHk7ZgCaldzn3HFgWlsF4vuVtv-a2GI4AVU6LJKfAOQZ_qmsOklmXVHvcbT7QMZcPvWjxtxHqx2UE3j_orhUJKqYYF7VtZeEMBv2fmpbepGu783bIP5II9-X1lUV2u7zbpE-ML1I7qQfd0jRg4FyqChFy0hjOmYoRX318z6VH8yDtWrp35auTtwAH4KoU3KlVCMS-SMkKsboFlrLGdK-Xb2Kv3VJkCDs1Jd_tIigf2RqxJnE0EPBmkSkFPYL4U56yoma0i-3pnal3E97-smaetFsuyhuWkwMomCD7ILC8Kt7vpkrCFoB_8lCNPzRY8iQn3Kfyfe7Pxs4rJTbMHh_3C4udTDn4CiKkvw7W0EQPrO3YV2_qcnGndOzqEFt9og9Z9syP8N6iJLIT39oeESozo1bF9LZkvn1nv5bDc3RL--FtOp0GD3k-AoGxzxwF1vWS1K6AKIYozMJ8V4h1P_-lsvRXd5sm-Ey3YQwm9dEGflRYfOyh9jbUqxdjYyy-BMVugLA-ABz4nwc8I-7xRe3_lZzSBVT9anxsvrvWKOJj3aSWiP7arwqy6AreWfWE7xpn18otUlzQi8JlmTXVqwEybciXvWQ3psN3ClnhRneJVJa0FQU8DNpZcY1uwnau1Lrq60ruMbyjK4Ph8Nbio7sME_QDShzvMt1JQsLO2KM11KeNhwoTDYr04od9JGiM9B0nXOqF39kp5qkgFygLhxiDTLC750QmRF6l5x1caAkrSeOdJdzdnx4Qiuw3iW3a9Oj-VyCD-dYdQI5ZOqZE1JQTt35G6gNnXQxYJth9ix2ThWcJiPx7xWMvsbxVtnFvzD2NcSv1gCUAfeANKBPeod6hr07_VeKG_G0gYDDLRIiqQzSzR9Eqsq39gz6b8wDvO1OpsK0lYFwTUljnXyjWUtsLsN_O0YqFGwjclLbX9UqS8xBOQfI-EjJlKgIoGw4n1cleofhFLyG_n468ahSCAX3eZ2WMD8Sf3N3y35RZ6RvEyU5Jzi_tWvoJjUl5-luWmJhVgwrLqGZ7bztoMQn1S2a8OkjRw5S1jfkOpdb802Cpg3jElBUmDIu_J-yMS4m8Zt6A6Dnh1PPWHKQwwe8KB_Uea_4dahACSaoqzamHdKFKFMRoVDXUhWivinrPDZK_pGt9hKivC3I9pRvDb4PR3fTCE5GKH8eJnBMCz4S9SIB92PKQXYqF1Hqneys58jLL6I6rTqvp8tXWJef7FRiRNZLwIkiFLipbOyEawzO8JveA9WyxNnSLIKHN-rsBdB64QfWGBvhPqob0EHt7yfyk8ATYDbT3G_JY1NhA6WSo-1KSI3RyfzHB4nAXaFnQbk5Xsk_UqGn0XMJs_K2eqpYkJPMaE3nSqg-24hr5xfmtasFw7pNb_Q9oGErIW2pPzGgVAb5JZW24E1VacptwFj3DBqjAbThcHCekb7HArnuB3gylfMRt0KRl6gynvkITzPdIoMzZXJNXSB_egIwse4T_2cvQb6memCkx4tsmiL86Nh5kIKExshx8EQ-tKcv5zEZnsW_1wynkgUjDqLQPdmBParHvBQK6HmAvbEevWAY_4MpWRIW0vsrsxj5yH2c1fh0rge8CgSjQyEY7i2ng8EUHxXl3OTJ0F8LZkAZfx5lgYwJb6QsdTdNxuqlu0bkokdNSrWzk7LEz5wtLQBpQfojZQdEdsM9d46OlySKlsAUE42wKhSEXkp4i063M5Q2DPQ_UuA1yCFnnVAwBoT-39zi-AobcJGSFRcus5tfMbh1kHSZhiKWMpc0zZbK6cghstB_2QTj3dfWh_VkkHq8SxmWx9muL80lWPgmAGMsjPVeCph8SLxX0LkQiSOR6S.lRPDl2ocnW-vj-e_sfSekg',
  //      { secure: true }
  //   );

  //   // Verifikasi cookie diset
  //  cy.getCookie('__Secure-next-auth.callback-url').should('exist');
  //  cy.getCookie('__Secure-next-auth.session-token').should('exist');

    // Reload halaman agar session diterapkan
    cy.reload();

    // Tunggu tampilan utama muncul
    // cy.get('.text-base', { timeout: 5000 });

    //) Almart - klik menu pembelian 
    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
   //chekout dari tombol section promo "Beli dengan voucher"
   cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
  .should('be.visible')
  .click();

   cy.get(':nth-child(9) > .p-4').click({ multiple: true });
   cy.get('#headlessui-disclosure-button-SZ7s8siktv_23 > .iconify').click();
    cy.wait(2000) 
    cy.get('#headlessui-disclosure-panel-SZ7s8siktv_24')
  .should('be.visible');

   cy.get('#headlessui-disclosure-panel-SZ7s8siktv_24 > .flex-col > :nth-child(1)')
  .find('.sm\\:p-6 > .flex')
  .should('be.visible')
  .then(($el) => {
    cy.wrap($el).click();
});
cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
cy.get('.space-y-2 > .shadow-sm').click();
//Kode Va nampil 
cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
//barcode nampil 
cy.get('.px-4 > .mx-auto').should('be.visible')
// verifikasi atas nama 
cy.get('.flex-auto > .text-gray-500 > .font-semibold')
  .should('have.text', 'PT. Edukanesia Nusantara');
});

//  it('2. Checkout indomart', () => {  
//     cy.visit('https://app-dev.jadinakes.id');

//     // Set cookie login
//    cy.setCookie('__Secure-next-auth.callback-url', 
//       'https%3A%2F%2Fapp-dev.jadinakes.id%2F', 
//       { secure: true }
//     );

//     cy.setCookie('__Secure-next-auth.session-token', 
//       'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..xnzm48-9Ia_VuX2C.SYPailT9MyOPrFm-AxnW1SAeiV9xcYqUaopBpvaaKPCuDELRKHvRgDGq9YOXeAiMXJ_gxXLojB_OoAjz60L8MHlaWoS3d7jNmhpQyHYzTZCyRAyjuNpW5-VfCS6AztQS0ySkJqwf30DH4fju42VMuWXKx3CCShHaFq-0HuhIz9q2s9tdPIpgUnR_LMg-qIHQE7F5-FCelEOJiiARRkID_PfG7edsd7W4FNeOQj-kTMcG4flq39Ifhb7_TipI4UWHk7ZgCaldzn3HFgWlsF4vuVtv-a2GI4AVU6LJKfAOQZ_qmsOklmXVHvcbT7QMZcPvWjxtxHqx2UE3j_orhUJKqYYF7VtZeEMBv2fmpbepGu783bIP5II9-X1lUV2u7zbpE-ML1I7qQfd0jRg4FyqChFy0hjOmYoRX318z6VH8yDtWrp35auTtwAH4KoU3KlVCMS-SMkKsboFlrLGdK-Xb2Kv3VJkCDs1Jd_tIigf2RqxJnE0EPBmkSkFPYL4U56yoma0i-3pnal3E97-smaetFsuyhuWkwMomCD7ILC8Kt7vpkrCFoB_8lCNPzRY8iQn3Kfyfe7Pxs4rJTbMHh_3C4udTDn4CiKkvw7W0EQPrO3YV2_qcnGndOzqEFt9og9Z9syP8N6iJLIT39oeESozo1bF9LZkvn1nv5bDc3RL--FtOp0GD3k-AoGxzxwF1vWS1K6AKIYozMJ8V4h1P_-lsvRXd5sm-Ey3YQwm9dEGflRYfOyh9jbUqxdjYyy-BMVugLA-ABz4nwc8I-7xRe3_lZzSBVT9anxsvrvWKOJj3aSWiP7arwqy6AreWfWE7xpn18otUlzQi8JlmTXVqwEybciXvWQ3psN3ClnhRneJVJa0FQU8DNpZcY1uwnau1Lrq60ruMbyjK4Ph8Nbio7sME_QDShzvMt1JQsLO2KM11KeNhwoTDYr04od9JGiM9B0nXOqF39kp5qkgFygLhxiDTLC750QmRF6l5x1caAkrSeOdJdzdnx4Qiuw3iW3a9Oj-VyCD-dYdQI5ZOqZE1JQTt35G6gNnXQxYJth9ix2ThWcJiPx7xWMvsbxVtnFvzD2NcSv1gCUAfeANKBPeod6hr07_VeKG_G0gYDDLRIiqQzSzR9Eqsq39gz6b8wDvO1OpsK0lYFwTUljnXyjWUtsLsN_O0YqFGwjclLbX9UqS8xBOQfI-EjJlKgIoGw4n1cleofhFLyG_n468ahSCAX3eZ2WMD8Sf3N3y35RZ6RvEyU5Jzi_tWvoJjUl5-luWmJhVgwrLqGZ7bztoMQn1S2a8OkjRw5S1jfkOpdb802Cpg3jElBUmDIu_J-yMS4m8Zt6A6Dnh1PPWHKQwwe8KB_Uea_4dahACSaoqzamHdKFKFMRoVDXUhWivinrPDZK_pGt9hKivC3I9pRvDb4PR3fTCE5GKH8eJnBMCz4S9SIB92PKQXYqF1Hqneys58jLL6I6rTqvp8tXWJef7FRiRNZLwIkiFLipbOyEawzO8JveA9WyxNnSLIKHN-rsBdB64QfWGBvhPqob0EHt7yfyk8ATYDbT3G_JY1NhA6WSo-1KSI3RyfzHB4nAXaFnQbk5Xsk_UqGn0XMJs_K2eqpYkJPMaE3nSqg-24hr5xfmtasFw7pNb_Q9oGErIW2pPzGgVAb5JZW24E1VacptwFj3DBqjAbThcHCekb7HArnuB3gylfMRt0KRl6gynvkITzPdIoMzZXJNXSB_egIwse4T_2cvQb6memCkx4tsmiL86Nh5kIKExshx8EQ-tKcv5zEZnsW_1wynkgUjDqLQPdmBParHvBQK6HmAvbEevWAY_4MpWRIW0vsrsxj5yH2c1fh0rge8CgSjQyEY7i2ng8EUHxXl3OTJ0F8LZkAZfx5lgYwJb6QsdTdNxuqlu0bkokdNSrWzk7LEz5wtLQBpQfojZQdEdsM9d46OlySKlsAUE42wKhSEXkp4i063M5Q2DPQ_UuA1yCFnnVAwBoT-39zi-AobcJGSFRcus5tfMbh1kHSZhiKWMpc0zZbK6cghstB_2QTj3dfWh_VkkHq8SxmWx9muL80lWPgmAGMsjPVeCph8SLxX0LkQiSOR6S.lRPDl2ocnW-vj-e_sfSekg',
//        { secure: true }
//     );

//     // Verifikasi cookie diset
//    cy.getCookie('__Secure-next-auth.callback-url').should('exist');
//    cy.getCookie('__Secure-next-auth.session-token').should('exist');

//     // Reload halaman agar session diterapkan
//     cy.reload();

//     // Tunggu tampilan utama muncul
//     cy.get('.text-base', { timeout: 5000 });
//   // 2) Indomart -  Klik menu pembelian 
//    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
//    //chekout dari tombol section promo "Beli dengan voucher"
//    cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
//   .should('be.visible')
//   .click();
//   //Pilih pembayaran tipe convenince store 
//    cy.get(':nth-child(9) > .p-4').click({ multiple: true });
//    cy.get('#headlessui-disclosure-button-SZ7s8siktv_23 > .iconify').click();
//     cy.wait(2000) 
//     cy.get('#headlessui-disclosure-panel-SZ7s8siktv_24')
//   .should('be.visible');
//    //Pilih pembayaran indomart 
//    cy.get('#headlessui-disclosure-panel-SZ7s8siktv_24 > .flex-col > :nth-child(2)')
//   .find('.sm\\:p-6 > .flex')
//   .should('be.visible')
//   .then(($el) => {
//     cy.wrap($el).click();
// });
// //Klik tombol bayar 
// cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
// cy.get('.space-y-2 > .shadow-sm').click();
// //Kode Va nampil 
// cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
// //barcode nampil 
// cy.get('.px-4 > .mx-auto').should('be.visible')
// // verifikasi atas nama 
// cy.get('.flex-auto > .text-gray-500 > .font-semibold')
//   .should('have.text', 'PT. Edukanesia Nusantara');
// });


//     // 3) BNI -  Klik menu pembelian 
//    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
//    //chekout dari tombol section promo "Beli dengan voucher"
//    cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
//   .should('be.visible')
//   .click();
//   //Pilih pembayaran Bank Transfer 
//    cy.get(':nth-child(9) > .p-4').click();
//    cy.get('#headlessui-disclosure-button-SZ7s8siktv_25 > .iconify').click();
//    cy.wait(2000) 
//    //Pilih pembayaran Bank BNI 
//    cy.get('#headlessui-disclosure-panel-SZ7s8siktv_26 > .flex-col > :nth-child(1) > .sm\\:p-6 > .flex').click();
//   //klik tombol Bayar sekarang 
//   cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
//  //klik konfirmasi ya
//   cy.get('.space-y-2 > .shadow-sm').click();
//    // Va Nampil 
//   cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
//    // verifikasi atas nama 
//   cy.get('.flex-auto > .text-gray-500 > .font-semibold').should('have.text', 'PT. Edukanesia Nusantara');

//     // 4) Mandiri -  Klik menu pembelian 
//    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
//    //chekout dari tombol section promo "Beli dengan voucher"
//    cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
//   .should('be.visible')
//   .click();
//   //Pilih pembayaran Bank Transfer 
//    cy.get(':nth-child(9) > .p-4').click();
//    cy.get('#headlessui-disclosure-button-SZ7s8siktv_25 > .iconify').click();
//    cy.wait(2000) 
//    //Pilih pembayaran Bank mandiri
//   cy.get('#headlessui-disclosure-panel-SZ7s8siktv_26 > .flex-col > :nth-child(2) > .sm\\:p-6 > .flex').click();
//   //klik tombol Bayar sekarang 
//   cy.wait(2000) 
//   cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
//  //klik konfirmasi ya
//   cy.get('.space-y-2 > .shadow-sm').click();
//    // Va Nampil 
//   cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
//    // verifikasi atas nama 
//   cy.get('.flex-auto > .text-gray-500 > .font-semibold').should('have.text', 'PT. Edukanesia Nusantara');

//    // 5) Mandiri -  Klik menu pembelian 
//    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
//    //chekout dari tombol section promo "Beli dengan voucher"
//    cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
//   .should('be.visible')
//   .click();
//   //Pilih pembayaran Bank Transfer 
//    cy.get(':nth-child(9) > .p-4').click();
//    cy.get('#headlessui-disclosure-button-SZ7s8siktv_25 > .iconify').click();
//    cy.wait(2000) 
//    //Pilih pembayaran Bank mandiri
//   cy.get('#headlessui-disclosure-panel-SZ7s8siktv_37 > .flex-col > :nth-child(4) > .sm\\:p-6 > .flex').click()
//   //klik tombol Bayar sekarang 
//   cy.wait(2000) 
//   cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
//  //klik konfirmasi ya
//   cy.get('.space-y-2 > .shadow-sm').click();
//    // Va Nampil 
//   cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
//    // verifikasi atas nama 
//   cy.get('.flex-auto > .text-gray-500 > .font-semibold').should('have.text', 'PT. Edukanesia Nusantara');

//andiri -  Klik menu pembelian 
//    cy.get('.py-1 > :nth-child(3) > span').click( { multiple: true });
//    //chekout dari tombol section promo "Beli dengan voucher"
//    cy.get('.flex-none > .relative > .p-2 > .mt-4 > .shadow-sm', { timeout: 10000 })
//   .should('be.visible')
//   .click();
//   //Pilih pembayaran Bank Transfer 
//    cy.get(':nth-child(9) > .p-4').click();
//    cy.get('#headlessui-disclosure-button-SZ7s8siktv_25 > .iconify').click();
//    cy.wait(2000) 
//    //Pilih pembayaran Bank mandiri
// cy.get(':nth-child(5) > .sm\\:p-6').click();
//   //klik tombol Bayar sekarang 
//   cy.wait(2000) 
//   cy.get('.my-4 > :nth-child(1) > .focus\\:outline-none').click();
//  //klik konfirmasi ya
//   cy.get('.space-y-2 > .shadow-sm').click();
//    // Va Nampil 
//   cy.get('.flex-auto > .relative > .focus\\:outline-none > span').should('be.visible')
//    // verifikasi atas nama 
//   cy.get('.flex-auto > .text-gray-500 > .font-semibold').should('have.text', 'Brandup.id / Halo Bali')
});





