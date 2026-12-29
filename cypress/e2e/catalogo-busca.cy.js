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

    it('Deve buscar por um livro do arquivo de massa de dados', () => {
        cy.get('#search-input').type(book[1].titulo);
        cy.get('.card-title').should('contain', book[1].titulo);
    });

    it('Deve buscar por um livro usando Fixture', () => {
        cy.fixture('livros').then((book) => {
            cy.get('#search-input').type(book[0].titulo);
            cy.get('.card-title').should('contain', book[0].titulo);
        });
    });

    it('Deve validar todos os livros da lista', () => {
        cy.fixture('livros').then((book) => {
            book.forEach((item) => {
                cy.get('#search-input').clear().type(item.titulo);
                cy.get('.card-title').should('contain', item.titulo);
            });
        });
    });


});