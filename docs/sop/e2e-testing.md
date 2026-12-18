# SOP — Tes End-to-End (Playwright)

Tes E2E menjalankan aplikasi sungguhan di browser (Chromium) dan mengklik halaman seperti pengguna. Pelengkap — bukan pengganti — tes PHPUnit di `tests/Feature/`.

## Menjalankan

```bash
composer install
npm install
npx playwright install chromium   # sekali saja, di mesin yang belum punya browser Playwright
npm run build                     # @vite() butuh public/build/manifest.json
npm run test:e2e                  # = npx playwright test
```

Satu file / satu tes / satu perangkat:

```bash
npx playwright test tests/e2e/dosen-portal.spec.ts
npx playwright test -g "403"
npx playwright test --project=mobile
npx playwright test --headed          # lihat browsernya (butuh layar)
npx playwright show-report           # laporan HTML setelah tes gagal
```

## Cara kerjanya

- `playwright.config.ts` menyalakan `php artisan serve` di port **8010** (ubah dengan `E2E_PORT`) dengan environment khusus: database **`database/e2e.sqlite`** (terpisah dari database dev), session `file`, cache `array`, queue `sync`, mail `array`. Database dev/produksi tidak tersentuh.
- `tests/e2e/global-setup.ts` me-reset database itu sebelum setiap run: `migrate:fresh --seed` lalu `db:seed --class=E2eSeeder`.
- `database/seeders/E2eSeeder.php` membuat fixture: Dosen A (`dosen_a_e2e`) mengampu Kelas A, Dosen B (`dosen_b_e2e`) mengampu Kelas B, mata kuliah `E2E101`. Password: `e2e-rahasia-123`. Seeder ini **tidak** dipanggil `DatabaseSeeder` — jangan jalankan di produksi.
- Super Admin memakai password `e2e-superadmin-123` (di-set lewat `SEED_SUPERADMIN_PASSWORD` di environment E2E saja).
- Setiap tes berjalan di dua perangkat: `desktop` (Desktop Chrome) dan `mobile` (Pixel 7). `workers: 1` karena semua tes berbagi satu database SQLite.

## Cakupan saat ini

| File | Yang diuji |
|---|---|
| `auth.spec.ts` | Tamu diarahkan ke login; kredensial salah ditolak; login email (super admin) & username (dosen); logout benar-benar mengakhiri sesi |
| `pmb-registration.spec.ts` | Validasi kolom wajib PMB; pendaftaran publik sampai nomor pendaftaran tampil |
| `dosen-portal.spec.ts` | Dosen hanya melihat kelasnya; membuka kelas & berpindah tab; **403** saat membuka kelas dosen lain lewat URL; non-dosen ditolak dari `/dosen` |

## Menambah tes

- Satu file per modul: `tests/e2e/<modul>.spec.ts`, judul tes dalam Bahasa Indonesia.
- Data yang dibutuhkan tes ditambahkan ke `E2eSeeder` (idempotent, pakai `updateOrCreate`), bukan dibuat lewat UI di tes lain — tes harus bisa jalan sendiri-sendiri.
- Pilih elemen berdasarkan peran/teks yang dilihat pengguna (`getByRole`, `getByText`) atau `id` form; hindari selektor kelas CSS kecuali untuk memeriksa status visual (mis. tab aktif).
- Data unik per perangkat: gunakan `testInfo.project.name` (lihat `pmb-registration.spec.ts`).

## Catatan lingkungan

- `vite.config.js` memuat font Instrument Sans lewat plugin `bunny()` yang mengunduh dari `fonts.bunny.net` saat build. Di lingkungan tanpa akses ke host itu, `npm run build` gagal — izinkan host tersebut, atau build dengan config sementara tanpa plugin font (tampilan font akan jatuh ke font sistem; fungsi tidak terpengaruh).
- Versi `@playwright/test` di-pin persis (`1.63.0`) agar cocok dengan browser yang sudah terpasang; setelah menaikkan versi, jalankan ulang `npx playwright install chromium`.
