# Audit Kemampuan & Rekomendasi Instalasi AI Tooling

Tanggal audit: 18 Desember 2026. Status: rekomendasi §3 nomor 1–2 **sudah dipasang** (18 Desember 2026, atas persetujuan) — lihat §6.

Setiap repositori di-clone dan dibaca isinya (SKILL.md, skrip, hook, lisensi) sebelum dinilai. Tanggal "commit terakhir" diambil langsung dari repositori saat audit.

## 1. Audit proyek (titik awal)

| Aspek | Kondisi saat ini | Implikasi |
|---|---|---|
| Backend | Laravel 11, PHP ^8.3, PostgreSQL (SQLite untuk dev/test) | — |
| UI admin | Filament 3.2 (`/admin`), warna `primary #2f6b4f`, `warning #c79a3d`, tanpa custom theme | Filament 3 mem-*bundle* Tailwind **v3** sendiri; custom theme Filament butuh Tailwind v3 terpisah |
| UI portal | Livewire 3 + Blade, layout tunggal `components/layouts/app.blade.php`, `max-w-5xl` | Belum ada sidebar, belum ada komponen Blade reusable (hanya layout) |
| CSS | Tailwind **v4** via `@tailwindcss/vite`; token `brand-*` (hijau) dan `gold-*` di `resources/css/app.css` | Fondasi design token sudah ada, tapi baru 7 warna; belum ada token tipografi/spacing/radius/shadow |
| Font | `--font-sans: 'Instrument Sans'`, dimuat saat build lewat plugin `bunny()` di `vite.config.js` (self-hosted ke `public/build`) | Sudah benar. *Koreksi: versi awal laporan ini keliru menyebut font tidak pernah dimuat.* Catatan: build butuh akses ke `fonts.bunny.net` |
| JavaScript | `resources/js/app.js` kosong; Alpine.js sudah ikut Livewire 3 | **Jangan** pasang Alpine terpisah (akan dimuat dua kali) |
| Interaktivitas | Hanya 1 pemakaian `x-data`/`x-transition` di seluruh view | Hampir belum ada micro-interaction |
| Testing | `tests/Feature/Core` saja (3 file). PMB, SIAKAD, Keuangan, Sistem Dosen **tanpa tes otomatis** — selama ini diverifikasi manual via tinker/klik | Celah QA terbesar proyek ini |
| Lingkungan | Chromium + Playwright (Node) sudah terpasang di container cloud ini; `vendor/` dan `node_modules/` belum di-install di sesi ini | Browser testing bisa langsung tanpa instalasi tambahan |

### Skill Claude Code yang sudah terpasang

| Skill | Sumber | Fungsi |
|---|---|---|
| `frontend-design` | bawaan sesi (Anthropic) | Arah estetika, tipografi, menghindari tampilan "AI generik" |
| `grill-me` / `grilling` | repo (`.claude/skills/`) | Wawancara memperjelas rencana sebelum kerja |
| `find-skills` | repo | Mencari skill lain |
| `replica-*` (11) | repo | Termasuk `replica-test` (rencana uji + E2E Playwright) dan `replica-design` (cek kontras WCAG) |
| `design:*` (accessibility-review, design-critique, design-system, ux-copy, dll.) | plugin sesi | Audit aksesibilitas, kritik desain, design system |

## 2. Klasifikasi & penilaian repositori

### A. UI/UX Design

