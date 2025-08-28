describe('Cookie Test on Jadiasn', () => {
    it('Login', () => {
      // Buka URL yang ditentukan
      cy.visit('https://app-dev.jadinakes.id')
  
      // Menambahkan cookie '__Secure-next-auth.callback-url' dengan atribut secure: true
      cy.setCookie('__Secure-next-auth.callback-url', 
        'https%3A%2F%2Fapp-dev.jadinakes.id%2Fregistration', 
        { secure: true }
      )
  
      // Menambahkan cookie '__Secure-next-auth.session-token' dengan atribut secure: true
      cy.setCookie('__Secure-next-auth.session-token', 
        'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..kDnkYYHjSu7dTdjN.m3pYPVdwZx3FqqhPfkWVaK2ZFn0yN5rxSA-uaF3VDbqIzqiRuqBkq1Z0v7F83mghZeKgKOJXL-PHUK_4lz4JwN8T1HwRr1aY2ce0Czp8Vg2tOoJQST5ni8lRPEKlFnctuW57sc2eWVGiBSgbCB8geLqCQWriYtS7LcCS0xzinvErOLn_WRMdKt1XF8Bt7xvGvgBE0K7kmsOVCN5sQVxI92OdCn_yxDXgW6OqF1vrOQiCxyXZh0zhfYsr2Mw4tofHwLlQupRAT3GgwBlsWCk0iXp7-LrbAWGwvIBhpdgw3ZiNrnvWlQT30FO5Llfu_CFhmawiXF_Y4KT8YjZ3y1-ZDcktco1xuiTmqHeGqtLZXct9sY_a2gPdXyCNk45JUhHP6j4ZRTkUGZ-pHMj8lZm8W670aA3Bj6fUQfw-gK21nOIv8vXX_w0mjQhY7bQp87ckEq4-aiHMiyIMLQl2sID6y-1BnNs08y_VmttnhDHTutzOMYJ2zWPSqBTRQgZoIfEhK4lJfeJ5WX3vg2Sz24kHAZpNl1AZ982w9U_oArLSvEKeruLymKboEsKRlZ_HmQ8lyTTAxopmoWVUp0_Ox7V4mM6NcN0Hhy24cnXzEj8BO3Gnl_U9h-jNLQvoj3ZEjfNA5uyMhQCZOnWXOBPkxh784YtaS-bdzC2Opj6GPgipAMiFZf20DcnTvRh-7KJBxj0zOid6KbCQi6UuODRWlssgyHggEFOtjhyBp4LO5hhd_mWOrSrrANeM9dTJUVHTOelrNGid-Tp7uHG8NgEFQp1k64dAl3xG61gvToeHDOqli844-a2PtuIUdsnDzK0PqEedBTAbY1SK4fbYKoetsQ9Y95iGEGpEZ27vRRQfjVvV0D3HBAuX_V6MnY6fi1qPOhUu8qI4R16gwxrIIaQQRJ3o8dr4ZeL_nOMGyNSK_f7QKrz9TU9ZJIgKPfsYHSsCwcI9s-nRWBPOMSXGWUbMG9EypQ58pdouFrNt_SaZ6cxIkU3FRD6yKnRBa078m5piHLozjLVfFvUdeUMkhIXTpXmyYP7Mot3VsOuZab0LtJfcIPGcyWs112LJ2OcRyf8DKI7v1fid-YaFGjrfbzMaViXXxxAcw3R7eMnHHS97aPpvddz0qb9EUe5V4LpAAZnVDqGhNtUY7M-eFPxR_S_-exGr6eFd2E0WWPNWj-ZDFB7PRqVx_kYZFL8hGMdWwTvm5y3qPQMtwZt5s1-lD5pWPOQ1SspH2wNxPaqfj2qlYatTssOFwFSgTZLJvtaGVWfVgoGz2m4lW3LvPPi5n-J0bCSCQ67jnCPnZsnMvXxf8-5BHCQONPB5OVB8akWgmvbo88EeUzNeaUn3-xxH78IbB60S3caVnBRU8Rg0c85kQG0auq4RpNodYIkEMcFANXCGpcwAMIg1nWp-ByOFgoJ1CebVeCxbEV-hzy_1Hk135qYzKMeEcR1b4ZRkj9pEN40LFbRjuUCwSh27jfAfOVQ3pblMjhmqRP8YnLB9BPZp6guEjE-4cVhqd7z1AKkhj_Jlk5bNmW6wNJZcO2ySWqUWzTQqOy0AnbROKTvetBgy1cntJJ-vZ6SlQW8K1-Y6aa-vmLVd0IgiiwwzSMHLGzkGWy8Qt5fxJnBE6Bm14CpersO0BCODIFS_HKMvBYQiZ3aG1v1lrKzt_WK6-U64831bzRz-mcxTPwUDbc89u34BCpxQpowExxH2SROi3ysufJUy3AlylSGcZ8PTwc7RAuUrKQ9F2HNfSImaK8XozFDvFn-rcYdM9r09JhMH_JrdMNpjXLUsab6CvfX427E056azv0tngMJEjFrGKGwlT_LBKPMn0GkB_DVcAiYoUWaVIPJZ11j_y3CZQllvZZQ34kewCTCCYZE9xUuA9VOn8IO0IPmVp5tTtRD2aPmM8g4ME3a_rT7tsuwilsYQs4DjN2zwS5AmRQ60QcMoDoXNkfJY1ZYtv5taq11DVMhTSLAS4AzOJnEd-daTnEcLgCR_OJVK305VzCp25saB-Q6C2w.Pc4eI-DmSKjZl8conUCiaw',
        { secure: true }
      )
  
      // Verifikasi bahwa cookie telah ditambahkan
      cy.getCookie('__Secure-next-auth.callback-url').should('exist')
      cy.getCookie('__Secure-next-auth.session-token').should('exist')
  
      // Reload page untuk memastikan cookie diterapkan
      cy.reload()
  
      // Verifikasi ulang setelah reload
      cy.getCookie('__Secure-next-auth.callback-url').should('exist')
      cy.getCookie('__Secure-next-auth.session-token').should('exist')
  
      cy.reload()
      cy.get('.text-base', { timeout: 3000 })

      
    .invoke('text')
    cy.get('input[name="phone"]').click
    cy.get('input[name="phone"]').type('081221114129');

    cy.get('input[name="birthday"]')
    .click().invoke('val', '25 Mar 2001').trigger('change')
    .should('have.value', '25 Mar 2001')  // Pastikan nilai benar-benar berubah
    .blur();



    cy.get('.text-base', { timeout: 3000 })
    cy.get('.pt-2 > .focus\\:outline-none').click({ force: true });



  
    });
      // Handle error yang tidak diharapkan
      Cypress.on('uncaught:exception', () => {
        return false
      })

   
      
      // cy.get('[href="/tryout"] > .md\:basis-full > .object-cover').click()
      // cy.get('.q-breadcrumbs__el').should('have.text', 'Simulasi')
  
    })
  
  
  