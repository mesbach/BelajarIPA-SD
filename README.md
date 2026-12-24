# Belajar IPA SD – Diorama Interaktif

Web app edukatif IPA/IPAS untuk SD kelas 1–6 dengan diorama SVG interaktif (tanpa peta), bergaya sama seperti PetaNusa.

- Pilih kelas → pilih bab → jelajahi diorama langkah demi langkah → kuis → kumpulkan ⭐.
- Tanpa dependensi/build: buka `index.html` atau jalankan `python3 -m http.server`.

## Struktur
- `js/curriculum.js` – daftar bab per kelas (bab tanpa `diorama` tampil "Segera hadir").
- `js/dioramas.js` – diorama: Siklus Air (K5), Fotosintesis (K4), Rantai Makanan (K5), Tata Surya (K6).
- `js/app.js`, `css/style.css` – UI.

## Menambah diorama
Tambahkan entri di `dioramas.js` (SVG dengan `data-step="n"` + `steps` + `quiz`), lalu isi `diorama: '<id>'` di `curriculum.js`.
