/**
 * CSS 6: Posisi, Layering & Overflow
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
  id: 'css-6',
  order: 12,
  track: 'css',
  trackOrder: 6,
  trackLabel: 'CSS 6',
  title: 'Posisi, Layering & Overflow',
  subtitle: 'Pasang header sticky, badge pojok dengan position: absolute, dan jaga overflow-x tetap aman.',
  badge: 'Posisi & Layer',
  estimatedTime: '± 12 Menit',
  xpReward: 110,
  tagLabel: 'CSS 6',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'css6-tahap-1-sticky-overflow',
      title: '1. Header Sticky & Overflow Aman',
      shortLabel: 'Sticky & Overflow',
      explanation: `
        <p><code>position: sticky; top: 0;</code> membuat header menempel saat di-scroll, sedangkan <code>overflow-x: auto;</code> mencegah tabel lebar merusak tata letak.</p>
      `,
      task: 'Tambahkan position: sticky; top: 0; pada .kepala-sticky dan overflow-x: auto; pada .wadah-tabel.',
      hint: '.kepala-sticky { position: sticky; top: 0; } .wadah-tabel { overflow-x: auto; }',
      quickTags: ['position: sticky;', 'top: 0;', 'overflow-x: auto;'],
      starterCode: `<style>
  .kepala-sticky {
    background: #F3EFE6;
    padding: 8px 12px;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: sticky dan top: 0 */
    
  }
  .wadah-tabel {
    margin-top: 8px;
    /* Tambahkan overflow-x: auto */
    
  }
</style>

<div class="kepala-sticky">Header Menempel</div>
<div class="wadah-tabel">Konten lebar aman di-scroll</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/position\s*:\s*sticky\b/.test(css) || !/top\s*:\s*0/.test(css)) {
          return { ok: false, message: 'Tambahkan position: sticky; dan top: 0; pada .kepala-sticky.' };
        }
        if (!/overflow-x\s*:\s*auto\b/.test(css)) {
          return { ok: false, message: 'Tambahkan overflow-x: auto; pada .wadah-tabel.' };
        }
        return { ok: true, message: 'Mantap! Header sticky dan overflow-x sudah aman.' };
      },
    },
    {
      id: 'css6-tahap-2-badge-pojok',
      title: '2. Badge Pojok (relative + absolute)',
      shortLabel: 'Badge Pojok',
      explanation: `
        <p>Untuk menempelkan badge di pojok kartu, beri <code>position: relative;</code> pada kartu induk dan <code>position: absolute;</code> pada badge.</p>
      `,
      task: 'Lengkapi .kartu-induk dengan position: relative; dan .badge-pojok dengan position: absolute;.',
      hint: '.kartu-induk { position: relative; } .badge-pojok { position: absolute; top: 8px; right: 8px; }',
      quickTags: ['position: relative;', 'position: absolute;', 'top: 8px;', 'right: 8px;'],
      starterCode: `<style>
  .kartu-induk {
    padding: 18px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: relative */
    
  }
  .badge-pojok {
    background: #F2C94C;
    padding: 2px 8px;
    font-size: 11px;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: absolute, top, right */
    
  }
</style>

<div class="kartu-induk">
  <span class="badge-pojok">Baru</span>
  <p>Kopi Aren</p>
</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/position\s*:\s*relative\b/.test(css) || !/position\s*:\s*absolute\b/.test(css)) {
          return { ok: false, message: 'Pastikan .kartu-induk memakai position: relative dan .badge-pojok memakai position: absolute.' };
        }
        return { ok: true, message: 'Sip! Badge pojok menempel pas dan CSS 6 tamat.' };
      },
    },
  ],
};
