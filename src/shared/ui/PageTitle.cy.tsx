import { PageTitle } from './PageTitle';

describe('PageTitle', () => {
  it('показує переданий заголовок', () => {
    cy.mount(<PageTitle title="Гаманці" />);
    cy.contains('h1', 'Гаманці').should('be.visible');
  });
});
