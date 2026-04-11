import { defineConfig } from 'oxlint';

/**
 * Базовая конфигурация oxlint для проекта
 * @type {import('oxlint').OxlintConfig}
 */
export const config = defineConfig({
  rules: {
    // Базовые правила JavaScript/TypeScript
    'no-console': 'warn',
    'no-debugger': 'warn',
    'no-unused-vars': 'warn',
    'no-undef': 'error',

    // Правила для TypeScript
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': 'warn',
    '@typescript-eslint/explicit-function-return-type': 'off',

    // Стилевые правила
    'semi': ['error', 'always'],
    'quotes': ['error', 'single', { avoidEscape: true }],
    'comma-dangle': ['error', 'always-multiline'],
    'indent': ['error', 2],

    // Правила для ES6+
    'prefer-const': 'error',
    'arrow-parens': ['error', 'always'],
    'arrow-spacing': ['error', { before: true, after: true }],
  },
  ignores: [
    '**/dist/**',
    '**/node_modules/**',
    '**/.next/**',
    '**/out/**',
    '**/build/**',
  ],
});

export default config;
