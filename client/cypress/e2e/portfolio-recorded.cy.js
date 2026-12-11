
describe('Portfolio - Chrome Recorder E2E Test', () => {
  it('navigates through the portfolio pages', () => {
    cy.viewport(1050, 947);
    cy.visit('http://localhost:5173/');

    // Navigate through the portfolio
    cy.contains('a', 'About Me').click();
    cy.url().should('include', '/about');

    cy.contains('a', 'Projects').click();
    cy.url().should('include', '/projects');

    cy.contains('a', 'Education').click();
    cy.url().should('include', '/education');

    cy.contains('a', 'Services').click();
    cy.url().should('include', '/services');

    cy.contains('a', 'Contact Me').click();
    cy.url().should('include', '/contact');

    // Check authentication page navigation
    cy.contains('a', 'Sign In').click();
    cy.url().should('include', '/signin');

    cy.contains('a', 'Sign Up').click();
    cy.url().should('include', '/signup');

    // Return to homepage
    cy.contains('a', 'Home').click();
    cy.url().should('eq', 'http://localhost:5173/');
  });
});

//# recorderSourceMap=BCBDBEBFBGBHBIBJBKBLBMBNBOBPBQBRBSBTBUBVBWBXBYB
