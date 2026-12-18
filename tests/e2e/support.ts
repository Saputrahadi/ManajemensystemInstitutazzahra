import { expect, type Page } from '@playwright/test';

/** Akun dari SuperAdminSeeder + tests/e2e/global-setup.ts dan database/seeders/E2eSeeder.php. */
export const accounts = {
    superadmin: { login: 'superadmin@az-zahra.ac.id', password: 'e2e-superadmin-123' },
    dosenA: { login: 'dosen_a_e2e', password: 'e2e-rahasia-123' },
    dosenB: { login: 'dosen_b_e2e', password: 'e2e-rahasia-123' },
};

/** Login lewat form Core (/login) — menerima email atau username. */
export async function login(page: Page, account: { login: string; password: string }): Promise<void> {
    await page.goto('/login');
    await page.locator('#login').fill(account.login);
    await page.locator('#password').fill(account.password);
    await page.getByRole('button', { name: /masuk/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
}
