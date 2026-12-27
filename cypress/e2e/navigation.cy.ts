describe('Навігація', () => {
  it('переходить зі входу на реєстрацію', () => {
    cy.visit('/');
    cy.contains('h1', 'Вхід');
    cy.contains('a', 'Зареєструватися').click();
    cy.location('pathname').should('eq', '/register');
    cy.contains('h1', 'Реєстрація');
  });
});
