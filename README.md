# Pusat Tuisyen Cemerlang

Laman demonstrasi pusat tuisyen dalam Bahasa Melayu. Reka bentuk dan ayat adalah baharu; rujukan Sinar Mega hanya digunakan untuk memahami jenis program dan aliran maklumat yang lazim bagi pusat tuisyen.

## Cara lihat laman

Buka `index.html` terus dalam pelayar. Semua fail utama berada pada aras yang sama supaya pautan CSS, JavaScript dan imej berfungsi apabila dimuat naik ke GitHub Pages.

## Terbitkan dengan GitHub Pages

1. Muat naik **semua fail** dalam folder ini ke akar repositori.
2. Pergi ke **Settings → Pages**.
3. Pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/(root)`.
5. Simpan dan tunggu proses penerbitan selesai.

GitHub Pages hanya menjalankan `index.html`, `style.css`, `app.js` dan aset statik. Ia tidak menjalankan PHP.

## Maklumat yang perlu ditukar

Cari dan ganti maklumat contoh berikut dalam `index.html`:

- Pusat Tuisyen Cemerlang
- +60 12-345 6789
- hello@example.com
- Alamat pusat anda
- statistik, jadual dan kapasiti kelas
- testimoni contoh

## Aktifkan penghantaran PHP (hosting PHP sahaja)

1. Salin `config.example.php` sebagai `config.php`.
2. Masukkan alamat e-mel penerima sebenar.
3. Dalam `app.js`, tukar `enablePhpForm` kepada `true`.
4. Pastikan fungsi `mail()` tersedia pada pelayan anda.

Jangan commit `config.php` jika fail itu kemudiannya mengandungi maklumat sensitif. Untuk GitHub Pages, kekalkan `enablePhpForm: false`; borang akan berfungsi sebagai demonstrasi pengesahan sahaja.

## Fail

- `index.html` — semua kandungan laman
- `style.css` — reka bentuk responsif
- `app.js` — menu, animasi, penapis jadual, FAQ dan borang
- `hero.png` — visual utama asal
- `404.html` — halaman tidak ditemui
- `submit-enquiry.php` — penghantaran e-mel pilihan untuk hosting PHP
- `config.example.php` — contoh konfigurasi PHP
- `.nojekyll` — memastikan aset statik diterbitkan terus oleh GitHub Pages
