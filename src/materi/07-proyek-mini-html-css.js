/**
 * Bab 07: Proyek Mini — Halaman Katalog & Catatan Kedai Mini
 * Menggabungkan fondasi BAB 01–BAB 06: semantik, gambar+alt, tabel, form, CSS variabel, Flexbox & Grid.
 */

const KOPI_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60' viewBox='0 0 80 60'%3E%3Crect width='80' height='60' rx='6' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='2'/%3E%3Crect x='22' y='20' width='28' height='22' rx='4' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='2'/%3E%3C/svg%3E";

function normalizeCss(doc) {
  const styleEls = Array.from(doc.querySelectorAll('style'));
  return styleEls
    .map((el) => el.textContent || '')
    .join(' ')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export default {
  id: 'proyek-mini-html-css',
  order: 7,
  track: 'html-css',
  trackOrder: 5,
  trackLabel: 'HTML + CSS',
  title: 'Proyek Mini: Katalog & Catatan Kedai',
  subtitle: 'Gabungkan semua fondasi HTML & CSS dari Bab 01–06 menjadi satu halaman kedai mini yang utuh.',
  badge: 'Proyek Mini',
  estimatedTime: '± 20 Menit',
  xpReward: 150,
  tagLabel: 'BAB 07',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'tahap-1-kerangka-navigasi',
      title: '1. Kerangka Semantik & Baris Navigasi',
      shortLabel: 'Kerangka & Nav',
      explanation: `
        <p>Mulai proyek mini dengan menyusun kerangka semantik lengkap: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, dan <code>&lt;footer&gt;</code>.</p>
        <p class="mt-2">Atur baris navigasinya pakai <code>display: flex;</code>, <code>gap</code>, serta warna dengan selektor <code>class</code> atau <code>id</code>.</p>
      `,
      task: 'Lengkapi kerangka <header>, <nav>, <main>, <footer> serta aturan CSS untuk .nav-kedai dengan display: flex, gap, dan color/background.',
      hint: 'Tambahkan display: flex; gap: 12px; background: #3A6B5C; color: #FAF7F2; pada .nav-kedai, lalu isi <footer>.',
      quickTags: ['display: flex;', 'gap: 12px;', '<footer></footer>'],
      starterCode: `<style>
  .nav-kedai {
    padding: 10px 14px;
    /* Tambahkan display: flex, gap, color, dan background */
    
  }
</style>

<header>
  <h1>Kedai Nyantui</h1>
  <nav class="nav-kedai">
    <a href="#menu">Menu</a>
    <a href="#pesan">Pesan</a>
  </nav>
</header>
<main>
  <p>Selamat datang di kedai sore.</p>
</main>
<!-- Tambahkan <footer> di bawah sini -->
`,
      validate(code, doc) {
        const header = doc.querySelector('header');
        const nav = doc.querySelector('nav');
        const main = doc.querySelector('main');
        const footer = doc.querySelector('footer');

        if (!header || !nav || !main || !footer || !footer.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Pastikan <header>, <nav>, <main>, dan <footer> semuanya ada dan terisi.',
          };
        }

        const css = normalizeCss(doc);
        if (!/[.#][a-z0-9_-]+/i.test(css) || !/(color|background)\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Atur warna/latar pada selektor .nav-kedai di dalam <style>.',
          };
        }
        if (!/display\s*:\s*flex\b/.test(css) || !/gap\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan display: flex; dan gap: ...; pada .nav-kedai.',
          };
        }

        return {
          ok: true,
          message: 'Mantap! Kerangka semantik dan navigasi kedai sudah berdiri rapi.',
        };
      },
    },
    {
      id: 'tahap-2-rak-grid-tabel',
      title: '2. Rak Menu Grid & Tabel Harga',
      shortLabel: 'Grid & Tabel',
      explanation: `
        <p>Sekarang tampilkan minimal 2 kartu menu bergambar (<code>&lt;img alt="..."&gt;</code>) di dalam wadah <code>display: grid</code>, lengkap dengan tabel harga (<code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>) dan token <code>var(--...)</code>.</p>
      `,
      task: 'Lengkapi .rak-menu dengan display: grid, grid-template-columns, gap, dan var(--...), serta pastikan ada minimal 2 <img> dengan alt terisi dan <table> berisi <thead> + <tbody>.',
      hint: 'Tambahkan display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--jarak); pada .rak-menu dan isi alt="..." pada kedua <img>.',
      quickTags: ['display: grid;', 'grid-template-columns: repeat(2, 1fr);', 'gap: var(--jarak);', 'alt="Menu kedai"'],
      starterCode: `<style>
  :root {
    --jarak: 12px;
    --kertas: #F3EFE6;
  }
  .rak-menu {
    background: var(--kertas);
    padding: 12px;
    /* Tambahkan display: grid, grid-template-columns, dan gap pakai var(--jarak) */
    
  }
  .kartu-menu {
    background: #FFFFFF;
    padding: 10px;
    border: 1.5px solid #1E1E1C;
  }
</style>

<section class="rak-menu">
  <article class="kartu-menu">
    <img src="${KOPI_SVG}" />
    <h4>Kopi Susu</h4>
  </article>
  <article class="kartu-menu">
    <img src="${KOPI_SVG}" />
    <h4>Matcha Hangat</h4>
  </article>
</section>

<table>
  <thead>
    <tr><th>Menu</th><th>Harga</th></tr>
  </thead>
  <tbody>
    <tr><td>Kopi Susu</td><td>Rp 15.000</td></tr>
  </tbody>
</table>`,
      validate(code, doc) {
        const imgs = Array.from(doc.querySelectorAll('img')).filter(
          (img) => (img.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().length >= 3
        );
        if (imgs.length < 2) {
          return {
            ok: false,
            message: 'Pastikan minimal 2 gambar <img> memiliki atribut alt="..." yang bermakna.',
          };
        }

        const table = doc.querySelector('table');
        if (!table || !table.querySelector('thead') || !table.querySelector('tbody')) {
          return {
            ok: false,
            message: 'Pastikan <table> memiliki <thead> dan <tbody>.',
          };
        }

        const css = normalizeCss(doc);
        if (!/display\s*:\s*grid\b/.test(css) || !/grid-template-columns\s*:/.test(css) || !/gap\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Lengkapi .rak-menu dengan display: grid, grid-template-columns, dan gap.',
          };
        }
        if (!/var\(\s*--[a-z0-9_-]+/.test(css)) {
          return {
            ok: false,
            message: 'Gunakan minimal satu token var(--...) di dalam CSS.',
          };
        }

        return {
          ok: true,
          message: 'Sip! Rak menu Grid, gambar ber-alt, dan tabel harga sudah lengkap.',
        };
      },
    },
    {
      id: 'tahap-3-form-responsif',
      title: '3. Formulir Pesanan & Responsivitas',
      shortLabel: 'Form Responsif',
      explanation: `
        <p>Terakhir, buat formulir pesanan yang nyaman dipakai: pasangkan <code>&lt;label for="..."&gt;</code> dengan <code>&lt;input id="..."&gt;</code>/<code>&lt;textarea&gt;</code> dan tombol kirim.</p>
        <p class="mt-2">Bungkus dengan <code>padding</code>, <code>margin</code>, <code>border-radius</code>, serta <code>gap</code> + <code>flex-wrap: wrap</code> (atau <code>repeat(..., minmax(...))</code>).</p>
      `,
      task: 'Lengkapi .form-kedai dengan padding, margin, border-radius, gap, dan flex-wrap: wrap (atau repeat(..., minmax(...))), serta pastikan <label for="pemesan"> terhubung ke <input id="pemesan"> + <button>.',
      hint: 'Tambahkan flex-wrap: wrap; gap: 10px; padding: 14px; margin-top: 8px; border-radius: 10px; pada .form-kedai.',
      quickTags: ['flex-wrap: wrap;', 'gap: 10px;', 'padding: 14px;', 'border-radius: 10px;'],
      starterCode: `<style>
  .form-kedai {
    display: flex;
    border: 1.5px solid #1E1E1C;
    background: #FAF7F2;
    /* Tambahkan padding, margin, border-radius, gap, dan flex-wrap: wrap */
    
  }
</style>

<form class="form-kedai">
  <label for="pemesan">Nama</label>
  <input id="pemesan" type="text" placeholder="Raka" />
  <button type="submit">Kirim</button>
</form>`,
      validate(code, doc) {
        const form = doc.querySelector('form');
        const label = form?.querySelector('label[for]');
        const forVal = (label?.getAttribute('for') || '').trim();
        const control = forVal ? form?.querySelector(`#${CSS.escape(forVal)}`) : null;
        const btn = form?.querySelector('button');

        if (!form || !label || !control || !btn) {
          return {
            ok: false,
            message: 'Pastikan <form> memiliki <label for="..."> yang cocok dengan id input/textarea serta <button>.',
          };
        }

        const css = normalizeCss(doc);
        const hasBox =
          /padding\s*:/.test(css) &&
          /margin(?:-[a-z]+)?\s*:/.test(css) &&
          /border-radius\s*:/.test(css);
        if (!hasBox) {
          return {
            ok: false,
            message: 'Lengkapi CSS dengan padding, margin, dan border-radius.',
          };
        }

        const hasResponsive =
          /gap\s*:/.test(css) &&
          (/flex-wrap\s*:\s*wrap\b/.test(css) || /repeat\s*\([^)]*minmax\s*\(/.test(css));
        if (!hasResponsive) {
          return {
            ok: false,
            message: 'Tambahkan gap serta flex-wrap: wrap (atau repeat(..., minmax(...))) agar responsif.',
          };
        }

        return {
          ok: true,
          message: 'Selamat! Proyek Mini Bab 07 tuntas dan seluruh kurikulum dasar HTML & CSS selesai.',
        };
      },
    },
  ],
};
