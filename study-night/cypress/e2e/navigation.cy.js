/**
 * cypress/e2e/navigation.cy.js
 * End-to-end tests for sidebar navigation in Study Night.
 */

describe("Navigation", () => {
  // Visit the app before each test
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  it("should display the Home page by default on load", () => {
    cy.get("[data-cy=page-home]").should("be.visible");
    cy.get("[data-cy=nav-home]").should("have.class", "active");
    cy.get("[data-cy=home-page-image]")
      .should("be.visible")
      .and(($img) => {
        expect($img[0].naturalWidth).to.be.greaterThan(0);
      });
  });

  it("should navigate to the Card Sets page when clicking 'Card Set' in the side menu", () => {
    cy.get("[data-cy=nav-sets]").click();
    cy.get("[data-cy=page-sets]").should("be.visible");
    cy.get("[data-cy=nav-sets]").should("have.class", "active");
  });

  it("should navigate to the About page when clicking 'About' in the side menu", () => {
    cy.get("[data-cy=nav-about]").click();
    cy.get("[data-cy=page-about]").should("be.visible");
    cy.get("[data-cy=nav-about]").should("have.class", "active");
  });

  it("should navigate back to Home when clicking 'Home' in the side menu", () => {
    // First go to About, then navigate back to Home
    cy.get("[data-cy=nav-about]").click();
    cy.get("[data-cy=page-about]").should("be.visible");

    cy.get("[data-cy=nav-home]").click();
    cy.get("[data-cy=page-home]").should("be.visible");
    cy.get("[data-cy=nav-home]").should("have.class", "active");
  });

  it("should only show one page at a time", () => {
    cy.get("[data-cy=nav-sets]").click();
    // Home and About should be hidden
    cy.get("[data-cy=page-home]").should("not.be.visible");
    cy.get("[data-cy=page-about]").should("not.be.visible");
    cy.get("[data-cy=page-sets]").should("be.visible");
  });
});
