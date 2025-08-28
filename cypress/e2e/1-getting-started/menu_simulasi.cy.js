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
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..A-nVN9SxLHXgsALc.m6IoWVaGikTFDfcHxLfhP0C8r7tLzJ9qTSeB4eRs756_RId4myiIEUBIny29jzS1VxpihMsr7IJ1YPU9mnYIVZyznaGwyw29Yq3XIOHMCWbYoGzk3d7k0szmKulyaQLghSsjweRnD7w-bAzC3yFPlv6dMId9h27KOHvS0MQILefhCSd-CKRHzgfkmJ4DDRNwtNia-kg31lI_ixEZBtA66oZrpMoA6_4itnT9ZB04Qh27Z43ExldYzywWVkMwe2Y-aGLwwb7KUQlzsuKiPJo0GJvJUhtVxtqsEAcTKUC42jT07vpJ1vk6yhoQgAyyVaI5T0eMnrY8dwIynGo-nJn40vrEa8ypdZ38RJOItSCM8AvMROaHLo-cHoGpImgGX3iYnsVLECzOx3B6d7ff4nPcQQ4PdOFmtDyx-2VbO8LRvSmd8oAYhctZk7WqfFcNC3OCD9R2KYgdCGT1wFgc6AUwLaluUUrkO6lVohkvx7DKeMRnIuQTk40wIZFN4FsUbrWqRA3tCksvjO3Yl4BcT_JFwvaQvP2W3xp-Gns1nkKDlgd80gGDQeb8dupbe3VTdJ0L39I6ijUSw4E4UHoEs0c_xMNPfzBygmi8DXsxO7VRfhoouuRqnOIns2n81n42GCyS1z0BsuewmU4EaQizebP5hCCt8QJyDs2jq7bmGVFmGT6vYUAbtyozBYT7EtQRSIi6FhaJ0kC2JQes7-FkXXW463adnUsTqkfyjiNy2b6Yi22II2oiY-sd-57UK_rqI2ECBW_uzBh2IQP3WXyA1sho0jjkQIU2z215iDaR8hriGIsiJJUuF5p8ywgaEhv548Svlu9Tz9YYdAGGowB0ppdCLNvzrEwzdRS0ZQSa0sF9hhiWl-BVrsoUMs8Flmp4VnA3LjnEOqYpz1ySttc-bCShb-1mKeilx08cQaPGt7mnvbD4MyXOLA3vVq3ck7ssN6x_fFwI23BiF2mBawLMQ9oQ0r-jHcOJ0VlMcWa7s-NAOI07LdxWk21MMmRAn23vTZPdcoKSOoIttXz3Fgh9vE6DmT_NLvRqWCFTGh9Jcukt090m7WdPTED0PT_mWAwdMsnN6uBCKHam1kLE3GmeqYbk559FQPBhQW2BGOIYjZ24I2kgopiXrhF77N3NfLvqKPiRQXv8UT_WPd3oc3cz9V-6Bu1JwktaaG_1wA1KwnqNX7veCtRN5vn7dQ8t6HCllTVsyybLsuee5qbJSGjOjwUwo2kP4VF60TzHclbwPpGquvj5qjkQ4lM86KwpdxKz3lnqIVhJoOJ3FRnZATp0u3iqi6mncoanAZZ0xyxy0dFUy7eBu0wcwSd3h7yvlHeoC-FqoSZBI55-ylxQWDfxoJTdwJa7b2riD7tJxUbBg3sZm0aSTaY7_jrJIXQt9yooVs0eqwD2r0Kr0tVW_sX_1PJX-Z4MMcGBHbhQRfac2pm5mykfon7SDIdPJrVKpcBUTevoA34yxDRYrFkk7RJBSkyQkRUvUC4w-FljFRV_ln7LGayCdmq4dytO1l-YovuqVw4Ui8B00Skp9Co1Bmr6s14O9ULsgDiVroe9U9-4G2VTC3MPHfCl2xoR9HMF8l9o0NjRSdsArlnJqQXwRs4HvD3utSKyqRtbxn4sMJcuJhkto0pGwZEnuStBfJuW2b3JrtyOWMB3g3Ek9sgaEgpbU1UdhEjAEABKCNJtC9I4Vn4c-ZkmE89tbMS3hBytOS8SDB3yp2k7nc8S0Vlx4S_x1Ru68kG0M6vyIQDCrv-Oi9sF-STVF-YuFvO8iLDTryAyGBXR9qA-XtQJ4mV5W6s4EREMrPLen63BeFpbM7cuDgvknw5W6vPDj-Fe_MeAqgUyoa1RxMuFqjmcyWbox3ZstjJsgWQiAAbBvUBBXvjowby8_BKz27KgbC76U_NZsCzZwd-aJ_qPJSI55UkwLQ2rCWrZOOf-KDBfT1UXXBqnCjxmLT4VjxEhaa8uOJSWjOaCHTx9ebmWTuLjiGvIRkHSlL7t8elj4xQLP1S8lFD980V6LAvjbRigXam6u93vHG9LcAcYx4nij5IFggrtM46Loi5b5LsZqDvvsRSDyaH_X8ywxIbRloQuHmk8.jqDng0_-ai0gBtbOL_M2Yg', 
      { secure: true }
    );

    // Verifikasi cookie diset
    cy.getCookie('__Secure-next-auth.callback-url').should('exist');
    cy.getCookie('__Secure-next-auth.session-token').should('exist');

    // Reload halaman agar session diterapkan
    cy.reload();

    // Tunggu tampilan utama muncul
    cy.get('.text-base', { timeout: 5000 });

    // Klik menu Tryout
    cy.get(':nth-child(2) > .flex-none.w-60 > .fixed > .h-full > .max-h-\\[calc\\(100vh-150px\\)\\] > :nth-child(1) > .py-1 > .md\\:basis-full').click({ multiple: true })
    // Verifikasi breadcrumb muncul dengan teks "Simulasi"
    cy.wait(3000) 
    
    cy.get('.py-2 > .relative > .absolute > .w-8').click({ multiple: true });
        //  .should('exist')
        //  .should('be.visible')

     cy.wait(3000) 
     cy.get(':nth-child(1) > .flex-auto > .mb-1').click({ multiple: true });
     cy.wait(3000) 
    cy.get('.overflow-auto > .space-y-4 > :nth-child(1) > .flex-auto > .font-medium').click();
     cy.wait(3000) 
     cy.get('.shadow-\\[rgba\\(0\\,0\\,0\\,0\\.2\\)_0px_-4px_3px_-3px\\] > :nth-child(1) > .focus\\:outline-none > span').click();
     cy.wait(5000)
     //cy.get('.justify-end > .focus\:outline-none').click();
     cy.get('#headlessui-dialog-panel-zSEivjycv8_4 > .justify-end').click();
     cy.wait(3000) 
     cy.get('.justify-end > .focus\\:outline-none', { timeout: 10000 }) // Tunggu hingga 10 detik
     .should('be.visible')
    .click();
    cy.wait(3000)
    cy.get('#btn-000 > .focus\:outline-none').click();
  });
});
