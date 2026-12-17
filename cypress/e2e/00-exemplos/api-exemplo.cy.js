// =====================================================================
// ✅ EXEMPLO RESOLVIDO — TESTE DE API E cy.intercept
// =====================================================================

const apiUrl = Cypress.env('apiUrl') // vem do cypress.config.js

describe('API — exemplo resolvido (cy.request)', () => {
  it('GET /posts/1 retorna 200 e o post certo', () => {
    cy.request('GET', `${apiUrl}/posts/1`).then((resposta) => {
      expect(resposta.status).to.eq(200)
      expect(resposta.body).to.have.property('id', 1)
      expect(resposta.body.title).to.be.a('string').and.not.be.empty
    })
  })

  it('POST /posts cria um post', () => {
    const novoPost = { title: 'Meu post', body: 'Conteúdo', userId: 1 }

    cy.request('POST', `${apiUrl}/posts`, novoPost).then((resposta) => {
      expect(resposta.status).to.eq(201)
      expect(resposta.body).to.include(novoPost)
      expect(resposta.body).to.have.property('id')
    })
  })

  it('GET em recurso que não existe retorna 404', () => {
    // Por padrão o cy.request FALHA o teste se o status for 4xx/5xx.
    // failOnStatusCode: false deixa você testar o erro.
    cy.request({
      method: 'GET',
      url: `${apiUrl}/posts/999999`,
      failOnStatusCode: false,
    })
      .its('status')
      .should('eq', 404)
  })
})

// ---------------------------------------------------------------------
// cy.intercept = "espionar" ou "fingir" requisições que a PÁGINA faz.
// Diferente do cy.request (que é VOCÊ chamando a API direto).
// ---------------------------------------------------------------------
describe('cy.intercept — exemplo resolvido', () => {
  it('espiona as requisições que o site faz ao carregar', () => {
    // 1) Registra o intercept ANTES da ação que dispara a requisição
    cy.intercept('GET', '**/*.js').as('scripts')

    // 2) Faz a ação
    cy.visit('/')

    // 3) Espera a requisição com o alias (isso sim é um cy.wait do bem)
    cy.wait('@scripts').its('response.statusCode').should('be.oneOf', [200, 304])
  })
})
