import { expect, test } from '@playwright/test';
import { accounts, login } from './support';

/**
 * Data dari database/seeders/E2eSeeder.php: Dosen A mengampu Kelas A,
 * Dosen B mengampu Kelas B (mata kuliah E2E101).
 */
test.describe('Portal Dosen — otorisasi', () => {
    test('dosen hanya melihat kelas yang ia ampu', async ({ page }) => {
        await login(page, accounts.dosenA);
        await page.goto('/dosen/kelas');

        await expect(page.getByRole('heading', { name: 'Kelas Saya' })).toBeVisible();
        const rows = page.locator('tbody tr');
        await expect(rows).toHaveCount(1);
        await expect(rows.first()).toContainText('Pengantar Pengujian E2E');
        await expect(rows.first()).toContainText('A');
    });

    test('dosen bisa membuka kelasnya sendiri dan berpindah tab', async ({ page }) => {
        await login(page, accounts.dosenA);
        await page.goto('/dosen/kelas');
        await page.getByRole('link', { name: /kelola/i }).click();

        await expect(page.getByRole('heading', { name: /Kelas A$/ })).toBeVisible();
        for (const tab of ['Materi', 'Tugas', 'Nilai', 'Presensi']) {
            await page.getByRole('button', { name: tab, exact: true }).click();
            await expect(page.getByRole('button', { name: tab, exact: true })).toHaveClass(/border-brand-600/);
        }
    });

    test('dosen mendapat 403 saat membuka kelas dosen lain lewat URL', async ({ page }) => {
        // Cari id Kelas B dengan login sebagai Dosen B.
        await login(page, accounts.dosenB);
        await page.goto('/dosen/kelas');
        await page.getByRole('link', { name: /kelola/i }).click();
        const kelasB = page.url();
        await page.getByRole('button', { name: 'Keluar' }).click();
        await expect(page).toHaveURL(/\/login$/);

        await login(page, accounts.dosenA);
        const response = await page.goto(kelasB);
        expect(response?.status()).toBe(403);
        await expect(page.getByText('Anda bukan pengampu kelas ini.')).toBeVisible();
    });

    test('pengguna non-dosen tidak bisa masuk portal Dosen', async ({ page }) => {
        await login(page, accounts.superadmin);
        const response = await page.goto('/dosen');
        expect(response?.status()).toBe(403);
    });
});
