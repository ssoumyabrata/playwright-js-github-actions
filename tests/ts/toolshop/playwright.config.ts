import { defineConfig, devices } from '@playwright/test';
import * as path from 'path';
import { env } from './config/env';
import { userStateFile } from './src/data/auth.state';

export default defineConfig({
    testDir: path.resolve(__dirname, 'tests'),
    outputDir: path.resolve(__dirname, 'test-results'),

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,
    reporter: [
        ['list'],
        ['html', { outputFolder: path.resolve(__dirname, 'playwright-report'), open: 'always' }],
    ],
    timeout: 60000,
    expect: { timeout: 5000 },
    use: {
        trace: 'on',
        screenshot: 'on',
        navigationTimeout: 30000,
        actionTimeout: 15000,
        headless: !!process.env.CI,
        viewport: { width: 1280, height: 720 },
        testIdAttribute: 'data-test',
    },

    testIgnore: /auth-discovery\.spec\.ts/,
    projects: [
        {
            name: 'setup',
            testDir: path.resolve(__dirname, 'tests/setup'),
            testMatch: /.*\.setup\.ts/, // treat *.setup.ts as tests
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1920, height: 1080 },
                baseURL: env.baseUrl,
            },
        },
        {
            name: 'web',
            testIgnore: [/.*\.auth\.spec\.ts/, /auth-discovery\.spec\.ts/],
            testDir: path.resolve(__dirname, 'tests/web'),
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1920, height: 1080 },
                baseURL: env.baseUrl,
            },
        },
        {
            name: 'web-auth',
            testDir: path.resolve(__dirname, 'tests/web'),
            testMatch: /.*\.auth\.spec\.ts/,
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1920, height: 1080 },
                baseURL: env.baseUrl,
                storageState: userStateFile,
            },
        },
        {
            name: 'api',
            testDir: path.resolve(__dirname, 'tests/api'),
            use: { baseURL: env.apiUrl },
        },
    ],
});
