import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
    {
        files: ['tests/ts/toolshop/**/*.ts'],
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
    {
        files: ['tests/ts/toolshop/tests/**/*.ts'],
        extends: [playwright.configs['flat/recommended']],
    },
    prettier, // must be LAST, so it can switch off clashing style rules
);