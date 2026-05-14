/**
 * Shuffle.js
 * Utility function to randomly shuffle an array using the Fisher-Yates algorithm.
 */

/**
 * Shuffles the elements of an array in place.
 * @param {Array} array - The array to shuffle.
 * @returns {Array} The shuffled array.
 */
const shuffle = (array) => {
  // Iterate from the last element down to the first
  for (let i = array.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i (inclusive)
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // Swap elements at i and randomIndex
    const temp = array[i];
    array[i] = array[randomIndex];
    array[randomIndex] = temp;
  }
  return array;
};

export default shuffle;
