/**
 * Bab 05: CSS Dasar & Penghubung Selektor
 * 3 tahapan: selektor + warna, tipografi & posisi teks, dan kartu catatan dengan var(--*).
 */

function normalizeCss(doc) {
  const styleEls = Array.from(doc.querySelectorAll('style'));
  return styleEls
    .map((el) => el.textContent || '')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export default {
  id: 'css-dasar',
  order: 5,
  track: 'css',
  trackOrder: 1,
  trackLabel: 'CSS 1',
  title: 'CSS Dasar & Penghubung Selektor',
  subtitle: 'Sambungkan HTML ke aturan CSS: atur warna, tipografi, posisi teks, hingga kartu catatan bertoken variabel.',
  badge: 'Fondasi Gaya',
  estimatedTime: '± 15 Menit',
  xpReward: 110,
  tagLabel: 'BAB 01',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'tahap-1-selektor-warna',
      title: '1. Selektor (class / id) & Warna',
      shortLabel: 'Selektor & Warna',
      explanation: `
        <p>Di HTML, kita menandai elemen pakai <code>class="..."</code> atau <code>id="..."</code>. Lalu di dalam blok <code>&lt;style&gt;...&lt;/style&gt;</code>, kita memanggilnya pakai titik (<code>.nama</code>) atau pagar (<code>#nama</code>).</p>
        <p class="mt-2">Gunakan <code>color</code> untuk warna huruf dan <code>background</code> (atau <code>background-color</code>) untuk warna latarnya.</p>
      `,
      task: 'Di dalam <style>, buat aturan untuk .sapaan (atau #sapaan) yang mengatur color dan background / background-color.',
      hint: 'Contoh: .sapaan { color: #FAF7F2; background-color: #3A6B5C; padding: 10px; }',
      quickTags: ['.sapaan {\n  color: #FAF7F2;\n  background-color: #3A6B5C;\n}'],
      starterCode: `<style>
  /* Tulis aturan CSS untuk .sapaan di bawah ini */
  .sapaan {
    
  }
</style>

<p class="sapaan">Ngopi sore sambil belajar CSS.</p>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        const hasTarget = doc.querySelector('[class], [id]');
        if (!hasTarget) {
          return {
            ok: false,
            message: 'Pastikan elemen HTML memiliki atribut class atau id.',
          };
        }
        if (!/[.#][a-z0-9_-]+/i.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan selektor class (.nama) atau id (#nama) di dalam <style>.',
          };
        }
        if (!/color\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan properti color: ...; di dalam aturan CSS-mu.',
          };
        }
        if (!/(background|background-color)\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan properti background: ...; atau background-color: ...; ya.',
          };
        }

        return {
          ok: true,
          message: 'Sip! Selektor berhasil terhubung dan warna teks serta latarnya sudah berubah.',
        };
      },
    },
    {
      id: 'tahap-2-tipografi-posisi',
      title: '2. Tipografi & Posisi Teks',
      shortLabel: 'Tipografi & Posisi',
      explanation: `
        <p>Supaya tulisan enak dibaca, kita bisa mengatur jenis huruf (<code>font-family</code>), ukuran (<code>font-size</code>), jarak antar-baris (<code>line-height</code>), dan perataan teks (<code>text-align</code>).</p>
      `,
      task: 'Lengkapi aturan .kutipan di dalam <style> dengan font-family, font-size, line-height, dan text-align.',
      hint: 'Contoh: .kutipan { font-family: Georgia, serif; font-size: 18px; line-height: 1.6; text-align: center; }',
      quickTags: ['font-family: Georgia, serif;', 'font-size: 18px;', 'line-height: 1.6;', 'text-align: center;'],
      starterCode: `<style>
  .kutipan {
    /* Tambahkan font-family, font-size, line-height, dan text-align */
    
  }
</style>

<p class="kutipan">Pelan-pelan yang penting nyantol di kepala.</p>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        const required = ['font-family', 'font-size', 'line-height', 'text-align'];
        const missing = required.filter((prop) => !new RegExp(`${prop}\\s*:`).test(css));

        if (missing.length > 0) {
          return {
            ok: false,
            message: `Masih ada properti yang belum ditulis: ${missing.join(', ')}.`,
          };
        }

        return {
          ok: true,
          message: 'Cakep! Tipografi dan posisi teksnya sudah tertata rapi.',
        };
      },
    },
    {
      id: 'tahap-3-kartu-variabel',
      title: '3. Kartu Catatan dengan Token CSS Variable',
      shortLabel: 'Kartu & Variabel',
      explanation: `
        <p>Sekarang kita buat kartu catatan sungguhan memakai <code>padding</code>, <code>margin</code>, <code>border</code>, <code>border-radius</code>, serta minimal satu token variabel <code>var(--...)</code>.</p>
      `,
      task: 'Lengkapi .kartu-catatan (pada <div>/<section>/<article>) dengan padding, margin, border, border-radius, dan minimal satu penggunaan var(--...).',
      hint: 'Gunakan var(--aksen) pada border: 2px solid var(--aksen); lalu isi padding: 14px; margin: 8px; border-radius: 10px;.',
      quickTags: ['padding: 14px;', 'margin: 8px;', 'border: 2px solid var(--aksen);', 'border-radius: 10px;'],
      starterCode: `<style>
  :root {
    --aksen: #3A6B5C;
  }
  .kartu-catatan {
    /* Tambahkan padding, margin, border, border-radius, dan var(--aksen) */
    
  }
</style>

<article class="kartu-catatan">
  <h3>Catatan Meja Belajar</h3>
  <p>Bab 05 selesai dengan santai.</p>
</article>`,
      validate(code, doc) {
        const card = doc.querySelector('div, section, article');
        if (!card) {
          return {
            ok: false,
            message: 'Pastikan ada elemen <div>, <section>, atau <article> untuk kartu catatan.',
          };
        }

        const css = normalizeCss(doc);
        const checks = [
          { name: 'padding', regex: /padding\s*:/ },
          { name: 'margin', regex: /margin(?:-[a-z]+)?\s*:/ },
          { name: 'border', regex: /border\s*:/ },
          { name: 'border-radius', regex: /border-radius\s*:/ },
          { name: 'var(--...)', regex: /var\(\s*--[a-z0-9_-]+/ },
        ];

        const missing = checks.filter((c) => !c.regex.test(css)).map((c) => c.name);
        if (missing.length > 0) {
          return {
            ok: false,
            message: `Lengkapi dulu bagian berikut di CSS: ${missing.join(', ')}.`,
          };
        }

        return {
          ok: true,
          message: 'Beres! Kartu catatan bertoken variabelmu sudah jadi dan Bab 05 tamat.',
        };
      },
    },
  ],
};
