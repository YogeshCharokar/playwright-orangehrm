import {defineConfig, devices} from '@playwright/test';

export default defineConfig({
    testDir: '.',
    testMatch: '**/*.spec.ts',
    timeout: 30 * 1000,
    expect: {
        timeout: 5000
    },
    fullyParallel: true,

    reporter: 'html',
    use: {
        browserName: 'webkit',
        // headless: false,
        headless: !!process.env.CI,
    },
});
