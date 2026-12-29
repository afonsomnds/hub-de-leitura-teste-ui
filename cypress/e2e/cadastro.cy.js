/// <reference types="cypress" />

import { faker } from '@faker-js/faker';
import cadastroPage from '../support/pages/cadastro-page';

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

  beforeEach(() => {
    cadastroPage.VisitarPaginaCadastro();
  });

  it('Deve preencher formulário de cadastro com sucesso, usando função JS', () => {
    let email = `afonsomendes${Date.now()}@teste.com`
    cy.get('#name').type('Afonso Mendes');
    cy.get('#email').type(email);
    cy.get('#phone').type('1234567890');
    cy.get('#password').type('123456');
    cy.get('#confirm-password').type('123456');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();
    //Resultado esperado
    cy.url().should('include', 'dashboard');
  });

  it('Deve preencher formulário de cadastro com sucesso, usando Faker', () => {
    let nome = faker.person.fullName();
    let email = faker.internet.email();

    cy.get('#name').type(nome);
    cy.get('#email').type(email);
    cy.get('#phone').type('1234567890');
    cy.get('#password').type('123456');
    cy.get('#confirm-password').type('123456');
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();
    //Resultado esperado
    cy.url().should('include', 'dashboard');
    cy.get('#user-name').should('contain', nome);
  });

  it('Deve preencher formulário de cadastro com sucesso - Usando comando customizado', () => {
    let email = `afonsomendes${Date.now()}@teste.com`
    cy.preencherCadastro(
      'Afonso Mendes', 
      email, 
      '1234567890', 
      '123456',
      '123456'
    )
    cy.url().should('include', 'dashboard');
  });

  it('Deve fazer cadastro com sucesso - Usando Page Objects', () => {
      cadastroPage.PreencherCadastro(
        'Afonso Mendes', 
        `afonsomendes${Date.now()}@teste.com`,
        '1234567890', 
        '123456',
        '123456'
      )
      cy.url().should('include', 'dashboard');
  });

  it('Deve validar mensagem ao tentar cadastrar sem preencher nome', () => {
      cadastroPage.PreencherCadastro(
        '', 
        `afonsomendes${Date.now()}@teste.com`,
        '1234567890', 
        '123456',
        '123456'
      )
      cy.get(':nth-child(1) > .invalid-feedback').should('contain', 'Nome deve ter pelo menos 2 caracteres');
  });

});