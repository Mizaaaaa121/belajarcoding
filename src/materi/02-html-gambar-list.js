/**
 * Bab 02: HTML Gambar & Daftar
 * 3 tahapan santai: <ul>, <ol>, dan <img> dengan data-URI SVG lokal.
 */

const KOPI_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90' viewBox='0 0 120 90'%3E%3Crect width='120' height='90' rx='8' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M36 38h34v22a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14V38z' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M70 43h8a7 7 0 0 1 0 14h-8' fill='none' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M46 26c0-5 5-5 5-10M57 26c0-5 5-5 5-10' fill='none' stroke='%23D96B43' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E";

export default {
  id: 'html-gambar-list',
  order: 2,
  track: 'html',
  trackOrder: 2,
  trackLabel: 'HTML 2',
  title: 'HTML Gambar & Daftar',
  subtitle: 'Bikin daftar belanja, langkah seduh kopi yang urut, sampai pasang gambar menu yang ramah pembaca.',
  badge: 'Pemula Santai',
  estimatedTime: '± 10 Menit',
  xpReward: 90,
  tagLabel: 'BAB 02',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'tahap-1-daftar-belanja',
      title: '1. Daftar Belanja Warung (<ul> & <li>)',
      shortLabel: 'Daftar Acak',
      explanation: `
        <p>Kalau mau menulis daftar yang urutannya nggak terlalu penting—misalnya daftar belanjaan—kita pakai <code>&lt;ul&gt;</code> (<em>unordered list</em>).</p>
        <p class="mt-2">Setiap barang di dalamnya dibungkus pakai tag <code>&lt;li&gt;...&lt;/li&gt;</code>.</p>
      `,
      task: 'Buat 1 daftar <ul> berisi minimal 3 barang belanjaan warung kopi menggunakan tag <li>.',
      hint: 'Contoh: <ul><li>Biji kopi</li><li>Susu segar</li><li>Gula aren</li></ul>',
      quickTags: ['<ul></ul>', '<li></li>'],
      starterCode: `<h3>Belanjaan Sore</h3>
<!-- Tambahkan <ul> dengan minimal 3 <li> di bawah sini -->
<ul>
  <li>Biji kopi</li>
</ul>`,
      validate(code, doc) {
        const ul = doc.querySelector('ul');
        if (!ul) {
          return {
            ok: false,
            message: 'Tag <ul> belum ketemu nih. Bungkus daftarnya pakai <ul>...</ul> ya.',
          };
        }

        const items = Array.from(ul.querySelectorAll('li')).filter(
          (li) => li.textContent.replace(/\s+/g, ' ').trim().length > 0
        );

        if (items.length < 3) {
          return {
            ok: false,
            message: `Baru ada ${items.length} barang di dalam <ul>. Tambahkan minimal 3 tag <li> yang ada isinya.`,
          };
        }

        return {
          ok: true,
          message: 'Rapi! Daftar belanjaan warungnya sudah lengkap dengan poin-poin.',
        };
      },
    },
    {
      id: 'tahap-2-langkah-seduh',
      title: '2. Urutan Langkah Seduh Kopi (<ol> & <li>)',
      shortLabel: 'Daftar Urut',
      explanation: `
        <p>Beda sama daftar belanja, resep atau cara menyeduh kopi harus berurutan. Untuk itu kita pakai <code>&lt;ol&gt;</code> (<em>ordered list</em>) biar otomatis muncul nomor 1, 2, 3.</p>
        <p class="mt-2">Isinya tetap pakai tag <code>&lt;li&gt;...&lt;/li&gt;</code> ya.</p>
      `,
      task: 'Buat 1 daftar berurutan <ol> berisi minimal 3 langkah menyeduh kopi menggunakan <li>.',
      hint: 'Contoh: <ol><li>Panaskan air</li><li>Tuang ke bubuk kopi</li><li>Aduk pelan</li></ol>',
      quickTags: ['<ol></ol>', '<li></li>'],
      starterCode: `<h3>Cara Seduh Kopi</h3>
<!-- Buat <ol> dengan minimal 3 langkah <li> -->
`,
      validate(code, doc) {
        const ol = doc.querySelector('ol');
        if (!ol) {
          return {
            ok: false,
            message: 'Tag <ol> belum ada nih. Pakai <ol>...</ol> supaya langkahnya bernomor.',
          };
        }

        const steps = Array.from(ol.querySelectorAll('li')).filter(
          (li) => li.textContent.replace(/\s+/g, ' ').trim().length > 0
        );

        if (steps.length < 3) {
          return {
            ok: false,
            message: `Baru ada ${steps.length} langkah di dalam <ol>. Isi minimal 3 langkah <li> ya.`,
          };
        }

        return {
          ok: true,
          message: 'Mantap! Langkah seduh kopinya sudah urut dari awal sampai siap minum.',
        };
      },
    },
    {
      id: 'tahap-3-gambar-menu',
      title: '3. Gambar Menu & Teks Alternatif (<img>)',
      shortLabel: 'Gambar & Alt',
      explanation: `
        <p>Untuk menampilkan gambar, kita pakai tag <code>&lt;img&gt;</code>. Tag ini nggak punya penutup, tapi wajib punya dua atribut penting:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>src="..."</code> untuk alamat gambarnya (di sini kita pakai gambar SVG lokal).</li>
          <li><code>alt="..."</code> untuk deskripsi teks kalau gambar gagal dimuat atau dibaca screen reader.</li>
        </ul>
      `,
      task: 'Tambahkan atribut alt="..." yang bermakna (minimal 4 huruf) pada tag <img> yang sudah disediakan.',
      hint: 'Tambahkan alt="Ilustrasi cangkir kopi hangat" di dalam tag <img>.',
      quickTags: ['alt="Secangkir kopi hangat"'],
      starterCode: `<h3>Menu Andalan</h3>
<img src="${KOPI_SVG_DATA_URI}" />
<p>Kopi Tubruk Hangat</p>`,
      validate(code, doc) {
        const img = doc.querySelector('img');
        if (!img) {
          return {
            ok: false,
            message: 'Tag <img>-nya terhapus nih. Kembalikan tag <img> atau klik Reset Kode.',
          };
        }

        const src = (img.getAttribute('src') || '').trim();
        if (!src) {
          return {
            ok: false,
            message: 'Atribut src="..." pada <img> masih kosong.',
          };
        }

        const alt = (img.getAttribute('alt') || '').replace(/\s+/g, ' ').trim();
        if (alt.length < 4) {
          return {
            ok: false,
            message: 'Tambahkan atribut alt="..." yang menjelaskan gambarnya (minimal 4 huruf).',
          };
        }

        return {
          ok: true,
          message: 'Pas! Gambar menu tampil jelas dan ramah aksesibilitas. Bab 02 tamat!',
        };
      },
    },
  ],
};
