// eslint.config.js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['dist', 'node_modules', 'allure-report', 'allure-results', 'junit-results'],
  },
  {
    files: ['**/*.ts', '**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,        // 👈 for `process`, `__dirname`, etc.
        ...globals.mocha,       // 👈 for `describe`, `it`, `before`, etc.
        browser: true,          // 👈 for `window`, `document`
        $: true,                // 👈 for WebdriverIO's $
        // browser: true,          // 👈 WebdriverIO's browser object
      },
    },
    rules: {
      // 'no-unused-vars': ['warn'],
      '@typescript-eslint/no-unused-vars': 'warn', // warn instead of error
      'no-console': 'off',
      'no-undef': 'off',       // optional, since we declare globals
      'no-irregular-whitespace': 'off',
    },
  },
];
