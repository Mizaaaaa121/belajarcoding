/**
 * CSS 5: CSS Grid & Bento Dasar
 */

function normalizeCss(doc) {
  return Array.from(doc.querySelectorAll('style'))
    .map((el) => el.textContent || '')
    .join(' ')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export default {
  id: 'css-5',
  order: 11,
  track: 'css',
  trackOrder: 5,
  trackLabel: 'CSS 5',
  title: 'CSS Grid & Bento Dasar',
  subtitle: 'Susun grid adaptif pakai minmax() dan buat kartu asimetris sederhana dengan grid-column span.',
  badge: 'Grid & Bento',
  estimatedTime: '± 15 Menit',
  xpReward: 120,
  tagLabel: 'CSS 5',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'css5-tahap-1-grid-minmax',
      title: '1. Grid Adaptif dengan minmax()',
      shortLabel: 'Grid Minmax',
      explanation: `
        <p>Pola <code>repeat(auto-fit, minmax(130px, 1fr))</code> membuat kolom Grid otomatis menyesuaikan lebar layar tanpa perlu banyak media query.</p>
      `,
      task: 'Lengkapi .bento-grid dengan display: grid, grid-template-columns menggunakan repeat(..., minmax(...)), dan gap.',
      hint: '.bento-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }',
      quickTags: ['display: grid;', 'grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));', 'gap: 10px;'],
      starterCode: `<style>
  .bento-grid {
    /* Tambahkan display: grid, grid-template-columns dengan minmax(), dan gap */
    
  }
  .bento-box {
    padding: 12px;
    background: #F3EFE6;
    border: 1.5px solid #1E1E1C;
  }
</style>

<section class="bento-grid">
  <div class="bento-box">Kotak A</div>
  <div class="bento-box">Kotak B</div>
  <div class="bento-box">Kotak C</div>
</section>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/display\s*:\s*grid\b/.test(css) || !/repeat\s*\([^)]*minmax\s*\(/.test(css) || !/gap\s*:/.test(css)) {
          return { ok: false, message: 'Lengkapi .bento-grid dengan display: grid, repeat(..., minmax(...)), dan gap.' };
        }
        return { ok: true, message: 'Sip! Grid adaptif dengan minmax() sudah jalan.' };
      },
    },
    {
      id: 'css5-tahap-2-span-asimetris',
      title: '2. Span Kartu Asimetris (grid-column)',
      shortLabel: 'Span Bento',
      explanation: `
        <p>Agar tampil seperti Bento Grid yang dinamis, buat satu kartu melebar 2 kolom memakai <code>grid-column: span 2;</code>.</p>
      `,
      task: 'Tambahkan aturan .bento-lebar dengan grid-column: span 2;.',
      hint: '.bento-lebar { grid-column: span 2; }',
      quickTags: ['grid-column: span 2;'],
      starterCode: `<style>
  .bento-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .bento-box {
    padding: 12px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
  .bento-lebar {
    background: #FDF5D7;
    /* Tambahkan grid-column: span 2 */
    
  }
</style>

<section class="bento-grid">
  <div class="bento-box bento-lebar">Menu Utama (Lebar)</div>
  <div class="bento-box">Kopi</div>
  <div class="bento-box">Roti</div>
</section>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/grid-column\s*:\s*span\s+2\b/.test(css)) {
          return { ok: false, message: 'Tambahkan grid-column: span 2; pada .bento-lebar.' };
        }
        return { ok: true, message: 'Cakep! Bento Grid asimetris selesai dan CSS 5 tamat.' };
      },
    },
  ],
};
