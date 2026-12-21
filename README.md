# SiagaLoka – Aplikasi Informasi dan Pemetaan Risiko Bencana Alam di Kabupaten Cilacap

## Deskripsi produk
Aplikasi mobile untuk melihat zona rawan bencana dan kejadian bencana di Cilacap, serta melaporkan kejadian dengan GPS dan foto.

## Komponen pembangun
React Native (Expo), React Navigation, Firebase Authentication dan Realtime Database, Leaflet (WebView), GeoJSON, expo-location, expo-image-picker.

## Menjalankan
1. `npx create-expo-app@latest SiagaLoka --template blank`, lalu salin isi folder ini ke dalamnya (timpa App.js dan README.md).
2. `npx expo install firebase @react-native-async-storage/async-storage @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack react-native-screens react-native-safe-area-context react-native-webview expo-location expo-image-picker @expo/vector-icons`
3. Di Firebase Console: aktifkan Authentication (Email/Password), buat Realtime Database, tempel `database.rules.json` ke tab Rules.
4. Isi `src/config/firebase.js`.
5. `npx expo start`, buka dengan Expo Go. Peta membutuhkan internet.

## Struktur
`src/`: assets (konstanta, GeoJSON), components, config, navigation, screens, services.

## Sumber data
- Peta dasar: OpenStreetMap.
- `src/assets/geo/*.json`: **DATA CONTOH** berupa kotak perkiraan, bukan batas atau zona risiko resmi.
- Laporan: masukan pengguna (tombol "Muat data contoh" berisi data fiktif).
- Data asli: (isi sumber resmi yang dipakai, misalnya BIG, BPBD Cilacap, atau InaRISK BNPB).

## Mengganti data GeoJSON
Gunakan GeoJSON WGS84 dengan nama file yang sama.
- admin.json, properti: `kecamatan`
- risk.json, properti: `kecamatan`, `jenis` (Banjir, Tanah Longsor, Tsunami, Kekeringan, Lainnya), `risiko` (Rendah, Sedang, Tinggi)

Ejaan nilai harus sama persis dengan `src/assets/constants.js`. Sederhanakan geometri (mapshaper.org) agar peta ringan.

## Tangkapan layar
(Tambahkan: Beranda, Peta, Data, Detail, Tambah Laporan, Profil.)
