# Panduan Instalasi & Pemakaian — Bimbel TKA v1.3.0
Satu panduan untuk pemasangan baru, pemakaian harian, dan pembaruan. Ada 3 komponen: **backend** (`Kode.gs` + `appsscript.json`, di Google Apps Script), **frontend** (ZIP `bimbel-tka-frontend.zip`, di GitHub Pages), dan panduan ini.

## 1. Pasang backend (±15 menit)
1. Buka https://script.google.com → **Proyek baru**.
2. Ganti nama `Code.gs` menjadi `Kode`, hapus isinya, tempel seluruh isi `Kode.gs`.
3. **Setelan Proyek** (roda gigi) → centang *Tampilkan berkas manifes appsscript.json* → ganti isi `appsscript.json` dengan berkas yang disediakan.
4. Pilih fungsi `setupAppEnvironment` → **Jalankan** (sekali; aman diulang). Izinkan akses Drive, Sheets, Gmail, dan pemicu.
5. Buka **Log eksekusi**: **catat kata sandi admin** (hanya tampil sekali; nama pengguna `admin`). Hilang? Jalankan `resetAdmin`.
6. **Terapkan → Deployment baru → Aplikasi web** · Jalankan sebagai **Saya** · Akses **Siapa saja** → salin URL berakhiran `/exec`.

Semua rahasia (kunci sesi, sandi admin, token Fonnte, ID spreadsheet) hanya ada di **Script Properties**. Jangan menambah editor proyek sembarangan dan jangan membagikan spreadsheet database.

## 2. Pasang frontend di GitHub Pages
Folder kerja = **`bimbel-tka`** (hasil ekstrak ZIP). Folder inilah yang di-`git init`; `index.html` harus langsung terlihat di dalamnya.
1. Buka `js/config.js`, ganti `GANTI_DENGAN_ID_DEPLOYMENT/exec` dengan URL langkah 1.6.
2. Buat repository **Public** di github.com (jangan centang README).
3. Buka terminal **di dalam folder `bimbel-tka`**, pastikan `index.html` terlihat (`dir`/`ls`), lalu satu per satu:
```
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
Saat diminta kata sandi, tempel **Personal Access Token** (github.com/settings/tokens → classic → centang `repo`). Layar kosong saat mengetik itu normal.
4. Repo → **Settings → Pages** → Branch `main` · `/ (root)` → Save → centang **Enforce HTTPS**. Situs: `https://USERNAME.github.io/NAMA-REPO/`.

## 3. Setelan awal (Admin)
Masuk di tab **Guru** dengan `admin` + sandi dari 1.5.
1. **Branding**: nama bimbel, logo, banner login (alamat gambar `https://…`).
2. **Paket & Soal**: buat paket (Draft) → *Kelola Soal* → tambah soal atau impor → *Pratinjau Pusmendik* (tombol *Tampilan HP* ada di dalamnya) → *Aktifkan*.
3. **Token**: buat token pembelian untuk guru. Guru mendaftar (Daftar Akun Baru → Guru), mendapat Kode Sekolah, lalu siswa mendaftar dengan kode itu.
4. **Tagihan**: isi info rekening, buat tagihan, kirim lewat WhatsApp/Email, lalu *Konfirmasi Lunas & Perpanjang*.
5. **Notifikasi & Data**: tempel token Fonnte, centang saklar WhatsApp/Email, *Kirim Tes*.

## 4. Fitur dan cara pakainya
- **Format soal & kunci**: PG `B` · PGK `A/C` · Benar/Salah `B/S/B` · Isian `jawaban1|jawaban2` · Menjodohkan: opsi `kiri=kanan` per baris (kunci kosong). Rumus: `$\frac{1}{2}$`.
- **Impor soal**: CSV, Excel (`.xlsx`, baris pertama = `tipe, pertanyaan, stimulus, opsi, kunci, pembahasan`, opsi dipisah `|`), atau Word (`.docx`): tiap soal diawali `PG: pertanyaan`, opsi `A. …`, lalu `Kunci: B` dan `Pembahasan: …`, dipisah baris kosong. *Backup/Restore (.json)* ada di halaman yang sama.
- **Video**: tempel alamat YouTube Unlisted; tampil di menu Video untuk semua peran.
- **Analisa Murid** (Guru/Admin): ringkasan nilai otomatis, catatan, lalu *Cetak / Simpan PDF*.
- **Notifikasi**: pesan masuk antrean, dikirim pemicu tiap menit (maks. 10 pesan/menit, jeda acak 2–5 detik). Otomatis: guru baru, tagihan terbit, lunas, masa aktif H-7, tagihan H-3/H-0. *Blast* ke guru memakai {nama} dan {sekolah}. Pemicu memakai kuota harian Google (akun gratis ±90 menit/hari).
- **Kontak (CRM)**: tag otomatis (Aktif/Segera Habis/Expired/Tagihan), validasi nomor WA, deteksi nomor ganda, jumlah pesan terkirim, dan **opt-out** (menghentikan blast dan pengingat; pesan tagihan tetap terkirim).
- **Pengguna**: suspend/aktifkan guru, nonaktifkan siswa, reset kata sandi (sandi sementara acak, tampil sekali).
- **Migrasi** (Notifikasi & Data): tempel alamat spreadsheet app lama (akun Google sama) → *Pindai* → *Jalankan Import*. Aman diulang, tidak menimpa. Kata sandi lama hanya berfungsi bila berformat `salt$hash`; bila tidak, reset lewat menu Pengguna.
- **Soal diubah langsung di Sheets**: jalankan `bersihkanCache` (atau tunggu ≤ 1 jam).
- **Pasang di HP (PWA)**: Chrome HP → menu ⋮ → *Pasang aplikasi*.

## 5. Memperbarui ke versi baru
1. Tempel ulang seluruh `Kode.gs` → jalankan `setupAppEnvironment` sekali lagi → **Kelola deployment → ✏️ → Versi baru → Terapkan**.
2. Ganti isi folder `bimbel-tka` dengan ZIP baru, **pertahankan `js/config.js` Anda**, lalu `git add .` → `git commit -m "Pembaruan"` → `git push` → Ctrl+Shift+R.

## 6. Masalah umum
- *Konfigurasi belum lengkap*: `js/config.js` belum diisi.
- *404 di Pages*: `index.html` tidak di root repo → push ulang dari folder `bimbel-tka`.
- *Gagal terhubung / bukan JSON*: akses deployment bukan "Siapa saja" atau belum Versi baru.
- *Pesan WA tidak terkirim*: cek token Fonnte, perangkat Fonnte tersambung, dan kolom Catatan di tabel Antrean.
