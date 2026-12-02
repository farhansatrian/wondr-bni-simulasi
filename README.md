# Prototipe Panduan Buka Rekening wondr by BNI (Mode Satpam)

Proyek terpisah (tidak digabung dengan **DigiBranch / ebranch-ist**) yang mensimulasikan alur pembukaan rekening **wondr by BNI** secara interaktif dengan tata letak 3 kolom:

- **Kolom Kiri:** Daftar lengkap 26 layar alur pembukaan rekening (dikelompokkan dalam 5 fase + pencarian cepat & checklist syarat nasabah).
- **Kolom Tengah:** Mockup HP interaktif (bisa langsung di-tap seakan-akan memakai aplikasi wondr asli — lengkap dengan input nomor HP, OTP, simulasi scan e-KTP, simulasi verifikasi wajah, cek syarat password live, carousel 3 produk tabungan, kanvas tanda tangan, kartu debit virtual, dan buat PIN).
- **Kolom Kanan:** Skrip penjelasan ramah untuk satpam, langkah di layar, tips lapangan, serta FAQ yang sering ditanyakan nasabah.

## Menjalankan Prototipe

```bash
npm install
npm run dev
```

Lalu buka URL yang tampil (default: `http://localhost:5175`).

## Folder Aset Gambar (Siap Kirim ke Grup)

- `assets/tampilan-hp-hd/` — **26 gambar portrait beresolusi tinggi HD (`1150×2200` px)** dari setiap layar HP prototipe, tajam dan langsung terbaca jelas di WhatsApp/Telegram.
- `assets/preview-prototype-3kolom.png` — Preview tampilan penuh 3 kolom prototipe.
- `assets/referensi-video/` — 27 tangkapan layar asli (cropped bersih) dari video tutorial resmi BNI YouTube.

Untuk mengekspor ulang seluruh aset HD setelah mengedit tampilan:

```bash
npm run build
npm run export-assets
```
