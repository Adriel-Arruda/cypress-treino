// =====================================================================
// PAGE OBJECT — exemplo pronto
// A ideia: os seletores e ações de uma tela ficam num lugar só.
// Se o front mudar um seletor, você corrige AQUI, e não em 30 testes.
// =====================================================================

class LoginPage {
  // Seletores
  elementos = {
    usuario: () => cy.get('[data-test="username"]'),
    senha: () => cy.get('[data-test="password"]'),
    botaoEntrar: () => cy.get('[data-test="login-button"]'),
    mensagemErro: () => cy.get('[data-test="error"]'),
  }

  // Ações
  visitar() {
    cy.visit('/')
  }

  preencherUsuario(usuario) {
    this.elementos.usuario().type(usuario)
  }

  preencherSenha(senha) {
    // { log: false } esconde a senha no log do Cypress
    this.elementos.senha().type(senha, { log: false })
  }

  entrar() {
    this.elementos.botaoEntrar().click()
  }

  login(usuario, senha) {
    this.visitar()
    this.preencherUsuario(usuario)
    this.preencherSenha(senha)
    this.entrar()
  }
}

export default new LoginPage()
