/**
 * Bab 04: HTML Struktur & Semantik
 * Penutup dasar: <header>, <main>, <footer>, <nav>, <section>, <article>.
 */

export default {
  id: 'html-struktur-semantik',
  order: 4,
  track: 'html',
  trackOrder: 4,
  trackLabel: 'HTML 4',
  title: 'HTML Struktur & Semantik',
  subtitle: 'Merapikan kerangka halaman warung kopi biar nggak cuma tumpukan <div>, tapi punya bagian yang jelas.',
  badge: 'Penutup Dasar',
  estimatedTime: '± 12 Menit',
  xpReward: 100,
  tagLabel: 'BAB 04',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'tahap-1-header-main-footer',
      title: '1. Kepala & Tubuh Halaman (<header>, <main>, <footer>)',
      shortLabel: 'Kerangka Utama',
      explanation: `
        <p>Halaman web yang rapi punya tiga bagian utama seperti buku catatan:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;header&gt;</code> untuk kepala halaman (nama warung atau judul).</li>
          <li><code>&lt;main&gt;</code> untuk isi utama yang paling penting.</li>
          <li><code>&lt;footer&gt;</code> untuk kaki halaman (jam buka atau catatan kecil).</li>
        </ul>
      `,
      task: 'Susun kerangka halaman berisi <header>, <main>, dan <footer> yang masing-masing memiliki teks/konten di dalamnya.',
      hint: 'Contoh: <header><h1>Warung Kopi</h1></header><main><p>Menu hari ini</p></main><footer><p>Buka tiap sore</p></footer>',
      quickTags: ['<header></header>', '<main></main>', '<footer></footer>'],
      starterCode: `<header>
  <h1>Warung Kopi Sudut</h1>
</header>
<!-- Tambahkan <main> dan <footer> di bawah sini -->
`,
      validate(code, doc) {
        const header = doc.querySelector('header');
        const main = doc.querySelector('main');
        const footer = doc.querySelector('footer');

        if (!header || !header.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Bagian <header> belum ada atau masih kosong nih.',
          };
        }
        if (!main || !main.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <main>...</main> berisi konten utama halaman.',
          };
        }
        if (!footer || !footer.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <footer>...</footer> di bagian paling bawah.',
          };
        }

        return {
          ok: true,
          message: 'Rapi! Kerangka kepala, isi utama, dan kaki halaman sudah jelas.',
        };
      },
    },
    {
      id: 'tahap-2-nav-section-article',
      title: '2. Bagian & Artikel (<nav>, <section>, <article>)',
      shortLabel: 'Bagian & Artikel',
      explanation: `
        <p>Di dalam kerangka utama, kita bisa mengelompokkan konten lebih rapi lagi:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;nav&gt;</code> untuk menu navigasi/tautan singkat.</li>
          <li><code>&lt;section&gt;</code> untuk mengelompokkan satu bagian topik (misal daftar menu).</li>
          <li><code>&lt;article&gt;</code> untuk satu catatan mandiri (misal info promo sore).</li>
        </ul>
      `,
      task: 'Buat 1 <nav> (berisi minimal 1 <a>), 1 <section> untuk daftar menu, dan 1 <article> untuk catatan promo.',
      hint: 'Contoh: <nav><a href="#menu">Menu</a></nav><section><h2>Daftar Kopi</h2></section><article><h3>Promo Sore</h3></article>',
      quickTags: ['<nav></nav>', '<section></section>', '<article></article>'],
      starterCode: `<nav>
  <a href="#menu">Menu</a>
</nav>
<!-- Tambahkan <section> dan <article> di bawah sini -->
`,
      validate(code, doc) {
        const nav = doc.querySelector('nav');
        const navLink = nav ? nav.querySelector('a') : null;
        const section = doc.querySelector('section');
        const article = doc.querySelector('article');

        if (!nav || !navLink || !navLink.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Pastikan ada <nav> yang berisi minimal satu tautan <a>.',
          };
        }
        if (!section || !section.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <section>...</section> untuk mengelompokkan bagian menu.',
          };
        }
        if (!article || !article.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <article>...</article> untuk catatan promo warung.',
          };
        }

        return {
          ok: true,
          message: 'Sip! Navigasi, bagian menu, dan artikel promo sudah tertata.',
        };
      },
    },
    {
      id: 'tahap-3-rangkuman-mini-halaman',
      title: '3. Rangkuman Mini Halaman Warung Kopi',
      shortLabel: 'Mini Halaman',
      explanation: `
        <p>Sebagai penutup dasar HTML, mari gabungkan semua yang sudah kamu pelajari ke dalam satu halaman mini yang utuh dan semantik.</p>
      `,
      task: 'Lengkapi halaman mini dengan: <header> (berisi <h1>), <main> (berisi daftar <ul>/<ol> atau <table> DAN tombol <button> atau <form>), serta <footer>.',
      hint: 'Isi <main> dengan daftar menu <ul><li>Kopi Susu</li></ul> dan <button>Pesan Sekarang</button>, lalu tutup dengan <footer>.',
      quickTags: ['<ul><li></li></ul>', '<button></button>', '<footer></footer>'],
      starterCode: `<header>
  <h1>Warung Kopi Nyantui</h1>
</header>
<main>
  <!-- Tambahkan daftar (<ul>/<ol>/<table>) dan <button> atau <form> di sini -->
  
</main>
<!-- Jangan lupa <footer> di bawah -->
`,
      validate(code, doc) {
        const header = doc.querySelector('header');
        const h1 = header ? header.querySelector('h1') : null;
        const main = doc.querySelector('main');
        const footer = doc.querySelector('footer');

        if (!header || !h1 || !h1.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Pastikan <header> memiliki judul <h1> yang ada isinya.',
          };
        }
        if (!main) {
          return {
            ok: false,
            message: 'Tag <main> belum ketemu.',
          };
        }

        const hasListOrTable = main.querySelector('ul, ol, table');
        if (!hasListOrTable) {
          return {
            ok: false,
            message: 'Di dalam <main>, tambahkan daftar (<ul>/<ol>) atau tabel (<table>).',
          };
        }

        const hasAction = main.querySelector('button, form');
        if (!hasAction) {
          return {
            ok: false,
            message: 'Di dalam <main>, tambahkan <button> atau <form> untuk aksi pengunjung.',
          };
        }

        if (!footer || !footer.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Lengkapi bagian bawah dengan <footer>...</footer>.',
          };
        }

        return {
          ok: true,
          message: 'Selamat! Kamu sudah menuntaskan seluruh dasar HTML di BSN dengan santai.',
        };
      },
    },
  ],
};
