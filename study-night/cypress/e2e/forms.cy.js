/**
 * cypress/e2e/forms.cy.js
 * End-to-end tests for Study Night forms.
 */

describe("Forms", () => {
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  it("creates a new card set with valid input", () => {
    cy.get("[data-cy=input-set-title]").type("My Test Set");
    cy.get("[data-cy=input-set-description]").type("A description for my test set");
    cy.get("[data-cy=btn-create-set]").click();

    cy.get("[data-cy=page-sets]").should("be.visible");
    cy.get("[data-cy=sets-container]").should("contain.text", "My Test Set");
  });

  it("shows an error when the Create Set form is submitted with empty strings", () => {
    cy.get("[data-cy=input-set-title]").type("   ");
    cy.get("[data-cy=input-set-description]").type("   ");
    cy.get("[data-cy=btn-create-set]").click();

    cy.get("[data-cy=error-message]").should("have.length.at.least", 2);
    cy.get("[data-cy=error-message]").first().should("contain.text", "empty");
    cy.get("[data-cy=page-home]").should("be.visible");
  });

  it("shows an error when only the Create Set title is empty", () => {
    cy.get("[data-cy=input-set-description]").type("Some description");
    cy.get("[data-cy=btn-create-set]").click();

    cy.get("[data-cy=error-message]").should("be.visible");
    cy.get("[data-cy=error-message]").should("contain.text", "empty");
  });

  it("adds a card to a set and lets the user view and flip it", () => {
    cy.get("[data-cy=input-set-title]").type("Card Test Set");
    cy.get("[data-cy=input-set-description]").type("Set for card tests");
    cy.get("[data-cy=btn-create-set]").click();
    cy.get("[data-cy=nav-home]").click();

    cy.get("[data-cy=select-card-set]").select("Card Test Set");
    cy.get("[data-cy=input-card-front]").type("What is 2 + 2?");
    cy.get("[data-cy=input-card-back]").type("4");
    cy.get("[data-cy=btn-add-card]").click();

    cy.get("[data-cy=page-sets]").should("be.visible");
    cy.get("[data-cy=set-item]").contains("Card Test Set").click();
    cy.get("[data-cy=set-detail]").should("be.visible");
    cy.get("[data-cy=flashcard]").should("contain.text", "What is 2 + 2?");
    cy.get("[data-cy=flashcard]").click();
    cy.get("[data-cy=flashcard]").should("have.class", "flipped");
    cy.get("[data-cy=card-back]").should("contain.text", "4");
  });

  it("shows an error when the Add Card form is missing required input", () => {
    cy.get("[data-cy=input-set-title]").type("Card Test Set");
    cy.get("[data-cy=input-set-description]").type("Set for card tests");
    cy.get("[data-cy=btn-create-set]").click();
    cy.get("[data-cy=nav-home]").click();

    cy.get("[data-cy=select-card-set]").select("Card Test Set");
    cy.get("[data-cy=input-card-back]").type("Some answer");
    cy.get("[data-cy=btn-add-card]").click();

    cy.get("[data-cy=error-message]").should("be.visible");
    cy.get("[data-cy=error-message]").should("contain.text", "empty");
  });
});
