// Flat config (ESLint 9+). Expo's preset gives React/React Native rules;
// eslint-config-prettier turns off rules that clash with Prettier.
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  { ignores: ['dist/*', '.expo/*', 'node_modules/*'] },
]);
