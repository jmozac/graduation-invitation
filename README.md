# Undangan Wisuda — Jurusan Gizi Kemenkes Poltekkes Ternate

Undangan wisuda digital bergaya modern editorial untuk lulusan **Diploma III Gizi (A.Md.Gz) — Predikat Cumlaude**, **Kemenkes Poltekkes Ternate**.

## Fitur Utama

- **Sampul Undangan Interaktif** dengan potret kelulusan dan sapaan tamu personal melalui parameter URL `?to=<slug>` (terhubung dengan `config/guests.json`).
- **Identitas & Filosofi Ilmu Gizi** bertema *Botanical Clinical Luxury* yang terinspirasi dari warna Kemenkes Poltekkes Ternate serta filosofi *Tri Guna Gizi Seimbang* (Zat Tenaga, Zat Pembangun, Zat Pengatur).
- **Jejak Perjalanan Akademik** mahasiswa Diploma III Gizi dari dasar keilmuan, laboratorium dietetik, PKL (Gizi Klinik, MSPM, Gizi Masyarakat), hingga Yudisium & Wisuda.
- **Detail Acara, Hitung Mundur & Aksi Cepat** (Google Maps, konfirmasi kehadiran WhatsApp, ucapan, dan efek selebrasi).
- **Galeri Momen & Lightbox** menampilkan seluruh dokumentasi foto di `assets/images/` dengan tampilan layar penuh.
- **Musik Latar (`assets/musik.mp3`)** dengan tombol putar/jeda mengambang serta dukungan font lokal offline (`assets/fonts/`).

## Cara Menjalankan

```bash
npx http-server -p 8080
```

Lalu buka di browser:

```text
http://localhost:8080/index.html?to=zit
```
