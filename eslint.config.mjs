import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // 1. Browser files (your src/ folder)
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  // 2. Node.js config files (like webpack.config.js)
  {
    files: ["webpack.config.js"],
    languageOptions: { globals: globals.node },
  },
]);
