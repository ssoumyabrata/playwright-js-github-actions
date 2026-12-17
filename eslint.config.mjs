// .mjs = a JavaScript file that uses "import"
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
    {
        // ** = any folder depth
        files: ['tests/ts/toolshop/**/*.ts'],
        // TypeChecked rules use type info, e.g. to spot un-awaited promises
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
        languageOptions: {
            parserOptions: {
                projectService: true, // finds the nearest tsconfig.json for each file
                tsconfigRootDir: import.meta.dirname, // the folder holding this file
            },
        },
    },
    {
        // Playwright rules apply to test files only
        files: ['tests/ts/toolshop/tests/**/*.ts'],
        extends: [playwright.configs['flat/recommended']],
    },
);