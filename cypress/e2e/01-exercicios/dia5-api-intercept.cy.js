// =====================================================================
// ✏️ DIA 5 — API (cy.request) e MOCK (cy.intercept)
// API de treino: https://jsonplaceholder.typicode.com (veja os endpoints lá)
// Modelo: cypress/e2e/00-exemplos/api-exemplo.cy.js
// =====================================================================

const apiUrl = Cypress.env('apiUrl')

describe('Dia 5 — API', () => {
  it('GET /users retorna 10 usuários', () => {
    // TODO
  })

  it('todo usuário tem id, name e email', () => {
    // TODO: percorrer a lista e validar as propriedades
  })

  it('PUT /posts/1 atualiza o título', () => {
    // TODO
  })

  it('DELETE /posts/1 retorna 200', () => {
    // TODO
  })

  it('GET /posts?userId=1 só traz posts do usuário 1', () => {
    // TODO: dica — cy.request({ url, qs: { userId: 1 } })
  })
})

describe('Dia 5 — cy.intercept (mock)', () => {
  // Aqui a gente usa uma página "de mentira" que faz um fetch,
  // só pra treinar intercept sem depender de um front real.
  const paginaQueBuscaPosts = `
    <html><body>
      <ul id="lista"></ul>
      <script>
        fetch('https://jsonplaceholder.typicode.com/posts')
          .then(r => r.json())
          .then(posts => {
            document.getElementById('lista').innerHTML =
              posts.slice(0, 5).map(p => '<li class="post">' + p.title + '</li>').join('')
          })
          .catch(() => {
            document.getElementById('lista').innerHTML = '<li id="erro">Erro ao carregar</li>'
          })
      </script>
    </body></html>`

  beforeEach(() => {
    // Serve a página falsa no endereço /treino-intercept
    cy.intercept('GET', '/treino-intercept', { body: paginaQueBuscaPosts, headers: { 'content-type': 'text/html' } })
  })

  it('✅ exemplo: página mostra os posts reais', () => {
    cy.intercept('GET', '**/posts').as('getPosts')
    cy.visit('/treino-intercept')
    cy.wait('@getPosts')
    cy.get('.post').should('have.length', 5)
  })

  it('mostra os posts da fixture (mock)', () => {
    // TODO: cy.intercept('GET', '**/posts', { fixture: 'posts-mock.json' }).as('getPosts')
    // TODO: visitar e validar que aparecem 2 posts com o título da fixture
  })

  it('mostra mensagem de erro quando a API cai', () => {
    // TODO: cy.intercept('GET', '**/posts', { forceNetworkError: true })
    // TODO: validar que #erro aparece
  })

  it('mostra a lista vazia quando a API retorna []', () => {
    // TODO
  })
})
