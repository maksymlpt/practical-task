import parser from '@typescript-eslint/parser';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintPluginPlaywright from 'eslint-plugin-playwright';
import tseslint from '@typescript-eslint/eslint-plugin';

export default [
  {
    ignores: [
      'node_modules/',
      'dist/',
      'build/',
      '.idea/',
      'package.json',
      'package-lock.json',
    ],
  },
  {
    files: ['**/*.ts', '**/*.js'],
    languageOptions: {
      parser,
      ecmaVersion: 2021,
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    plugins: {
      prettier: eslintPluginPrettier,
      '@typescript-eslint': tseslint,
    },
    rules: {
      'no-console': 'warn',
      'prettier/prettier': 'warn',
      eqeqeq: ['error', 'always'],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn'],
      'prefer-const': 'warn',
      'no-var': 'error',
      indent: ['error', 2],
      quotes: ['error', 'single'],
      'no-empty': 'error',
      'max-len': ['error', { code: 85 }],
    },
  },
  {
    files: ['**/*.spec.ts'],
    plugins: {
      playwright: eslintPluginPlaywright,
    },
    rules: {
      'playwright/no-wait-for-timeout': 'warn',
      'playwright/expect-expect': 'error',
    },
  },
];
