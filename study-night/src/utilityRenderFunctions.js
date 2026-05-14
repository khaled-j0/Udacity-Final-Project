/**
 * utilityRenderFunctions.js
 * Shared DOM rendering helpers used throughout the Study Night application.
 */

/**
 * Renders an error message below a given input element.
 * @param {HTMLElement} inputEl - The input element that triggered the error.
 * @param {string} message - The error message to display.
 */
const renderError = (inputEl, message) => {
  // Remove any existing error for this input
  const existing = inputEl.parentElement.querySelector(".error-message");
  if (existing) {
    existing.remove();
  }

  const error = document.createElement("p");
  error.classList.add("error-message");
  error.setAttribute("data-cy", "error-message"); 
  error.textContent = message;
  inputEl.insertAdjacentElement("afterend", error);
};

/**
 * Clears all error messages inside a given container element.
 * @param {HTMLElement} container - The form or container whose errors should be cleared.
 */
const clearErrors = (container) => {
  const errors = container.querySelectorAll(".error-message");
  errors.forEach((error) => error.remove());
};

/**
 * Creates and returns a card element for display in the card list.
 * @param {Object} card - The card data object with front and back properties.
 * @param {number} index - The position index of the card.
 * @returns {HTMLElement} The constructed card DOM element.
 */
const createCardElement = (card, index) => {
  const cardEl = document.createElement("div");
  cardEl.classList.add("card");
  cardEl.setAttribute("data-index", index);
  cardEl.setAttribute("data-cy", "flashcard");

  const front = document.createElement("div");
  front.classList.add("card-front");
  front.setAttribute("data-cy", "card-front");
  front.textContent = card.front;

  const back = document.createElement("div");
  back.classList.add("card-back");
  back.setAttribute("data-cy", "card-back");
  back.textContent = card.back;

  cardEl.appendChild(front);
  cardEl.appendChild(back);

  // Toggle card flip on click
  cardEl.addEventListener("click", () => {
    cardEl.classList.toggle("flipped");
  });

  return cardEl;
};

/**
 * Renders a list of card set items into a container element.
 * @param {Array} sets - Array of card set objects.
 * @param {HTMLElement} container - The container to render sets into.
 * @param {Function} onSelect - Callback when a set is selected.
 */
const renderCardSets = (sets, container, onSelect) => {
  container.innerHTML = "";

  sets.forEach((set) => {
    const item = document.createElement("div");
    item.classList.add("set-item");
    item.setAttribute("data-id", set.id);
    item.setAttribute("data-cy", "set-item");

    const title = document.createElement("h3");
    title.textContent = set.title;

    const description = document.createElement("p");
    description.textContent = set.description;

    const count = document.createElement("span");
    count.classList.add("card-count");
    count.textContent = `${set.cards.length} card${set.cards.length !== 1 ? "s" : ""}`;

    item.appendChild(title);
    item.appendChild(description);
    item.appendChild(count);

    item.addEventListener("click", () => onSelect(set));
    container.appendChild(item);
  });
};

export { renderError, clearErrors, createCardElement, renderCardSets };
