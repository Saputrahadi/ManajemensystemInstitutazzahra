import { defineConfig, devices } from '@playwright/test';

/**
 * Tes end-to-end (browser sungguhan) — lihat docs/sop/e2e-testing.md.
 *
 * Memakai database SQLite terpisah (database/e2e.sqlite) yang di-reset oleh
 * tests/e2e/global-setup.ts, jadi tidak menyentuh database dev/produksi.
 * Prasyarat: `composer install` dan `npm run build` sudah dijalankan.
 */
const PORT = Number(process.env.E2E_PORT ?? 8010);

export const e2eEnv = {
    APP_ENV: 'testing',
    APP_URL: `http://127.0.0.1:${PORT}`,
    DB_CONNECTION: 'sqlite',
    DB_DATABASE: `${process.cwd()}/database/e2e.sqlite`,
    SESSION_DRIVER: 'file',
    CACHE_STORE: 'array',
    QUEUE_CONNECTION: 'sync',
    MAIL_MAILER: 'array',
    SEED_SUPERADMIN_PASSWORD: 'e2e-superadmin-123',
};

export default defineConfig({
    testDir: './tests/e2e',
    globalSetup: './tests/e2e/global-setup.ts',
    fullyParallel: false,
    workers: 1, // satu database SQLite bersama — jangan paralel
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? 'github' : 'list',
    use: {
        baseURL: `http://127.0.0.1:${PORT}`,
        locale: 'id-ID',
        trace: 'off',
        screenshot: 'only-on-failure',
    },
    projects: [
        { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
        { name: 'mobile', use: { ...devices['Pixel 7'] } },
    ],
    webServer: {
        command: `php artisan serve --host=127.0.0.1 --port=${PORT}`,
        url: `http://127.0.0.1:${PORT}/login`,
        env: e2eEnv,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
    },
});
