# SiagaLoka – Aplikasi Informasi dan Pemetaan Risiko Bencana Alam di Kabupaten Cilacap

## 1. Nama Produk

**SiagaLoka (Aplikasi Informasi dan Pemetaan Risiko Bencana Alam di Kabupaten Cilacap)**

## 2. Deskripsi Produk

SiagaLoka merupakan aplikasi perangkat bergerak berbasis geospasial yang dikembangkan untuk menyajikan informasi dan pemetaan risiko bencana alam di Kabupaten Cilacap. Aplikasi ini menyediakan informasi mengenai wilayah rawan bencana dan laporan kejadian bencana melalui tampilan peta digital. Selain itu, pengguna dapat menambahkan, melihat, mengubah, dan menghapus laporan kejadian bencana dengan memanfaatkan koordinat GPS perangkat.

Aplikasi ini diharapkan dapat membantu penyajian informasi kebencanaan secara lebih mudah melalui perangkat bergerak.

## 3. Komponen Pembangun Produk

Komponen yang digunakan dalam pengembangan aplikasi SiagaLoka meliputi:

- **React Native (Expo):** Framework untuk membangun aplikasi perangkat bergerak.
- **JavaScript:** Bahasa pemrograman yang digunakan dalam pengembangan aplikasi.
- **React Navigation:** Mengatur navigasi antarhalaman aplikasi.
- **Firebase Authentication:** Mengelola autentikasi dan akun pengguna.
- **Firebase Realtime Database:** Menyimpan dan mengelola data laporan bencana.
- **Leaflet dan React Native WebView:** Menampilkan peta interaktif.
- **GeoJSON:** Menyimpan dan menyajikan data geospasial.
- **Expo Location:** Mengakses koordinat GPS perangkat.
- **Expo Image Picker:** Memilih gambar dari perangkat.

## 4. Sumber Data

Sumber data yang digunakan dalam pengembangan aplikasi SiagaLoka meliputi:

- **OpenStreetMap:** Sebagai penyedia peta dasar.
- **GeoJSON:** Data geospasial yang disimpan dalam folder `src/assets/geo/`.
- **GPS perangkat:** Digunakan untuk memperoleh koordinat lokasi saat pengguna membuat laporan.
- **Firebase Realtime Database:** Sebagai tempat penyimpanan data laporan bencana yang dimasukkan pengguna.
- **Data contoh aplikasi:** Digunakan untuk pengujian fitur dan bukan merupakan data kejadian bencana aktual.

**Catatan:** Data GeoJSON contoh yang tersedia masih berupa geometri perkiraan dan belum dapat dianggap sebagai batas administrasi maupun zona risiko bencana resmi.

## 5. Tangkapan Layar Komponen Penting Produk

Berikut merupakan dokumentasi tampilan beberapa halaman utama aplikasi SiagaLoka.

### 5.1 Halaman Login

![Halaman Login](screenshots/Login.jpeg)

### 5.2 Halaman Beranda

![Halaman Beranda](screenshots/berandaa.jpeg)

### 5.3 Halaman Peta Risiko

![Halaman Peta Risiko](screenshots/peta.jpeg)

### 5.4 Halaman Data Bencana

![Halaman Data Bencana](screenshots/data.jpeg)

### 5.5 Halaman Tambah Laporan

![Halaman Tambah Laporan](screenshots/tambahdata.jpeg)

### 5.6 Halaman Profil

![Halaman Profil](screenshots/profil.jpeg)
