# Kopi Sidikalang — Static Website Scaffold

Ini scaffold sederhana untuk website _Kopi Sidikalang Premium_. Termasuk halaman publik (`index.html`) dan halaman admin ringan (`admin.html`) yang menyimpan produk ke `localStorage`.


Cara pakai (lokal, dengan server Node):

1. Pastikan Node.js terpasang.
2. Buka terminal di folder project (`c:\Users\OSTWALD PADANG\Downloads\KOPI`).
3. Install dependensi dan jalankan server:

```bash
npm install
npm start
```

4. Buka browser ke `http://localhost:3000` untuk melihat situs.
5. Untuk menambah produk, buka `http://localhost:3000/admin.html`, isi formulir, upload gambar/video, lalu tekan "Simpan Produk". Media akan disimpan di folder `uploads/` dan data produk di `products.json`.

Catatan:
- Server sederhana memakai Express + Multer. Untuk produksi, gunakan validasi, autentikasi, dan storage cloud (S3) untuk file.
- Nomor WhatsApp: 085283150802 (link https://wa.me/6285283150802).
- Email kontak: tirtanala.unejtambang2@gmail.com

Deploy:
- Untuk deployment, gunakan VPS atau platform yang mendukung Node.js. Pastikan folder `uploads/` dapat ditulis oleh server.

