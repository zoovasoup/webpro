# BAB 6 — React Dasar

**Topik:** CTF Writeups Tracker
**Entitas:** Writeup
**Nama project:** `ctf-writeups-frontend`
**Repo:** https://github.com/zoovasoup/webpro
**Stack:** React 19 + Vite 8 (JavaScript, plain CSS)

Aplikasi ini mencatat writeup CTF: judul, platform, tingkat kesulitan, tanggal, status, dan catatan. Data awal berisi empat writeup contoh: BoardLight, Papercut, Web Recon 101, dan Sau.

## Menjalankan

```bash
npm install
npm run dev
```

Dev server berjalan di **http://localhost:5173/**. Buka `/tracker.html` untuk aplikasi tracker.

![npm run dev di localhost:5173](../screenshots/w06/00-dev-server.png)

## Tampilan awal

Empat writeup awal tampil sebagai kartu. Panel `stats` menghitung total, solved, in progress, dan jumlah platform secara langsung.

![Tampilan awal aplikasi](../screenshots/w06/01-app.png)

## Form controlled

Form diisi dengan judul, platform, kesulitan, tanggal, status, dan catatan. Tombol `Tambah` nonaktif selama judul kosong.

![Form terisi](../screenshots/w06/02-form.png)

## Setelah menambah data

Menekan `Tambah` menambahkan `Sequel` ke awal daftar. Total berubah dari 4 menjadi 5, solved dari 3 menjadi 4. Form kembali kosong.

![Setelah menambah writeup](../screenshots/w06/03-after-add.png)

## Filter

Filter platform `FlagYard` menyisakan satu entri. Hitungan menunjukkan `1 / 5` dan tombol `Reset` muncul.

![Filter platform FlagYard](../screenshots/w06/04-filtered.png)

## Empty state

Setelah semua entri dihapus, daftar menampilkan **"Belum ada data writeup"** dan panel stats kembali ke 0.

![Empty state](../screenshots/w06/05-empty.png)

## Mobile

Layout tetap satu kolom pada 390px: header, stats, form, lalu daftar.

![Tampilan mobile](../screenshots/w06/06-mobile.png)

## Halaman penuh

![Halaman penuh](../screenshots/w06/07-full.png)

## Pemetaan ke instruksi

| Instruksi | Implementasi |
|---|---|
| Topik dan entitas | CTF writeups tracker, entitas `Writeup` |
| React + Vite di 5173 | `npm run dev`, screenshot `00-dev-server.png` |
| GitHub + minimal 2 commit | Riwayat commit di repo |
| Minimal 5 komponen | `AppHeader`, `StatsPanel`, `WriteupForm`, `FilterBar`, `WriteupList`, `WriteupCard`, `EmptyState` (7) |
| State array di `App.jsx` | `useState(initialWriteups)` |
| `.map()` + key unik | `WriteupList.jsx`, `key={writeup.id}` |
| Form controlled + tombol Tambah | `WriteupForm.jsx` |
| Conditional "Belum ada data writeup" | `EmptyState.jsx` |

Fitur tambahan: filter platform/kesulitan, reset filter, hapus entri, dan ringkasan stats.

## Struktur komponen

- `AppHeader` — avatar, judul, lead, tombol `Tambah writeup`, jumlah tercatat.
- `StatsPanel` — total, solved, in progress, platforms.
- `WriteupForm` — controlled form; `onAdd` ke App.
- `FilterBar` — controlled filter platform/kesulitan; `onReset`.
- `WriteupList` — render `.map()` + `WriteupCard`; memilih `EmptyState` saat kosong.
- `WriteupCard` — satu writeup: judul, meta, status, catatan, hapus.
- `EmptyState` — pesan kosong atau pesan filter tidak cocok.

## Catatan

Data masih in-memory; refresh mengembalikan empat entri awal. Backend/API akan disambungkan pada Pekan 11. Portofolio statis sebelumnya diarsipkan di branch Git `legacy`.