| Repositori | Jenis | Commit terakhir | Lisensi | Kecocokan | Rekomendasi |
|---|---|---|---|---|---|
| nextlevelbuilder/ui-ux-pro-max-skill | **Agent Skill** (+ data CSV + skrip Python) | 2026-12-18 | MIT | **Tinggi** — punya data khusus `laravel.csv` dan `html-tailwind.csv`, 141 UX guideline, 74 pasangan font, palet per jenis produk. Skrip Python hanya standard library | ✅ **Pasang** (`ui-ux-pro-max` saja, 4 MB) |
| anthropics/skills | Kumpulan **Agent Skill** | — | Apache 2.0 / per skill | `frontend-design` sudah terpasang. `webapp-testing` memakai Playwright **Python** (tidak terpasang di sini) dan tumpang-tindih dengan `replica-test` | ⏭️ Tidak perlu tambahan |
| pbakaus/impeccable | **Plugin** (skill + 5 agent + **hook** di setiap Edit/Write/Stop) | 2026-12-18 | Apache 2.0 | Kuat untuk audit/polish, tapi skripnya **mengunduh binary native** dari GitHub Releases dan hook-nya berjalan pada **setiap** edit file | ⚠️ **Opsional, hanya sebagai plugin di komputer lokal** — tidak disarankan masuk repo |
| ca-who-codes/ultimate.UIUX.design.skills | **Agent Skill** + agents + commands + knowledge base | 2026-07-19 | MIT | Isi bagus, tapi **tumpang-tindih** dengan `frontend-design` + `ui-ux-pro-max`; pemicunya sangat luas (juga deck, poster, flyer, email) | ⏭️ Lewati (duplikasi) |

### B. Modern UI Components

| Repositori | Jenis | Commit terakhir | Kecocokan | Rekomendasi |
|---|---|---|---|---|
| shadcn-ui/ui | Library komponen **React** | 2026-12-17 | Tidak kompatibel dengan Blade/Livewire | ❌ Jangan pasang — tiru *prinsip desainnya* lewat komponen Blade sendiri |
| magicuidesign/magicui | Komponen **React** + Motion | 2026-12-15 | Tidak kompatibel | ❌ |
| aceternity/aceternity-ui | — | **Repo tidak ditemukan / privat** | — | ❌ |
| DavidHDev/react-bits | Komponen animasi **React** | 2026-12-17 | Tidak kompatibel | ❌ |
| lucide-icons/lucide | Library ikon (SVG) | 2026-12-17 | Kompatibel via paket Blade, tapi **menduplikasi Heroicons** yang sudah ikut Filament (`blade-heroicons`) | ⏭️ Lewati — pakai `<x-heroicon-o-*>` yang sudah ada |

### C. Animation & Interaction

| Repositori | Jenis | Commit terakhir | Kecocokan | Rekomendasi |
|---|---|---|---|---|
| motiondivision/motion | Library animasi (React **dan** vanilla JS) | 2026-12-15 | API vanilla (`animate`, `inView`, `scroll`) bisa dipakai di Blade | ⏸️ **Tunda** — Alpine `x-transition` + CSS sudah cukup untuk SIAKAD; pertimbangkan bila ada landing page PMB |
| greensock/GSAP | Library animasi | 2026-11-03 | Kompatibel, tapi berat untuk sistem administrasi | ⏸️ Hanya untuk landing page publik, bila dibuat |
| mrdoob/three.js | Library 3D/WebGL | 2026-12-18 | Tidak relevan untuk SIAKAD | ❌ |

### D. Frontend Development

| Repositori | Jenis | Commit terakhir | Status di proyek | Rekomendasi |
|---|---|---|---|---|
| tailwindlabs/tailwindcss | Framework CSS | 2026-12-09 | **Sudah terpasang** (v4) | ✅ Tidak perlu apa-apa |
| alpinejs/alpine | Framework JS | 2026-12-01 | **Sudah ikut Livewire 3** | ❌ Jangan pasang terpisah |
| livewire/livewire | Framework | 2026-12-14 | **Sudah terpasang** (^3.5) | ✅ Tidak perlu apa-apa |

### E. Testing & QA

| Repositori | Jenis | Commit terakhir | Status | Rekomendasi |
|---|---|---|---|---|
| microsoft/playwright | Tool testing E2E | 2026-12-17 | Chromium + Playwright sudah ada di container; **belum** ada di `package.json` proyek | ✅ **Pasang `@playwright/test` sebagai devDependency** + folder `tests/e2e/` — *mengubah `package.json`, butuh persetujuan* |

## 3. Ringkasan rekomendasi

**Dipasang (perlu persetujuan):**
1. Skill `ui-ux-pro-max` → `.claude/skills/ui-ux-pro-max/` (tidak mengubah konfigurasi aplikasi).
2. `@playwright/test` (devDependency) + `playwright.config.ts` + `tests/e2e/` → **mengubah `package.json` dan `package-lock.json`**. Tes E2E pertama: login, alur PMB (daftar → NIM), portal Dosen, uji otorisasi (dosen lain → 403).

