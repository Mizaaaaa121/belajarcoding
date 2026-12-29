/**
 * CSS 4: Flexbox untuk Baris & Kartu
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
  id: 'css-4',
  order: 10,
  track: 'css',
  trackOrder: 4,
  trackLabel: 'CSS 4',
  title: 'Flexbox untuk Baris & Kartu',
  subtitle: 'Atur toolbar, badge, dan baris kartu pakai gap, flex-wrap, serta perataan sumbu yang rapi.',
  badge: 'Flexbox',
  estimatedTime: '± 12 Menit',
  xpReward: 110,
  tagLabel: 'CSS 4',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'css4-tahap-1-toolbar-flex',
      title: '1. Alignment Toolbar & Badge',
      shortLabel: 'Toolbar Flex',
      explanation: `
        <p>Pada <em>toolbar</em>, kita sering menaruh judul di kiri dan badge di kanan menggunakan <code>justify-content: space-between;</code> serta <code>align-items: center;</code>.</p>
      `,
      task: 'Lengkapi .toolbar-kedai dengan display: flex, justify-content: space-between, align-items: center, dan gap.',
      hint: '.toolbar-kedai { display: flex; justify-content: space-between; align-items: center; gap: 10px; }',
      quickTags: ['display: flex;', 'justify-content: space-between;', 'align-items: center;', 'gap: 10px;'],
      starterCode: `<style>
  .toolbar-kedai {
    padding: 10px 14px;
    background: #F3EFE6;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan display: flex, justify-content, align-items, gap */
    
  }
  .badge {
    padding: 3px 8px;
    background: #F2C94C;
    border: 1.5px solid #1E1E1C;
    font-size: 12px;
  }
</style>

<div class="toolbar-kedai">
  <strong>Menu Sore</strong>
  <span class="badge">Buka</span>
</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/display\s*:\s*flex\b/.test(css) || !/justify-content\s*:\s*space-between\b/.test(css) || !/align-items\s*:\s*center\b/.test(css) || !/gap\s*:/.test(css)) {
          return { ok: false, message: 'Lengkapi .toolbar-kedai dengan display: flex, justify-content: space-between, align-items: center, dan gap.' };
        }
        return { ok: true, message: 'Pas! Toolbar dan badge-nya sejajar rapi.' };
      },
    },
    {
      id: 'css4-tahap-2-baris-kartu-wrap',
      title: '2. Baris Kartu dengan flex-wrap',
      shortLabel: 'Flex Wrap',
      explanation: `
        <p>Tambahkan <code>flex-wrap: wrap;</code> agar kartu otomatis turun ke baris baru saat ruang menyempit.</p>
      `,
      task: 'Lengkapi .daftar-kartu dengan display: flex, flex-wrap: wrap, dan gap.',
      hint: '.daftar-kartu { display: flex; flex-wrap: wrap; gap: 10px; }',
      quickTags: ['display: flex;', 'flex-wrap: wrap;', 'gap: 10px;'],
      starterCode: `<style>
  .daftar-kartu {
    /* Tambahkan display: flex, flex-wrap: wrap, dan gap */
    
  }
  .kartu-kecil {
    padding: 10px 14px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
</style>

<div class="daftar-kartu">
  <div class="kartu-kecil">Kopi</div>
  <div class="kartu-kecil">Matcha</div>
  <div class="kartu-kecil">Roti</div>
</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/display\s*:\s*flex\b/.test(css) || !/flex-wrap\s*:\s*wrap\b/.test(css) || !/gap\s*:/.test(css)) {
          return { ok: false, message: 'Tambahkan display: flex, flex-wrap: wrap, dan gap pada .daftar-kartu.' };
        }
        return { ok: true, message: 'Mantap! Baris kartumu sudah fleksibel dan CSS 4 tamat.' };
      },
    },
  ],
};
