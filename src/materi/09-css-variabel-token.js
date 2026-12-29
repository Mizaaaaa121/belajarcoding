/**
 * CSS 3: Custom Properties & Token Warna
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
  id: 'css-3',
  order: 9,
  track: 'css',
  trackOrder: 3,
  trackLabel: 'CSS 3',
  title: 'Custom Properties & Token Warna',
  subtitle: 'Simpan warna permukaan, tinta, dan garis tepi ke dalam variabel CSS yang terkurung rapi di kontainer.',
  badge: 'Token Gaya',
  estimatedTime: '± 12 Menit',
  xpReward: 100,
  tagLabel: 'CSS 3',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'css3-tahap-1-token-lokal',
      title: '1. Token --surface, --ink, dan --border',
      shortLabel: 'Token Lokal',
      explanation: `
        <p>Kita bisa mendefinisikan variabel CSS langsung di kelas kontainer (misal <code>.kotak-token</code>) agar tidak bocor ke luar.</p>
      `,
      task: 'Definisikan --surface, --ink, dan --border di dalam .kotak-token lalu pakai dengan var(--...).',
      hint: 'Contoh: .kotak-token { --surface: #FAF7F2; --ink: #1E1E1C; --border: #3A6B5C; background: var(--surface); color: var(--ink); border: 1.5px solid var(--border); }',
      quickTags: ['--surface: #FAF7F2;', '--ink: #1E1E1C;', '--border: #3A6B5C;', 'var(--surface)'],
      starterCode: `<style>
  .kotak-token {
    padding: 14px;
    /* Definisikan --surface, --ink, --border dan gunakan var(...) */
    
  }
</style>

<div class="kotak-token">
  <strong>Token Lokal</strong>
  <p>Warna terkontrol di dalam wadah.</p>
</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        const hasVars = /--surface\s*:/.test(css) && /--ink\s*:/.test(css) && /--border\s*:/.test(css);
        if (!hasVars) {
          return { ok: false, message: 'Definisikan ketiga token: --surface, --ink, dan --border.' };
        }
        if (!/var\(\s*--surface/.test(css) || !/var\(\s*--ink/.test(css)) {
          return { ok: false, message: 'Gunakan var(--surface) dan var(--ink) pada properti CSS.' };
        }
        return { ok: true, message: 'Rapi! Token warna lokalmu sudah terpasang dan CSS 3 tahap 1 selesai.' };
      },
    },
    {
      id: 'css3-tahap-2-override-token',
      title: '2. Override Token untuk Varian Kartu',
      shortLabel: 'Varian Token',
      explanation: `
        <p>Keunggulan token adalah kita cukup menimpa nilai variabelnya di kelas varian (misal <code>.kotak-token.hangat</code>) tanpa menulis ulang semua properti.</p>
      `,
      task: 'Tambahkan aturan .kotak-token.hangat yang menimpa nilai --surface dan --border.',
      hint: '.kotak-token.hangat { --surface: #FDF5D7; --border: #D96B43; }',
      quickTags: ['.kotak-token.hangat {', '--surface: #FDF5D7;', '--border: #D96B43;'],
      starterCode: `<style>
  .kotak-token {
    --surface: #FAF7F2;
    --border: #1E1E1C;
    padding: 14px;
    background: var(--surface);
    border: 2px solid var(--border);
  }
  /* Tambahkan .kotak-token.hangat untuk menimpa --surface dan --border */
  
</style>

<div class="kotak-token hangat">Catatan varian hangat</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/\.kotak-token\.hangat/.test(css)) {
          return { ok: false, message: 'Buat selektor .kotak-token.hangat di dalam <style>.' };
        }
        const matches = css.match(/--surface\s*:/g) || [];
        if (matches.length < 2) {
          return { ok: false, message: 'Timpa nilai --surface di dalam .kotak-token.hangat.' };
        }
        return { ok: true, message: 'Sip! Varian token berhasil dibuat dan CSS 3 tamat.' };
      },
    },
  ],
};
