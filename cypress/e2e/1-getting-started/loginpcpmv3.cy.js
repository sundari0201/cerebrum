describe('Cookie Test on Jadiasn', () => {
  it('Should open the browser, navigate, and add cookies', () => {
    // Buka URL yang ditentukan
    cy.visit('https://app-v3-staging.jadipcpm.id')

    // Menambahkan cookie '__Secure-next-auth.callback-url' dengan atribut secure: true
    cy.setCookie('__Secure-next-auth.callback-url', 
      'https%3A%2F%2Fapp-v3-staging.jadipcpm.id%2Flatsol%2Fd95fe93bdf69c96f238dc44cf2851d30b', 
      { secure: true }
    )

    // Menambahkan cookie '__Secure-next-auth.session-token' dengan atribut secure: true
    cy.setCookie('__Secure-next-auth.session-token', 
      'eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..r-InlWVwXiLM9DXQ.-3MTCN5QBgUrKxCGFtkW-T0Uh7qlZ3baoxhy8Uxia7q_3aj7tnKJSmEDZAw7iEIOby8HrGniSxr-ftiJd6jkSkT3Xh8TI5a54fV9yM-MgorbdFNVZYnz4o9yjSVi5J-aDsQtkQA9z0t5Pl72umH-OLrluKtuYADSbhtkURVcANVuGgiQMFJ2V6uY0v6wbo9bbuVoZKD4njlGYd3QtYFsVSo4oq-pazQs_-ZvRfJRFwnv3LUcWVmr5ABCXbRFlfBqwb3Wszc5ycEu-i2MSWNlmanEfdg0V8VtGWakPii6N-SAKCRVDTfd9w8nIJK2nfJaAIU7mx6zQntuVqAuJymMqKPpEo6pl4bb9-JZ8_jqXdC5bVCb-aSxhfFuvdmLbzCTpagvr1F2GkclgtDi0ewTVlAhSVbFNAlHdJz8jWjGR18AqC7d9RjjYP_Xn3ouzk10qnqWhupTUAfnvQV4c6rzoTw9LAJQfQQP55igpKzegEkx6XsDnpDiCPtACyQxeacAnsmjv0GwN43Ap6erLGnACiqHhpDzcuiJOE6TPSz9iZmDlInvvlK6OrMqy3SbFLb-NYq_f0np1dOz6r8U_3JcMnsdvp6humkTYJ2cJ1spkl2kqKuCr7Q6Sj4ft6LHuKJUFAMGoFRXToR3OUtia-4e1JWWVu1IaFsS80hwN7dyMTIOLM-tFLCIMd8xcI7waYODgcT2NIsLZAVZCdtzxqRiu1HlwsmhEQWhOAnEXiH7S7KFLUyt1bAPJSyPzF38SRywWn7hK8aUdDNhh10j3rdCbZghuRm6OdnvZ9siHHZIjuGVlaDM23wb2ZU0SoUFHrNOT7JU1KPzF9k3qTLQDuznLqNropts9o9WqsUcGoicpIv4OUEpQONuagF5MFsTGTLHGg13syyacksPZlGnuq1pSV8El986SE7YCCA6tDbE1RCiUh4mOjDNiTZSQNtWE8ji7W86T6xG-_wtXX3z5HgA4El4oTL4k4gJHYAMawCKliLPhZHuOvUG5eIbiMP7LijAlr6-jIjV-neAb5FlgWhEZB7kH-zWAvr_Rpvnt9aVgilLS_KOxuBX8EnNIn5XwOF-EI-E10XFbVOhVDKkKLdBWEVaEMD2UMNqRuzHIi3H4n6TCnosBJxKdK69M6YafEnbkDgi5OvkVlvo_ddm2aiQsKl7nPLixy1JnqH77QLX1k1b2mgvf2Dy_PMfXq_Bfhc2FFOLpRFyPzcF5HoLSsBDy6F_UagFn5Z4mMHHQtwIm0l2aeSg4Qn367rbq1K5tCocAEKZkEXW4W9SIDwB-QLQYWUsIMdnuyAYPHSot9T9HMRKql8Mu3570fmAS_PH-u0IlwUy96ygzMm7ReuZPcewvIQKxKBZkuTY1iK_v7IM38guZvgcD7nfy-Eov8qRjSRVL_Vc3_RQV2UP7ZTsOgOihTpmQJeaoWVY8Hq_djLjNdamqpSEOdWainTwI7UIEsNqRp1UwbozP_dW0_vR1bzmxRIz-KQlMK68PSDXGIM3tfXlT7oAprgvyJQoMEM4FkjL-0G7hWxwi-ZKsnkSbyoiyQt01XJtmIMFnMAOn9APNONbEvNEf8k9QxJLEl7tnSqEXmC5CnzEdVjzCFpGfPuB8OCuPVcud7CFs93ESQdaNHwVgr9mM4rBCkNzz9x89H-u7Y8uL5rydqxiCu88bBIjeO9ZeZ0ocKziuWyPiU7J_0jwAjHkoXcFua7M0oyEFbes0GNR6mHoL7KYHAiwXyNW9WzULpbAFWnJ7mns7JAD7J18W34f2JjeDE5u7vcjjy4aPqe8mm9k6wK61hKPqw7cv5GobJrPZ6cqTZDLxFCtjnz0Ph5LfD2kO3izWkO3F5cJZPVKNUipWcfoKiGo1YkPlVRR_-Ye1QgrR-jE8-q1bhlxvEyhsTG7dWsSAE2vDTQEPVsQntpvGDL26QEYHDG6qCporkr1DMxACEFV1EWqO3e9-s4IGLCmvuvPr38Weabr6ij34QIf4XF8f4U9H97hzPLXHs6PocQ5NkzaczDZnbExjEKV6zoRJ1cDh_6tXCvuDCm_Kbp8hPXSsD7DZyUt2rP8DI_fFXYFFVT9oxaQcPP-.hEzCXwGgzVjc1k6ltTjryA',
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

    // Handle error yang tidak diharapkan
    Cypress.on('uncaught:exception', () => {
      return false
    })
    
    // cy.get('[href="/tryout"] > .md\:basis-full > .object-cover').click()
    // cy.get('.q-breadcrumbs__el').should('have.text', 'Simulasi')

  })
})

