describe('Home', () => {
  it('loads and shows heading', () => {
    cy.visit('/');
    cy.contains('Kitchen Sink').should('be.visible');
  });
  it('stubs API response', () => {
    cy.intercept('GET', '**/comments/*', { statusCode: 200, body: { id: 1, body: 'stubbed' } }).as('getComment');
    cy.visit('/commands/network-requests');
    cy.get('.network-btn').click();
    cy.wait('@getComment').its('response.statusCode').should('eq', 200);
  });
});
