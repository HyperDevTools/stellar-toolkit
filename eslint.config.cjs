const js = require('@eslint/js');
const typescript = require('@typescript-eslint/eslint-plugin');
const { defineConfig } = require('eslint/config');

module.exports = defineConfig({
  files: ['src/**/*.ts'],
  extends: [js.configs.recommended, typescript.configs['flat/recommended']],
  languageOptions: { ecmaVersion: 2020, sourceType: 'module' },
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
  },
});
