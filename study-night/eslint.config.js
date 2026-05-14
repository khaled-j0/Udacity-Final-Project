import globals from "globals";
import js from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      // Catch common mistakes
      "no-unused-vars": "warn",
      "no-console": "off",
      "eqeqeq": ["error", "always"],

      // Style rules complementing Prettier
      "prefer-const": "error",
      "no-var": "error",
      "arrow-body-style": ["warn", "as-needed"],
    },
  },
  {
    // Ignore compiled output and node_modules
    ignores: ["dist/**", "node_modules/**", ".parcel-cache/**"],
  },
];
