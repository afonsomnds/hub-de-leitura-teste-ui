/// <reference types="cypress" />
import book from '../fixtures/livros.json'

describe('Funcionalidade: Busca no Catálogo', () => {

    beforeEach(() => {
        cy.visit('catalog.html');
    });

    it('Deve buscar pelo livro 1984', () => {
        cy.get('#search-input').type('1984');
        cy.get('.card-title').should('contain', '1984');
    });

    it('Deve buscar por um livro do arquivo de massa de dados ', () => {
        cy.get('#search-input').type(book[1].titulo);
        cy.get('.card-title').should('contain', book[1].titulo);
    });

});