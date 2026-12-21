import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    use: {
        baseURL: 'https://todo-app.tallinn-learning.ee/',
        headless: true,
    },
});
