describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit('index.html');
  });


  it('Deve preencher formulário de contato com sucesso', () => {
    cy.get('[name="name"]').type('Afonso Mendes');
    cy.get('[name="email"]').type('afonsomnds@teste.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir a inclusão de mais livros de ficção científica na biblioteca.');
    cy.get('#btn-submit').click();
    //Resultado esperado
    cy.contains('Contato enviado com sucesso!').should('exist');
  });

  it('Deve validar mensagem de erro ao enviar formulário sem preencher campo nome', () => {
    cy.get('[name="email"]').type('afonsomnds@teste.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir a inclusão de mais livros de ficção científica na biblioteca.');
    cy.get('#btn-submit').click();
    //Resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome.');
  });

  it('Deve validar mensagem de erro ao enviar formulário sem preencher campo email', () => {
    cy.get('[name="name"]').type('Afonso Mendes');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir a inclusão de mais livros de ficção científica na biblioteca.');
    cy.get('#btn-submit').click();
    //Resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.');
  });

  it('Deve validar mensagem de erro ao enviar formulário sem selecionar assunto', () => {
    cy.get('[name="name"]').type('Afonso Mendes');
    cy.get('[name="email"]').type('afonsomnds@teste.com');
    cy.get('[name="message"]').type('Gostaria de sugerir a inclusão de mais livros de ficção científica na biblioteca.');
    cy.get('#btn-submit').click();
    //Resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto.');
  });
  it('Deve validar mensagem de erro ao enviar formulário sem preencher campo mensagem', () => {
    cy.get('[name="name"]').type('Afonso Mendes');
    cy.get('[name="email"]').type('afonsomnds@teste.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('#btn-submit').click();
    //Resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.');
  });

});