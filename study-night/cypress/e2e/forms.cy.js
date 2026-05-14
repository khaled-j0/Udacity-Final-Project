/**
 * cypress/e2e/form.cy.js
 * End-to-end tests for the Create Set Form and Add Card Form.
 * Covers both happy paths (valid input) and unhappy paths (empty input → error).
 */

describe("Create Set Form", () => {
  beforeEach(() => {
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });

  // --- Happy Path ---
  it("should successfully create a new card set with valid input", () => {
    cy.get("[data-cy=input-set-title]").type("My Test Set");
    cy.get("[data-cy=input-set-description]").type("A description for my test set");
    cy.get("[data-cy=btn-create-set]").click();

    // After submission, the app navigates to the Sets page and shows the new set
    cy.get("[data-cy=page-sets]").should("be.visible");
    cy.get("[data-cy=sets-container]").should("contain.text", "My Test Set");
  });

  // --- Unhappy Path: empty title ---
  it("should show an error when the title is empty", () => {
    cy.get("[data-cy=input-set-title]").clear();
    cy.get("[data-cy=input-set-description]").type("Some description");
    cy.get("[data-cy=btn-create-set]").click();

    cy.get(".error-message").should("be.visible");
    cy.get(".error-message").should("contain.text", "empty");
  });

  // --- Unhappy Path: empty description ---
  it("should show an error when the description is empty", () => {
    cy.get("[data-cy=input-set-title]").type("Valid Title");
    cy.get("[data-cy=input-set-description]").clear();
    cy.get("[data-cy=btn-create-set]").click();

    cy.get(".error-message").should("be.visible");
    cy.get(".error-message").should("contain.text", "empty");
  });

  // --- Unhappy Path: empty strings ---
  it("should show errors when the Create Set form is submitted with empty strings", () => {
    cy.get("[data-cy=input-set-title]").type("   ");
    cy.get("[data-cy=input-set-description]").type("   ");
    cy.get("[data-cy=btn-create-set]").click();

    cy.get(".error-message").should("have.length.at.least", 2);
    cy.get("[data-cy=page-home]").should("be.visible");
  });
});

describe("Add Card Form", () => {
  beforeEach(() => {
    // Visit and create a set first so the dropdown has an option
    cy.visit("/", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
    cy.get("[data-cy=input-set-title]").type("Card Test Set");
    cy.get("[data-cy=input-set-description]").type("Set for card tests");
    cy.get("[data-cy=btn-create-set]").click();

    // Navigate back to Home to use the Add Card form
    cy.get("[data-cy=nav-home]").click();
  });

  // --- Happy Path ---
  it("should successfully add a card to a set with valid input", () => {
    cy.get("[data-cy=select-card-set]").select("Card Test Set");
    cy.get("[data-cy=input-card-front]").type("What is 2 + 2?");
    cy.get("[data-cy=input-card-back]").type("4");
    cy.get("[data-cy=btn-add-card]").click();

    // After adding, app navigates to Sets page
    cy.get("[data-cy=page-sets]").should("be.visible");
    cy.get("[data-cy=set-item]").contains("Card Test Set").click();
    cy.get("[data-cy=set-detail]").should("be.visible");
    cy.get("[data-cy=flashcard]").should("contain.text", "What is 2 + 2?");
    cy.get("[data-cy=flashcard]").click();
    cy.get("[data-cy=flashcard]").should("have.class", "flipped");
    cy.get("[data-cy=card-back]").should("contain.text", "4");
  });

  // --- Unhappy Path: empty card front ---
  it("should show an error when card front is empty", () => {
    cy.get("[data-cy=select-card-set]").select("Card Test Set");
    cy.get("[data-cy=input-card-front]").clear();
    cy.get("[data-cy=input-card-back]").type("Some answer");
    cy.get("[data-cy=btn-add-card]").click();

    cy.get(".error-message").should("be.visible");
    cy.get(".error-message").should("contain.text", "empty");
  });

  // --- Unhappy Path: empty card back ---
  it("should show an error when card back is empty", () => {
    cy.get("[data-cy=select-card-set]").select("Card Test Set");
    cy.get("[data-cy=input-card-front]").type("Some question");
    cy.get("[data-cy=input-card-back]").clear();
    cy.get("[data-cy=btn-add-card]").click();

    cy.get(".error-message").should("be.visible");
    cy.get(".error-message").should("contain.text", "empty");
  });

  // --- Unhappy Path: no set selected ---
  it("should show an error when no card set is selected", () => {
    cy.get("[data-cy=select-card-set]").select("");
    cy.get("[data-cy=input-card-front]").type("Question");
    cy.get("[data-cy=input-card-back]").type("Answer");
    cy.get("[data-cy=btn-add-card]").click();

    cy.get(".error-message").should("be.visible");
    cy.get(".error-message").should("contain.text", "select");
  });
});
