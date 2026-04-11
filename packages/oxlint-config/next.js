import { defineConfig } from 'oxlint';

/**
 * Конфигурация oxlint для Next.js проектов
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

    // Правила для React
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',
    'react/jsx-key': 'error',
    'react/jsx-no-target-blank': 'warn',
    'react/jsx-no-comment-textnodes': 'warn',
    'react/no-children-prop': 'warn',
    'react/no-danger-with-children': 'error',
    'react/no-unescaped-entities': 'warn',
    'react/no-unknown-property': 'error',

    // Правила для React Hooks
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    // Правила для Next.js
    '@next/next/no-html-link-for-pages': 'error',
    '@next/next/no-sync-scripts': 'warn',
    '@next/next/no-before-interactive-script-outside-document': 'error',
    '@next/next/no-title-in-document-head': 'warn',
    '@next/next/no-css-tags': 'warn',
    '@next/next/no-head-element': 'error',
    '@next/next/no-img-element': 'warn',
    '@next/next/no-page-custom-font': 'warn',
    '@next/next/no-unwanted-polyfillio': 'warn',
  },
  ignores: [
    '**/dist/**',
    '**/node_modules/**',
    '**/.next/**',
    '**/out/**',
    '**/build/**',
    'next-env.d.ts',
  ],
  settings: {
    react: {
      version: 'detect',
    },
    next: {
      rootDir: '.',
    },
  },
});

export default config;