**Opsional:**
3. `impeccable` sebagai plugin di Claude Code **lokal** (`/plugin marketplace add pbakaus/impeccable`) bila ingin audit desain otomatis — sadari hook-nya berjalan di setiap edit.

**Tidak dipasang:** shadcn, magicui, aceternity, react-bits (React), lucide (duplikat Heroicons), three.js, Alpine terpisah, ultimate.UIUX (duplikat), `webapp-testing` (duplikat).

## 4. Perbaikan proyek yang ditemukan saat audit (bukan instalasi)

Ini perubahan kode, bukan instalasi — diusulkan sebagai pekerjaan berikutnya:

1. ~~Muat font Instrument Sans~~ — *dicabut: font sudah dimuat lewat `vite.config.js`.*
2. **Lengkapi design token** di `resources/css/app.css`: skala warna `brand`/`gold` penuh (50–950), warna semantik (success/danger/info), radius, shadow, skala tipografi.
3. **Pustaka komponen Blade** (`resources/views/components/ui/`): button, card, stat-card, badge, table, empty-state, skeleton, modal, alert — dipakai bersama portal Dosen dan portal Mahasiswa nanti.
4. **Layout portal dengan sidebar** responsif (drawer di mobile) menggantikan navbar tunggal `max-w-5xl`.
5. **Filament custom theme** (`php artisan make:filament-theme`) agar panel admin memakai font dan token yang sama — catatan: butuh Tailwind v3 terpisah khusus tema Filament, karena proyek memakai v4.
6. **Tes otomatis untuk domain selain Core** (Feature test PHPUnit + E2E Playwright).

## 5. Catatan atas "Master Prompt"

Prinsip di master prompt (audit dulu, jangan paksakan React di proyek Blade/Livewire, jangan pasang dependency tidak perlu, uji di browser sebelum menyatakan selesai) sejalan dengan konvensi proyek ini. Bila ingin aturan itu berlaku permanen di setiap sesi, ringkasannya bisa ditambahkan ke `CLAUDE.md` — perubahan itu juga menunggu persetujuan.

## 6. Hasil instalasi (18 Desember 2026)

| Yang dipasang | Lokasi | Verifikasi |
|---|---|---|
| Skill `ui-ux-pro-max` (commit `33026f9`, MIT) | `.claude/skills/ui-ux-pro-max/` + `LICENSE`; dicatat di `.claude/skills/SOURCES.md` | `scripts/search.py` dijalankan dan mengembalikan hasil |
| `@playwright/test` **1.63.0** (di-pin persis, cocok dengan browser terpasang) | `package.json` (devDependency + script `test:e2e`), `package-lock.json` (+46 baris, tanpa perubahan lain) | — |
| Konfigurasi & tes E2E | `playwright.config.ts`, `tests/e2e/*`, `database/seeders/E2eSeeder.php`, `.gitignore` | **20/20 lulus** (10 skenario × desktop + Pixel 7), lihat `docs/sop/e2e-testing.md` |

Yang **tidak** diubah: `vite.config.js`, `composer.json`/`composer.lock`, konfigurasi Filament, kode aplikasi.

### Masalah yang ditemukan saat instalasi (belum diperbaiki)

1. **`composer.lock` butuh PHP ≥ 8.4.1** (Symfony 8.x), padahal `composer.json` menulis `^8.3` dan CI menguji PHP 8.3 → `composer install` gagal di PHP 8.3, termasuk job CI 8.3. Untuk menjalankan tes, dependency di-resolve ulang di folder terpisah khusus sesi ini; `composer.lock` di repo tidak diubah.
2. **`tests/Feature/Core/ExampleTest` gagal** — mengharapkan `GET /` = 200, padahal route `/` sengaja redirect (302) ke `/login` atau `/dashboard`. 7 tes PHPUnit lain lulus.
3. **`npm run build` butuh akses ke `fonts.bunny.net`** — tanpa itu build gagal (di container cloud ini host tersebut diblokir; build untuk E2E memakai config sementara tanpa plugin font).
