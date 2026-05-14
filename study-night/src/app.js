/**
 * app.js
 * Main application logic for Study Night.
 * Manages state, routing, and event handling.
 */

import initialData from "./data/initialData.js";
import shuffle from "./Shuffle.js";
import { renderError, clearErrors, createCardElement, renderCardSets } from "./utilityRenderFunctions.js";

// --- Application State ---
// cardSets array is mutated (push) but the binding itself is never reassigned
const cardSets = JSON.parse(localStorage.getItem("studyNightSets")) || initialData;
let currentSet = null;

// Persist state to localStorage
const saveState = () => {
  localStorage.setItem("studyNightSets", JSON.stringify(cardSets));
};

// --- Page Navigation ---
const pages = {
  home: document.getElementById("page-home"),
  sets: document.getElementById("page-sets"),
  about: document.getElementById("page-about"),
};

const navLinks = {
  home: document.getElementById("nav-home"),
  sets: document.getElementById("nav-sets"),
  about: document.getElementById("nav-about"),
};

const addCardForm = document.getElementById("add-card-form");
const inputCardFront = document.getElementById("input-card-front");
const inputCardBack = document.getElementById("input-card-back");
const selectCardSet = document.getElementById("select-card-set");

/**
 * Populates the set selector dropdown with current card sets.
 */
const populateSetSelector = () => {
  selectCardSet.innerHTML = '<option value="">-- Select a Set --</option>';
  cardSets.forEach((set) => {
    const option = document.createElement("option");
    option.value = set.id;
    option.textContent = set.title;
    selectCardSet.appendChild(option);
  });
};

/**
 * Shows the specified page and highlights the matching nav link.
 * @param {string} pageName - Key of the page to show.
 */
const showPage = (pageName) => {
  Object.values(pages).forEach((p) => p.classList.remove("active"));
  Object.values(navLinks).forEach((l) => l.classList.remove("active"));

  if (pages[pageName]) pages[pageName].classList.add("active");
  if (navLinks[pageName]) navLinks[pageName].classList.add("active");
};

// Wire up navigation links
navLinks.home.addEventListener("click", (e) => {
  e.preventDefault();
  showPage("home");
});

navLinks.sets.addEventListener("click", (e) => {
  e.preventDefault();
  showPage("sets");
  renderSetsPage();
});

navLinks.about.addEventListener("click", (e) => {
  e.preventDefault();
  showPage("about");
});

// --- Sets Page ---
const setsContainer = document.getElementById("sets-container");
const setDetailView = document.getElementById("set-detail");
const setDetailTitle = document.getElementById("detail-title");
const cardsContainer = document.getElementById("cards-container");

const renderSetsPage = () => {
  // Reset to list view
  setsContainer.classList.remove("hidden");
  setDetailView.classList.add("hidden");

  renderCardSets(cardSets, setsContainer, (set) => {
    openSetDetail(set);
  });
};

/**
 * Opens the detail view for a specific card set.
 * @param {Object} set - The card set object to display.
 */
const openSetDetail = (set) => {
  currentSet = set;
  setDetailTitle.textContent = set.title;
  cardsContainer.innerHTML = "";

  setsContainer.classList.add("hidden");
  setDetailView.classList.remove("hidden");

  set.cards.forEach((card, index) => {
    const cardEl = createCardElement(card, index);
    cardsContainer.appendChild(cardEl);
  });
};

// Back button from detail view
document.getElementById("btn-back-to-sets").addEventListener("click", () => {
  renderSetsPage();
});

// Shuffle cards button
document.getElementById("btn-shuffle").addEventListener("click", () => {
  if (!currentSet) return;
  const shuffled = shuffle([...currentSet.cards]);
  cardsContainer.innerHTML = "";
  shuffled.forEach((card, index) => {
    const cardEl = createCardElement(card, index);
    cardsContainer.appendChild(cardEl);
  });
});

// --- Create Set Form ---
const createSetForm = document.getElementById("create-set-form");
const inputSetTitle = document.getElementById("input-set-title");
const inputSetDescription = document.getElementById("input-set-description");

createSetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors(createSetForm);

  const title = inputSetTitle.value.trim();
  const description = inputSetDescription.value.trim();
  let valid = true;

  // Validate: title must not be empty
  if (!title) {
    renderError(inputSetTitle, "Set title cannot be empty.");
    valid = false;
  }

  // Validate: description must not be empty
  if (!description) {
    renderError(inputSetDescription, "Description cannot be empty.");
    valid = false;
  }

  if (!valid) return;

  // Create and store new card set
  const newSet = {
    id: Date.now(),
    title,
    description,
    cards: [],
  };

  cardSets.push(newSet);
  saveState();
  populateSetSelector();

  inputSetTitle.value = "";
  inputSetDescription.value = "";

  // Navigate to sets page and show the new set
  showPage("sets");
  renderSetsPage();
});

addCardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors(addCardForm);

  const front = inputCardFront.value.trim();
  const back = inputCardBack.value.trim();
  const setId = Number(selectCardSet.value);
  let valid = true;

  // Validate all fields
  if (!front) {
    renderError(inputCardFront, "Card front cannot be empty.");
    valid = false;
  }

  if (!back) {
    renderError(inputCardBack, "Card back cannot be empty.");
    valid = false;
  }

  if (!setId) {
    renderError(selectCardSet, "Please select a card set.");
    valid = false;
  }

  if (!valid) return;

  const targetSet = cardSets.find((s) => s.id === setId);
  if (!targetSet) return;

  const newCard = {
    id: Date.now(),
    front,
    back,
  };

  targetSet.cards.push(newCard);
  saveState();

  inputCardFront.value = "";
  inputCardBack.value = "";
  selectCardSet.value = "";

  // Refresh the set list
  showPage("sets");
  renderSetsPage();
});

// --- Initialize App ---
populateSetSelector();
showPage("home");
