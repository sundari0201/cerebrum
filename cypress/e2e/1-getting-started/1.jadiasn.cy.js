describe('Cookie Test on Jadiasn', () => {
  // Tangani error global
  Cypress.on('uncaught:exception', () => {
    return false;
  });

  it('Login menggunakan cookie dan navigasi ke halaman Tryout', () => {
    // Buka halaman utama
    cy.visit('https://app.jadiasn.id/');

    // Set cookie login
    cy.setCookie('__Secure-next-auth.callback-url', 
      'https%3A%2F%2Fapp.jadiasn.id%2F', 
      { secure: true }
    );

    cy.setCookie('__Secure-next-auth.session-token', 
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..w_mEmItpQH_U85sY.6EIL3_p4QuiW7tg8-eUE1D4-N0YmuQ0E2Mxtqjlpkk1H8oisNKNcKxMTwn0jz4lzQVDhY_eKlz82MHwhN8j29p4K7N89Hc0-yvSeKfjgEA8J1ymarsqtwnbcl_-uJW2AoYZWW_dd5DqI-7YH-Duhgcs_DdUKy-dRynDPU805XfP7udIeCeTYMMHBUGBpy4o7F5rbscMetzQrFf2-wxNebQABFLvTtrDcJ0z1OfpvNUnygCx-EYV2wIcd0dSW0g2MUHgj1wP8DPeqHATXutK-FUkTAiYSgwZRSlumnT6MmnCjXvkeC9Tb3uXVI9bUwM1L7Z33I3MmjvudhZT1wPNqOC6AMv6jXkUhCN38f86LWX35cZHv5hEkYwQYMYN-MnGRDLwZhGZqr-do9Oa244m5zmy5ALoI6KSZt1U8VoaT9ddk6bcWs6PXusGeNGAJ7kMecdFDncuJTd0rsILKxOaz7QxIAaILDsGKNZxgW_xxirVdTf_9lT31LPvKxLLjU_8FkNqyRvNYUVJMQy_nYHq_aigPvk-Uw_ZOy3OeeHK5EIem4eM3jSPJKovyOr-ErTunNqyb58EIGHYkwKl_jWj2QKXEjhvVG3xoI3exdAdGRlUyLZd4-Jpm6kIT78qW5g_nLuCtWylW3G04Qe3ixA8dNxo4OQMKLsNyGvPp3sQ0S76-L4W43RXwlkNcjRl-mY3kyMyHBcnXywffYI2i_YN4x3AuXCu_8UP2X-qoL4CtuYA8L0WGyopbRclL6lbNmoBv7N1XkuauCxZUOvgwqtvAAQCWXyAHWq9_kv-Gl797aHOR_GVP1HCTfmogICVPwwz3F2wgeHYxyBVAHdhC3PAGh2plag7fQxHoUyAs-urTVrbYpAqKQdgk_9dPbu_AWADYuwVQrf5-hm5g3nlPkkjact12GZdPahUUk1UiI3SjZdolszqUvrAJFj0Kc6mDBsEqn1BuumSm30zjLCn7vzRXWXdhMQeJxc3rwpRh96ca-BYOVWDwdiD49npf_gzF-Smxd04zfWAjjz3kkiBY2dXa5YhNgcW0JwtHfQi4M3NSXY5bxGgS-p3FND8iAsFvSWpMgCJfYy2Ob1Wv_CbBv9TSY-64mChbHOFLhGo5rSeq7BXpMJax24ra9GY2aTd2YUjRzWT3hbVHZD1gqzDnclWaMdqS1401S4OmXzafTX11NheYxSQm399WEs2_4CY-uO0z2WjFGmP37rJ9-d7_iZiqQOTPfFJMUoXVaM913XE__dhhKGtPT0mZoiYjVh1ClaCV9FIwUcTerLn1gQ-dFycH97IS6l5vy7ynvto9gqabKDq6eeVm2yLbniqK--XC7_OwS3S0Y1x7XOlfHB9oneMRNTo4xq9uZPbgcgoYzTBYwwGyqbCqm2-yD-_hM4zHv4QcFtJ-LHRe4BRbVqaKIx-eCjCEXg7HMEVFmOY9ykZEe-QEUNe_4faqu05sTsUsWCnVAIL_Rww_Z_nCCk6sVs9AveYz0-WCC5JMiiUZ5A-oxl2RbHlCKE58Ir1DhmkoJJ5jibBcX7Wx42tTOgTeSXBXpW_V-0VBtMlcmYrfcS1oKO3VzSeogqYtF-Wn9d5NP5gk33cCyxXrFB8s5PzOr4cUusI3JIqGktZu7rABiq5zcjwBu8gyz74eBIF27wrnZk0EHzNpLHxCAZOp1rLUjISX957JJT5xxPtF8B6_MsSg3tyjLAEcrpuVGCvYEJiux15FW_jngkmjZnC9GNxtNNRohLM18Nc8mZF4-DixNfZ5ZNYzgk2tVpnW9K0vWDXZFo6LqAA1rde8qLVSvNWsZl_I4uz7On_QWZ0_9g2QOfDrHZsLYqeeEEzCuXHg2OUv3lFHLHCCNYmKyxZpG8CdywdxUc3wYrDfInjaHD85hl7q6rw-QCVx9krxM41SM3AXZ-ubW1sxnjqpNJ0Lw_fyfBgXkrKtdXYK_KYZRUkIYGOnMjCekQiGtyr7eOb56cuEjM9OUY8.wxaNwm7PdsDIik5SzV-A6A', 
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
    // cy.get(':nth-child(2) > .flex-none.w-60 > .fixed > .h-full > .max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(1) > .py-1 > .md\\:basis-full').click({ multiple: true })
    // // Verifikasi breadcrumb muncul dengan teks "Simulasi"
    // cy.wait(3000) 
    
    // cy.get('.py-2 > .relative > .absolute > .w-8').click({ multiple: true });
    //     //  .should('exist')
    //     //  .should('be.visible')

    //  cy.wait(3000) 
    //  cy.get(':nth-child(1) > .flex-auto > .mb-1').click({ multiple: true });
    //  cy.wait(3000) 
    // cy.get('.overflow-auto > .space-y-4 > :nth-child(1) > .flex-auto > .font-medium').click();
    //  cy.wait(3000) 
    //  cy.get('.shadow-\\[rgba\\(0\\,0\\,0\\,0\\.2\\)_0px_-4px_3px_-3px\\] > :nth-child(1) > .focus\\:outline-none > span').click();
    //  cy.wait(5000)
    //  //cy.get('.justify-end > .focus\:outline-none').click();
    //  cy.get('#headlessui-dialog-panel-zSEivjycv8_4 > .justify-end').click();
    //  cy.wait(3000) 
    //  cy.get('.justify-end > .focus\\:outline-none', { timeout: 10000 }) // Tunggu hingga 10 detik
    //  .should('be.visible')
    // .click();
    // cy.wait(3000)
    // cy.get('#btn-000 > .focus\:outline-none').click();
  });
});
