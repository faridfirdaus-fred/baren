# Logo Admin, Penyederhanaan FAQ, dan Perbaikan Hero

**Tanggal:** 2026-12-05  
**Status:** Done — diimplementasikan dan diverifikasi 2026-12-05  
**Issue:** [GitHub #11](https://github.com/faridfirdaus-fred/baren/issues/11) — Perbaiki logo admin, sederhanakan FAQ, dan stabilkan Hero  
**Sumber acuan:** `docs/PRD.md` (FR-PUB-01/15, FR-ADM-08/09/20), `docs/SRS.md` (FR-PUB-01/15, FR-ADM-08/09/20, DG-01/08, NFR-ACC-01, NFR-PRF-03, NFR-USE-01, NFR-MNT-03), `docs/TASK_BREAKDOWN.md` (E20, §5 DoD).

## 1. Ringkasan dan Keputusan

Issue #11 mencakup tiga perubahan kecil yang saling berhubungan pada identitas visual dan alur CMS:

1. Area admin masih memakai `/brand/baren-mark.svg` lama pada halaman masuk dan navigasi admin. Aset resmi baru tersedia di `/home/faridfred/Pictures/2.png` (PNG RGBA 1448 × 1086; 1,7 MiB).
2. Halaman Kelola FAQ memiliki tombol **Pertanyaan Baru** di header, tetapi form **Tambah FAQ** selalu tersedia di sisi kanan. Tombol tersebut hanya mengosongkan form dan tidak membuka alur atau tampilan baru.
3. Hero publik masih memakai wordmark hard-coded `/brand/baren-wordmark.png`, sehingga tidak mengikuti branding yang dikelola CMS dan tampilan logo tidak sesuai arahan terbaru.

### Keputusan logo

| Area                                            | Sumber logo                                                                              | Alasan                                                                                                                            |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Login dan shell Panel Admin                     | **Statis:** aset default baru `public/brand/baren-logo.webp`                             | Identitas aplikasi admin harus stabil, termasuk bila admin memasukkan logo situs yang tidak proporsional atau sedang dikosongkan. |
| Header, footer, metadata, dan Hero Situs Publik | **Dinamis:** `site_settings.logo_url`, dengan fallback ke `public/brand/baren-logo.webp` | Memenuhi FR-PUB-15 dan FR-ADM-08: logo situs mengikuti Branding Management tanpa deployment.                                      |

Ukuran tampilan **tidak memerlukan varian berkas per lokasi**. Satu sumber transparan yang telah dioptimalkan dipakai ulang; CSS dan dimensi `next/image` menentukan ukuran konteks (sidebar/login kecil, navbar kecil, Hero sedang). Kompresi dilakukan sekali pada aset raster default, bukan setiap kali dirender. Uploader Branding yang ada tetap mengompresi raster logo dengan preset `512 px`, WebP kualitas `0,85`; SVG tetap tidak dikompresi. Tidak ada konfigurasi ukuran atau kompresi tambahan untuk admin.

## 2. Cakupan dan Batasan

### Termasuk

- Optimalkan sumber logo menjadi `public/brand/baren-logo.webp`, tetap transparan, sisi terpanjang maksimal 512 px, kualitas WebP 0,85, dan hapus metadata yang tidak dibutuhkan.
- Ganti pemakaian logo statis admin pada login, sidebar desktop, topbar seluler, dan drawer seluler.
- Jadikan aset baru sebagai fallback bersama bagi Branding publik.
- Teruskan `logoSrc` branding yang sudah diselesaikan ke Hero; Hero menampilkan satu logo terpusat, responsif, dan proporsional menggantikan wordmark hard-coded lama.
- Hapus tombol header **Pertanyaan Baru** dan impor `Plus` yang menjadi tidak terpakai; form tambah/edit FAQ tetap utuh.
- Tambahkan atau perbarui uji unit/struktur yang terdampak serta verifikasi visual di lebar 360, 768, dan 1280 px.

### Tidak termasuk

- Perubahan skema, migrasi, endpoint API, atau struktur `site_settings`.
- Menambahkan input logo khusus Panel Admin.
- Membuat beberapa turunan file logo untuk tiap lokasi UI.
- Mengubah video, poster, CTA, carousel, status terbit, atau data Hero selain sumber/penyajian logo.
- Menghapus fungsi `resetForm()` FAQ; fungsi ini tetap dipakai setelah simpan, batal edit, dan hapus item yang sedang diedit.

## 3. Pekerjaan Terencana

| ID    | Task                               | Detail                                                                                                                 | FR/Terkait                                    | Prio | SP  | Dep     | Status |
| ----- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ---- | --- | ------- | ------ |
| E20-1 | Logo bawaan Panel Admin            | Kompres/namai aset logo BAREN; pakai pada login dan semua shell admin; fallback Branding publik memakai aset yang sama | FR-ADM-08, DG-08, NFR-PRF-03                  | P0   | 2   | E19-2/3 | Done   |
| E20-2 | Hapus tombol FAQ redundan          | Hapus tombol **Pertanyaan Baru**; pertahankan form Tambah/Edit FAQ dan semua perilaku CRUD                             | FR-ADM-20, NFR-ACC-01                         | P1   | 1   | E19-4   | Done   |
| E20-3 | Logo Hero dinamis dan proporsional | Hero memakai logo Branding dengan fallback aset baru, rata tengah, responsif; perilaku Hero lain tidak berubah         | FR-PUB-01/15, FR-ADM-09, DG-01/08, NFR-USE-01 | P0   | 3   | E20-1   | Done   |

## 4. Rencana Implementasi

### E20-1 — Logo bawaan Panel Admin

**Aset dan lokasi:**

1. Baca metadata sumber dengan `file`/ImageMagick sebelum transformasi.
2. Buat `public/brand/baren-logo.webp` dari `/home/faridfred/Pictures/2.png` menggunakan alpha transparan, sisi terpanjang maksimal 512 px, kualitas 85. Jangan mengganti atau menghapus berkas sumber di direktori Pictures.
3. Verifikasi dimensi keluaran, kanal alpha, ukuran berkas, dan render pada latar terang maupun gelap.

**Pemanggil yang harus diperbarui:**

- `src/app/admin/login/page.tsx` — ikon kartu login.
- `src/app/admin/layout.tsx` — topbar seluler, logo sidebar desktop, dan header drawer.
- `src/components/admin/branding-manager.tsx` — konstanta preview logo default.
- `src/lib/branding.ts` — `FALLBACK_BRANDING.logoSrc`.
- `src/components/site/site-header.tsx` dan `src/components/site/site-footer.tsx` — fallback prop bila dipanggil di luar layout Branding.

**Kontrak yang tidak diubah:**

- `logoUrl` pada `site_settings` tetap satu URL yang dikelola `AdminBrandingManager` melalui `/api/settings`.
- `BrandLogo` tetap menangani URL lokal/R2 dan host eksternal yang valid.
- Validasi `SAFE_BRAND_URL`, `LOCAL_BRAND_RE`, serta Zod settings harus menerima path baru `/brand/baren-logo.webp` karena pola `/brand/...` yang sudah ada.

### E20-2 — Hapus tombol FAQ redundan

**Berkas:** `src/components/admin/faq-manager.tsx`.

1. Hapus elemen tombol `Pertanyaan Baru` dari header.
2. Hapus impor ikon `Plus` jika tidak lagi dipakai.
3. Jangan mengubah `resetForm`, `handleSubmit`, klik item, tombol Edit, tombol Batal, seeder, pengurutan, atau endpoint FAQ.
4. Pastikan heading dan tautan **Lihat di Beranda** tetap responsif di mobile tanpa ruang kosong atau fokus keyboard yang hilang.

### E20-3 — Logo Hero dinamis dan proporsional

**Berkas utama:**

- `src/components/site/hero.tsx`
- `src/app/(site)/page.tsx` atau seam server yang paling kecil untuk menyediakan `logoSrc` Branding kepada `Hero`
- Tes Hero yang sudah ada atau tes server/presentasi baru yang paling dekat dengan kontrak ini.

**Perilaku:**

1. Gunakan nilai logo yang sama seperti header/footer (`getSiteBranding().logoSrc` atau prop server yang setara), sehingga perubahan Branding tampil pada Hero tanpa deployment.
2. Bila URL kosong, tidak valid, atau pembacaan DB gagal, gunakan `public/brand/baren-logo.webp` melalui fallback Branding yang sama.
3. Ganti elemen wordmark lama dengan gambar logo ber-alt `BAREN`/nama game yang sesuai. Gambar bersifat informatif pada Hero sehingga tidak boleh ber-alt kosong.
4. Tempatkan logo dalam container tengah (`mx-auto`/`items-center`) dengan `object-contain`, tinggi/lebar responsif, dan batas atas agar jelas namun tidak mendominasi Hero. Tetapkan ukuran eksplisit untuk mencegah layout shift dan gunakan `priority` karena berada di layar pertama.
5. Pertahankan video/poster, overlay, judul, subjudul, CTA, `#daftar`, dan `HeroCarousel` tanpa perubahan perilaku.

## 5. Verifikasi dan Definition of Done

1. **Aset:** keluaran WebP transparan, proporsional, tidak terdistorsi, dan lebih kecil dari PNG sumber; berkas berada di `public/brand/` dengan nama final yang dirujuk kode.
2. **Admin:** halaman login serta tiga konteks shell admin (desktop, topbar mobile, drawer) memakai logo baru; logo tetap jelas pada layar terang dan tidak membuat layout bergeser.
3. **Branding:** ubah logo melalui `/admin/branding`, simpan, lalu verifikasi header, footer, metadata, dan Hero publik memakai URL baru. Pulihkan data uji setelah verifikasi.
4. **FAQ:** tidak ada teks/tombol **Pertanyaan Baru**; admin masih dapat membuat, mengedit, membatalkan edit, menghapus, serta mengurutkan FAQ melalui kontrol yang tersisa.
5. **Hero:** 360, 768, dan 1280 px — logo tepat di tengah, proporsional, tanpa overflow horizontal; CTA, carousel, dan latar tetap tersedia.
6. Jalankan minimal `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm format:check`, dan `pnpm build`; jalankan uji yang menyentuh Branding/Hero/FAQ bila tersedia.
7. Sebelum implementasi, ubah E20-1..3 dari `Todo` ke `In Progress` pada `docs/TASK_BREAKDOWN.md`. Setelah seluruh verifikasi lulus, isi Catatan dengan tanggal dan commit/PR, perbarui progress E20/Total, tambahkan Log Progress, lalu pindahkan plan ini ke `docs/superpowers/plans/archive/`.

## 6. Hasil Verifikasi

- Aset sumber `/home/faridfred/Pictures/2.png` (1448×1086, RGBA, 1,7 MiB) dioptimalkan menjadi `public/brand/baren-logo.webp` (512×384, alpha, 52 KB).
- Login, sidebar desktop, topbar seluler, dan drawer admin menggunakan aset statis baru; fallback Branding publik juga menggunakan aset tersebut.
- `Hero` memakai `getSiteBranding().logoSrc`; bila gambar Branding tidak tersedia, komponen klien beralih ke fallback lokal. Helper `displayBrandImageSrc()` memiliki uji unit untuk jalur normal dan fallback.
- Tombol **Pertanyaan Baru** dan impor `Plus` telah dihapus dari `FaqManager`; form Tambah/Edit FAQ serta `resetForm()` tidak diubah.
- Verifikasi visual melalui browser pada Hero 390 px dan 1280 px, serta login admin 390 px dan 1280 px, memperlihatkan logo proporsional dan tanpa overflow horizontal. Akses anonim ke `/admin/faq` tetap diarahkan ke login (307).
- Lolos: 27 unit test fokus, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm format:check`, `pnpm build`, dan `pnpm preview` + `/api/health` 200.

## 7. Risiko dan Rollback

| Risiko                                           | Mitigasi / rollback                                                                                                                            |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Aset logo terlalu ramai pada ukuran kecil        | Uji 24–32 px; bila detail tidak terbaca, tetap gunakan berkas yang sama tetapi turunkan padding/container, bukan membuat sistem varian upload. |
| Logo Branding eksternal tidak didukung optimizer | Pertahankan fallback `<img>` yang sudah ada pada `BrandLogo`; Hero mengikuti resolver yang sama.                                               |
| Perubahan Hero mengubah LCP                      | Gunakan satu gambar `priority` dengan dimensi eksplisit; jangan menambah request gambar lain atau JavaScript klien.                            |
| Perubahan logo default tidak sesuai              | Rollback cukup dengan mengembalikan referensi fallback ke `baren-mark.svg`; data Branding CMS tidak disentuh.                                  |
