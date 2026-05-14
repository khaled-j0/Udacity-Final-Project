/**
 * gulpfile.js
 * Gulp task automation for Study Night.
 *
 * Tasks:
 *  - default  : Build the app with Parcel (npm run gulp)
 *  - test     : Run Mocha unit tests (npm run gulp test)
 *  - e2e      : Run Cypress end-to-end tests (npm run gulp e2e)
 *              Note: Parcel must be running in a separate terminal before executing e2e.
 */

import gulp from "gulp";
import shell from "gulp-shell";

// Build the project with Parcel
const build = shell.task("npx parcel build src/index.html --dist-dir dist --public-url ./");

// Run Mocha unit tests
const test = shell.task("npx mocha test/**/*.js --exit");

// Run Cypress end-to-end tests (requires Parcel server to be running separately)
const e2e = shell.task("npx cypress run");

// Export tasks so Gulp can find them by name
export { test, e2e };

// Default task: build + serve with Parcel
export default build;
