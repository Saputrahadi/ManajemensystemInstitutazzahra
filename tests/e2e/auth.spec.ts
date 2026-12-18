import { expect, test } from '@playwright/test';
import { accounts, login } from './support';

test.describe('Autentikasi', () => {
    test('tamu diarahkan ke halaman login', async ({ page }) => {
        await page.goto('/dashboard');
        await expect(page).toHaveURL(/\/login$/);
    });

    test('kredensial salah menampilkan pesan error dan tidak login', async ({ page }) => {
        await page.goto('/login');
        await page.locator('#login').fill('tidak-ada@az-zahra.ac.id');
        await page.locator('#password').fill('salah-total');
        await page.getByRole('button', { name: /masuk/i }).click();

        await expect(page.getByText('Kredensial tidak sesuai.')).toBeVisible();
        await expect(page).toHaveURL(/\/login$/);
    });

    test('super admin login dengan email, lihat dashboard, lalu keluar', async ({ page }) => {
        await login(page, accounts.superadmin);
        await expect(page.getByRole('heading', { name: /Selamat datang, Super Admin/ })).toBeVisible();

        await page.getByRole('button', { name: 'Keluar' }).click();
        await expect(page).toHaveURL(/\/login$/);

        await page.goto('/dashboard');
        await expect(page).toHaveURL(/\/login$/);
    });

    test('dosen login dengan username dan mendapat tautan ke portal Dosen', async ({ page }) => {
        await login(page, accounts.dosenA);
        await page.getByRole('link', { name: /Buka Portal Dosen/ }).click();
        await expect(page).toHaveURL(/\/dosen$/);
    });
});
