'use strict';

const js = require('@eslint/js');
const json = require('@eslint/json').default;
const prettierRecommended = require('eslint-plugin-prettier/recommended');
const globals = require('globals');

module.exports = [
  {
    ignores: ['lib/**', 'okinawa.js', 'node_modules/**', 'package-lock.json'],
  },
  {
    files: ['**/*.js'],
    ...js.configs.recommended,
    languageOptions: {
      ecmaVersion: 2019,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        Engine: 'readonly',
        engine: 'readonly',
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-console': 'warn',
      'no-debugger': 'warn',
      'require-atomic-updates': 'off',
    },
  },
  {
    files: ['eslint.config.js', '.webpack.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    rules: json.configs.recommended.rules,
  },
  {
    files: ['**/*.js', '**/*.json'],
    ...prettierRecommended,
  },
];
