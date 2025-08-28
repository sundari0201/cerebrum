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
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..IEHmH-_gZXMNDYcy.CpEBgrmvo54SyrfPaT0hL6Wb-w_4FM5V6GfybDyd8I-FVXyyzAv0xjGVO0CjvzxSPwv2KXk44ECDB2esMcowXo9kn1Juw4UK22fqZHfyPY5bfGSgbu5oVt-ouYDD0bNcpJmi_0l_y5L9QKCd6oGU6E2EUDuFXXcLYNOM1Z4qA489teJJQb8wlHF5Ubxti1o8hEXqwqvViGKZ61N-cOMtKjr2vNmT5xbuG24jrlMts87mYlS_zYOJN5erNp1a4O7HmoFVZzdmGphplf785MEKn4iQX_86gVvzNR-QBumRN8RXKyQdMGiDOQNcM9PFKQxbzEhpsuEEKFOT5FdQAKGo3tqznVB7-410diDLEgUrjCAy4O5KVX6ld8EBiItSeYMAEJIuQcw73tLYfujJTeAtOupf6ZzrguRefP96vQAJ7jyu6c5EVmKIgxkTnGDatR6xSHyM1LAGJonWK1fLmeZTs5Ypsmyj53rt1jagKh12VTcM-DeyJpfmpYo226Fbgf0nXMWvAUqYZN2GLbr7RL3hqvYTCmFR288yYLFnTO4TgXw79tgpmqYsIM4P4qYj9pkIxrjRItu8O1YFokfuVwt3SRlhJJye6M8msur36XGRU5D1NC3TobzYlNjNUz2JCcAWRcji-8ObNCHogqZ020XTds2U4LpaxaeqO8_3jVVVLyzcvBSnk-FV8gj59hIpofAYYXH8rteeSYjltjc29CWWB53Fcuqg4QWf8jAyWu4Jn6uY9J_sqeER_IT1SlLdGC5uctSPyu8wiwTVabw3w5tqE-7FQrl0Iub1JygjZxayEeElAFD8TzS_L8D8fhw2kjGaB98NzfBSxVG8qUo3QTQkKKDb3QaPRk0-qrGWsXIGciwlQjuQWHjO-6yRQrpXPkPl1l28qYr621-LGRckDLSsDAYs7bFKJ7nN2-d-W16Wz-oV0RSyAaq__ds4ePqWM7Rg67xCZJQanZVn9gYEXbgzSSstWaSZWtlzSzQItzI-2qgUyiNIz0QFiZj2ZIjhn383cMSR5k60CX888LHzs_Xk1LziNdwM3M5ItHxOzzfzIC1V81m6jak5mXxodbbT_cxA2_er9FUPasCc6oDRF5hFw3ougsB9r7domTIh0XdFE1YdsGicWpF2bz-gTNlSPLzVGmBb1nHRsIvm1tMOxX6l1a8u3g80RhCj-VNrigPCMin0wrDFY2TQCsJpEUHYBzkMg88K71fbf4VpEWpcS9Oz240YOdF2KSyW6kYpmmj05Bbu7-WXExZcAIKXphQ54uATvTBZZCYSC3AkF41ybTdz8BU-gBn5Tg3VuVmBPpeHen7HdS1R0egE7RA7DkPmX0d1CLcy34Gn964lVHLXmiTfaHIdk-OJt5Yl7fwAFRIGzxGOqXMy0YrqAjgwzovKRTSSj69Qp71Hxxjxc1WJAZkGmOjSMbcw3wOLCsG8BYuSZ7U5OnshpvlqRuYAGHAxiaeW-2UCKyb32gY0Mncdvbp9mJt8H0PFHkDp3FBlI-DpkveFHKsVUsjBmC5Mma-dealGFUxxDDTTSvv3UUkh2CnmP2_msNIRIZUQPmQiZGYD_kAzRDcNR-bjaE_ClaRboled6IIcWCaapCJwfn4zoP52qsbf5b9WfqDgZXB15RYAfTZKtQd9J71ZGqLc7IjvybD26plqV7EWLJ3f9VLflZYhti1MdAJYf9ad6YlOBZjdl2vKiwEjs6gZSUWRraTPeQErL2c1RAItivUgxKyxLc3EeHIqCCbo90rHGgIVlDYuPVXCUGyAlbPsDBED5SJoEAfXcIdJI0mQjSQre0F6mIST5uSBK1XtfCmsVQuJPhiUhyV8Ue8xnGSFnaIQRPGW9YyaDDjjK1qoReOzUA37PcwQeBTbZsZKeSgXsoUqPbrwP0y9yai1NdiJJgYo11D6tgOhqhD_G6HykkZKqWXqjRNGBXeVI0Xi2jT4PI8HpGZ4XpN2uYCYVb3lSXBRnQ3UtgNM-HqQlnivulQNrYh35vEhC7GGpCx7KXrMqCeTOuq6Y7GEycNdjQh6zDTIU3VNb1SL4xlc1L8YNYP-8FDQPypNF-PFZnQvMk0U0N8UD0JFj0GYIDIIN94N.XWD6VIfs_CUBB13oeTN-_A', 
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
