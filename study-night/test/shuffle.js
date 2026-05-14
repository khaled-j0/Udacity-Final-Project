/**
 * test/shuffle.js
 * Mocha unit tests for the shuffle utility function.
 */

import { expect } from "chai";
import shuffle from "../src/Shuffle.js";

describe("shuffle()", () => {
  it("should return an array of the same length as the input", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle([...input]);
    expect(result).to.have.lengthOf(input.length);
  });

  it("should contain all the same elements as the original array", () => {
    const input = [10, 20, 30, 40, 50];
    const result = shuffle([...input]);
    // Every original element should still be present
    input.forEach((item) => {
      expect(result).to.include(item);
    });
  });

  it("should use Math.random to choose swap indexes", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const originalRandom = Math.random;

    try {
      Math.random = () => 0;
      const result = shuffle([...input]);
      expect(result).to.deep.equal([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]);
    } finally {
      Math.random = originalRandom;
    }
  });

  it("should return the same single-element array unchanged", () => {
    const input = [42];
    const result = shuffle([...input]);
    expect(result).to.deep.equal([42]);
  });

  it("should handle an empty array without throwing", () => {
    expect(() => shuffle([])).to.not.throw();
    const result = shuffle([]);
    expect(result).to.deep.equal([]);
  });

  it("should return the array (mutates and returns the input)", () => {
    const input = [1, 2, 3];
    const result = shuffle(input);
    // shuffle mutates in place and returns the same reference
    expect(result).to.equal(input);
  });
});
