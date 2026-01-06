# Undangan Pernikahan — Arifuddin & Fifin (Static Website)

Ini paket situs undangan single-page (HTML/CSS/JS). Sesuaikan placeholder sebelum mempublikasikan:
- RSVP email sudah diisi: aimmulhafidz06@gmail.com
- Nomor RSVP (NOMOR_RSVP) dan detail rekening masih berupa placeholder — ganti di `index.html`.
- Lokasi "Rilex" masih berupa teks; jika ingin alamat lengkap atau titik koordinat, ganti di bagian acara.

File:
- index.html
- styles.css
- script.js
- netlify.toml (opsional)

Cara membuat ZIP (di komputer Anda)
- macOS / Linux:
  1. Kumpulkan semua file di satu folder (mis. `wedding-invite`).
  2. Buka Terminal di folder tersebut, jalankan:
     ```
     zip -r wedding-invite.zip *
     ```
- Windows:
  1. Kumpulkan semua file dalam satu folder (mis. `wedding-invite`).
  2. Pilih semua file/folder > klik kanan > Send to > Compressed (zipped) folder.

Panduan publish ke Netlify (2 cara mudah)

A. Drag & Drop (paling cepat)
1. Buka https://app.netlify.com/drop
2. Seret folder yang berisi file `index.html`, `styles.css`, `script.js` ke area drop.
3. Netlify akan membuat situs dan memberi URL sementara. Selesai.

B. Deploy via GitHub (rekomendasi untuk update mudah)
1. Buat repo baru di GitHub (mis. `wedding-invite`), lalu commit dan push file-file di paket.
2. Daftar/masuk ke Netlify -> New site -> Import from Git -> pilih GitHub -> berikan akses.
3. Pilih repo `wedding-invite`.
4. Build command: (kosong)
   Publish directory: `/` atau `.` (root)
5. Klik Deploy site.

Hal yang mungkin ingin Anda lakukan setelah deploy:
- Ganti domain Netlify dengan custom domain (mis. domain keluarga) di Site settings > Domain management.
- Update placeholder nomor rekening / alamat Rilex: edit file `index.html` lalu redeploy (upload baru atau push ke GitHub).

Butuh saya buatkan:
- ZIP file siap unduh (saya tidak bisa mengunggah file untuk Anda dari sini, tetapi saya bisa bantu menyiapkan repository GitHub dengan file-file ini jika Anda mau — beri tahu nama repo & apakah ingin saya buat commit message default).
- Embed peta yang lebih rapi (butuh alamat lengkap atau koordinat) atau menambahkan formulir RSVP yang menyimpan data (butuh backend / Google Forms).

Silakan periksa dan beri tahu bila mau saya perbarui placeholder NOMOR_RSVP atau REKENING sebelum Anda membagikan link publik.