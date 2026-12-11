
describe('Portfolio Website - E2E Testing', () => {
  it('navigates through the main portfolio pages', () => {
    cy.visit('http://localhost:5173/');

    // Verify homepage
    cy.contains('Martina Carballo Diaz').should('be.visible');

    // Navigate to Projects
    cy.contains('a', 'Projects').click();
    cy.url().should('include', '/projects');
    cy.contains('h1', 'Projects').should('be.visible');

    // Navigate to Education
    cy.contains('a', 'Education').click();
    cy.url().should('include', '/education');
    cy.contains('h1', 'Education').should('be.visible');

    // Navigate to Contact
    cy.contains('a', 'Contact Me').click();
    cy.url().should('include', '/contact');

    // Navigate back home
    cy.contains('a', 'Home').click();
    cy.url().should('eq', 'http://localhost:5173/');
  });
});
