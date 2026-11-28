# Portfolio Website — Muhammad Adian Ramadhan

Website portfolio pribadi untuk **Muhammad Adian Ramadhan** (Network Engineer), dibangun sebagai **static website** menggunakan **HTML5, CSS3, Bootstrap 5, dan Vanilla JavaScript**.

Website ini sudah siap langsung di-deploy ke **GitHub Pages** tanpa proses build (`npm run build`), karena seluruh aset menggunakan path relatif (`assets/...`) dan library eksternal dimuat melalui CDN.

---

## Teknologi yang Digunakan

- **HTML5** — Struktur halaman (`index.html`)
- **CSS3** — Custom styling, mode gelap/terang (`dark-mode`), dan animasi (`assets/css/main.css`)
- **Vanilla JavaScript** — Interaktivitas, modal skill, overlay detail proyek/sertifikat, viewer CV, toggle bahasa (`ID` / `IN`), dan toggle tema gelap/terang (`assets/js/main.js`)
- **Vendor Libraries (via CDN):**
  - Bootstrap 5.3.3 & Bootstrap Icons 1.11.3
  - AOS (Animate On Scroll) 2.3.4
  - GLightbox
  - Isotope Layout 3.0.6
  - Swiper 11
  - Google Fonts (Roboto, Noto Sans, Questrial)

---

## Struktur Folder Proyek

```text
portfolio-adian/
├── .nojekyll                  # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── index.html                 # Halaman utama website
├── README.md                  # Dokumentasi & panduan deployment GitHub Pages
└── assets/
    ├── css/
    │   └── main.css           # Stylesheet utama
    ├── js/
    │   └── main.js            # Script interaktif & translasi
    ├── cv/
    │   └── CV-Muhammad-Adian-Ramadhan.pdf  # File CV untuk diunduh
    └── img/
        ├── signature.png      # Tanda tangan transparan
        ├── profile/           # Foto profil
        └── portfolio/         # Gambar proyek & sertifikat
```

---

## Panduan Deployment ke GitHub Pages

### Bagian yang Perlu Disesuaikan
- **`<username>`**: Ganti dengan username akun GitHub Anda (contoh: `adianramadhan`).
- **`<nama-repository>`**: Ganti dengan nama repository GitHub yang Anda buat (contoh: `portfolio-adian` atau `<username>.github.io`).
- **URL Publik Hasil Deployment:**
  - Jika nama repository adalah `<username>.github.io`, website akan beralamat di:  
    `https://<username>.github.io/`
  - Jika nama repository adalah `portfolio-adian` (atau nama lain), website akan beralamat di:  
    `https://<username>.github.io/portfolio-adian/`

> **Catatan:** Semua path di proyek ini menggunakan path relatif (`assets/...`), sehingga tidak ada konfigurasi `base` path yang perlu diubah baik untuk URL root maupun subpath repository.

---

### Cara 1: Upload Langsung via Browser (Paling Mudah, Tanpa Git CLI)

1. **Login ke GitHub** di https://github.com.
2. Klik tombol **+** di pojok kanan atas → pilih **New repository**.
3. Isi detail repository:
   - **Repository name**: misalnya `portfolio-adian` (atau `<username>.github.io`).
   - **Visibility**: pilih **Public** *(wajib Public untuk GitHub Pages gratis)*.
   - Jangan centang *Add a README file* agar tidak bentrok saat upload.
   - Klik **Create repository**.
4. Di halaman repository baru, klik link **uploading an existing file**.
5. Buka folder proyek `portfolio-adian` di komputer Anda, pilih **semua file dan folder** (`index.html`, `.nojekyll`, `README.md`, dan folder `assets/`), lalu **drag & drop** ke area upload GitHub.
   - *Tips:* Jika file `.nojekyll` tidak terlihat di File Explorer Windows, aktifkan **View → Show → Hidden items**.
6. Tunggu semua file selesai terunggah, lalu di bagian **Commit changes** klik **Commit changes**.
7. Aktifkan **GitHub Pages**:
   - Buka tab **Settings** pada repository Anda.
   - Di menu sebelah kiri, pilih **Pages**.
   - Pada bagian **Build and deployment**:
     - **Source**: pilih **Deploy from a branch**.
     - **Branch**: pilih **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
8. Tunggu **1–3 menit**, lalu refresh halaman **Settings → Pages**. Link publik website Anda akan muncul di bagian atas:
   `Your site is live at https://<username>.github.io/<nama-repository>/`

---

### Cara 2: Upload Menggunakan Git CLI (Terminal / PowerShell)

Pastikan Git sudah terinstal di komputer Anda.

1. Buat repository baru yang kosong di GitHub (Public, tanpa README awal), lalu salin URL repository-nya (misal: `https://github.com/<username>/<nama-repository>.git`).
2. Buka PowerShell/Terminal di dalam folder `portfolio-adian`, lalu jalankan perintah berikut satu per satu:

```bash
git init
git add .
git commit -m "Initial commit: Portfolio website ready for GitHub Pages"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repository>.git
git push -u origin main
```

3. Buka repository Anda di GitHub → **Settings** → **Pages**.
4. Pada **Source** pilih **Deploy from a branch**, pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Tunggu 1–3 menit hingga muncul link publik website Anda.

---

## Catatan Tambahan (Opsional)

- **Form Kontak:** Di `index.html` bagian Contact Form terdapat `<input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />` (layanan Web3Forms). Jika ingin form kontak langsung mengirim email masuk ke inbox Anda saat sudah online, daftar gratis di https://web3forms.com/ lalu ganti `YOUR_ACCESS_KEY_HERE` dengan access key Anda.

---

## Menjalankan Secara Lokal

Karena ini adalah static website, Anda dapat menjalankannya secara lokal menggunakan:

```bash
# Opsi 1: Node.js
npx serve -l 8080 .

# Opsi 2: Python
python -m http.server 8080
```

Lalu buka `http://localhost:8080/` di browser.
