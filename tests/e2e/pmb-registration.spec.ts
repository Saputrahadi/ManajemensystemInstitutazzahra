import { expect, test } from '@playwright/test';

test.describe('PMB — pendaftaran publik (/pmb/daftar)', () => {
    test('validasi: submit kosong menandai kolom wajib (periode, jalur, prodi, nama)', async ({ page }) => {
        await page.goto('/pmb/daftar');
        await page.getByRole('button', { name: /daftar/i }).click();

        for (const field of ['admission_period_id', 'admission_path_id', 'study_program_id', 'name']) {
            await expect(page.locator(`#${field} ~ p.text-red-600`)).toBeVisible();
        }
        // NIK opsional menurut aturan validasi Register::rules().
        await expect(page.locator('#nik ~ p.text-red-600')).toHaveCount(0);
        await expect(page.getByText('Pendaftaran Berhasil')).toHaveCount(0);
    });

    test('calon mahasiswa mendaftar dan menerima nomor pendaftaran', async ({ page }, testInfo) => {
        // NIK & email unik per project (desktop/mobile) agar tidak bentrok di database yang sama.
        const suffix = testInfo.project.name === 'mobile' ? '2' : '1';

        await page.goto('/pmb/daftar');
        await page.locator('#admission_period_id').selectOption({ index: 1 });
        await page.locator('#admission_path_id').selectOption({ index: 1 });
        await page.locator('#study_program_id').selectOption({ index: 1 });

        await page.locator('#name').fill('Calon Mahasiswa E2E');
        await page.locator('#nik').fill(`320101010101000${suffix}`);
        await page.locator('#gender').selectOption({ index: 1 });
        await page.locator('#birth_place').fill('Bandung');
        await page.locator('#birth_date').fill('2008-05-17');
        await page.locator('#address').fill('Jl. Pengujian No. 1');
        await page.locator('#phone').fill('081234567890');
        await page.locator('#email').fill(`calon${suffix}.e2e@example.com`);
        await page.locator('#parent_name').fill('Orang Tua E2E');
        await page.locator('#parent_phone').fill('081298765432');

        await page.getByRole('button', { name: /daftar/i }).click();

        await expect(page.getByRole('heading', { name: 'Pendaftaran Berhasil' })).toBeVisible();
        await expect(page.locator('p.font-mono')).not.toBeEmpty();
    });
});
