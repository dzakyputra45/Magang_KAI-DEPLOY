# Server testing di Vercel

Branch `testing-vercel` menjalankan web dan API dalam satu project Vercel, tanpa laptop siapa pun.
Alamat: https://magang-kai-deploy-eta.vercel.app

Situs `ppjtracking.daop6.id` dan branch `main` tidak terpengaruh.

## Menyiapkan (sekali saja)

1. **Database.** Buat cluster gratis di tidbcloud.com (Starter, region Singapore), lalu buat database `ppj_kai`.
   Alamat koneksinya berbentuk:
   `mysql://USER:PASSWORD@HOST:4000/ppj_kai?sslaccept=strict`
2. **Project Vercel.** Import repo ini. Root Directory harus folder paling atas dan Framework Preset **Services**
   (bukan `ppj-kai-frontend`/Next.js: itu hanya membangun web tanpa API). Production Branch: `testing-vercel`.
3. **Environment Variables** di Vercel:

   | Nama | Isi |
   |---|---|
   | `DATABASE_URL` | alamat koneksi dari langkah 1 |
   | `JWT_SECRET` | teks acak minimal 32 karakter |
   | `SEED_PASSWORD` | password semua akun uji, minimal 10 karakter |

Setiap deploy menjalankan migrasi yang belum ada, mengisi kategori temuan, dan membuat akun uji bila belum ada.
Mengganti `SEED_PASSWORD` kemudian tidak mengubah password akun yang sudah dibuat.

## Akun uji

`ADMIN-001`, `QC-A001`, `QC-B001`, `QC-C001`, `KUPT-001`, `KAI-1234` (petugas). Semua memakai `SEED_PASSWORD`.

Untuk menguji dari luar jalur, nyalakan **Bypass Mode** di halaman inspeksi. Untuk mematikannya, isi
`TRACKING_BYPASS_ENABLED=false` dan `NEXT_PUBLIC_TRACKING_BYPASS_ENABLED=false`, lalu deploy ulang.

## APK testing

Isi `ppj-kai-mobile/testing-url.txt` dengan alamat Vercel, lalu push. GitHub Actions membuat APK
"PPJ KAI Testing" (terpisah dari aplikasi asli); unduh dari halaman run "APK testing", bagian Artifacts.

## Beda dengan server biasa

- Tugas terlewat ditandai saat ada permintaan ke API (paling sering sekali semenit), bukan oleh timer 5 menit.
- Batas login dihitung per instance Vercel, jadi lebih longgar daripada di satu server.
- Foto dikecilkan ke sisi terpanjang 1600 piksel; foto login dan Excel maksimal 4 MB (batas Vercel 4,5 MB).
