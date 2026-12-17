# Cypress Treino 🧪

Repositório de treino de **QA Automation com Cypress**, usando o e-commerce de testes
[Sauce Demo](https://www.saucedemo.com) e a API [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Como rodar

```bash
npm install          # instala o Cypress (demora um pouco na 1ª vez)
npm run cy:open      # abre a interface → E2E Testing → escolha um navegador
npm run cy:run       # roda tudo no terminal, sem abrir janela (é assim que roda no CI)
```

Requisito: Node 20 ou mais novo.

## Estrutura

```
cypress/
├── e2e/
│   ├── 00-exemplos/        ✅ testes resolvidos — leia primeiro
│   └── 01-exercicios/      ✏️ testes com TODO — você escreve
├── fixtures/               dados de teste em JSON (usuários, cliente, mocks)
├── pages/                  Page Objects (LoginPage pronto, InventoryPage pra completar)
└── support/
    ├── commands.js         comandos customizados (cy.getByTest pronto, cy.login pra fazer)
    └── e2e.js              carrega os comandos antes dos testes
cypress.config.js           baseUrl, timeouts, retries, variáveis
.github/workflows/          roda os testes no GitHub Actions a cada push
```

## Plano de 5 dias

| Dia | Arquivo | O que você aprende |
|-----|---------|--------------------|
| 1 | `dia1-login.cy.js` | `cy.visit`, `cy.get`, `.type`, `.click`, `.should`, seletores `data-test` |
| 2 | `dia2-carrinho.cy.js` | listas, `.first`, `.eq`, `.select`, fixtures, validar ordenação |
| 3 | `dia3-checkout.cy.js` + `commands.js` | fluxo ponta a ponta, comando `cy.login`, `cy.session` |
| 4 | `dia4-page-objects.cy.js` + `pages/` | Page Object Model, organizar a suíte |
| 5 | `dia5-api-intercept.cy.js` | `cy.request` (API), `cy.intercept` (espiar e mockar) |
| Extra | — | subir no GitHub e ver o CI verde na aba Actions |

Quando terminar um dia, rode `npm run cy:exercicios` pra conferir tudo.

## Usuários do Sauce Demo

Todos com senha `secret_sauce` (também estão em `cypress/fixtures/usuarios.json`):

- `standard_user` — funciona normal
- `locked_out_user` — bloqueado (testa mensagem de erro)
- `problem_user` — tela com bugs de propósito
- `performance_glitch_user` — lento (bom pra entender os timeouts)

## Cola rápida

```js
cy.visit('/')                                  // abre a página (usa o baseUrl)
cy.get('[data-test="username"]')               // pega elemento
  .type('texto')                               // digita
cy.get('button').click()                       // clica
cy.contains('Products')                        // pega elemento pelo texto
cy.get('select').select('za')                  // escolhe opção
cy.url().should('include', '/inventory')       // valida URL

.should('be.visible')                          // visível
.should('have.text', 'Products')               // texto exato
.should('contain', 'parte do texto')           // contém
.should('have.length', 6)                      // quantidade
.should('not.exist')                           // não está na tela

cy.fixture('usuarios').then((u) => { ... })    // lê JSON de fixtures/
cy.request('GET', url).its('status').should('eq', 200)   // chama API
cy.intercept('GET', '**/posts', { fixture: 'x.json' }).as('posts')  // mocka
cy.wait('@posts')                              // espera a requisição com alias
```

## Boas práticas (o que entrevistador gosta de ouvir)

- **Nada de `cy.wait(3000)`.** O Cypress já espera sozinho; use `cy.wait('@alias')` só pra requisições.
- **Seletores estáveis**: `data-test`, `data-cy`, `data-testid`. Evite classe CSS e XPath.
- **Testes independentes**: cada `it` funciona sozinho, em qualquer ordem.
- **Não use variável comum pra guardar retorno de comando** (`const x = cy.get(...)` não funciona como você espera). Use `.then()` ou alias (`.as()`).
- **Login pela API ou com `cy.session`** em vez de pela tela em todo teste: a suíte fica muito mais rápida.
- **Cypress não é Promise**: os comandos entram numa fila e rodam depois. Por isso não se usa `async/await`.

## Links

- Documentação: https://docs.cypress.io
- Boas práticas oficiais: https://docs.cypress.io/app/core-concepts/best-practices
- Real World App (projeto de referência da Cypress): https://github.com/cypress-io/cypress-realworld-app
