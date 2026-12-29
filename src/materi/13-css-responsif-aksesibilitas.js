/**
 * CSS 7: Responsif, Focus & Reduced Motion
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
  id: 'css-7',
  order: 13,
  track: 'css',
  trackOrder: 7,
  trackLabel: 'CSS 7',
  title: 'Responsif, Focus & Reduced Motion',
  subtitle: 'Lengkapi halaman dengan media query layar kecil, fokus keyboard :focus-visible, dan prefers-reduced-motion.',
  badge: 'Aksesibilitas',
  estimatedTime: '± 15 Menit',
  xpReward: 130,
  tagLabel: 'CSS 7',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'css7-tahap-1-media-focus',
      title: '1. Media Query & :focus-visible',
      shortLabel: 'Media & Focus',
      explanation: `
        <p>Gunakan <code>@media (max-width: 600px)</code> untuk menyesuaikan tata letak di HP, dan <code>:focus-visible</code> agar pengguna keyboard melihat garis fokus yang jelas.</p>
      `,
      task: 'Tambahkan @media (max-width: 600px) dan aturan .tombol-aksi:focus-visible dengan outline.',
      hint: '@media (max-width: 600px) { .tombol-aksi { width: 100%; } } .tombol-aksi:focus-visible { outline: 2px solid #D96B43; }',
      quickTags: ['@media (max-width: 600px) {', ':focus-visible {', 'outline: 2px solid #D96B43;'],
      starterCode: `<style>
  .tombol-aksi {
    padding: 8px 14px;
    background: #3A6B5C;
    color: #FAF7F2;
    border: 1.5px solid #1E1E1C;
  }
  /* Tambahkan :focus-visible dan @media (max-width: 600px) */
  
</style>

<button class="tombol-aksi">Pesan Sekarang</button>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/@media\s*\([^)]*max-width/.test(css)) {
          return { ok: false, message: 'Tambahkan @media (max-width: ...) untuk layar kecil.' };
        }
        if (!/:focus-visible/.test(css) || !/outline\s*:/.test(css)) {
          return { ok: false, message: 'Tambahkan aturan :focus-visible dengan properti outline.' };
        }
        return { ok: true, message: 'Mantap! Tombol sudah responsif dan ramah navigasi keyboard.' };
      },
    },
    {
      id: 'css7-tahap-2-reduced-motion',
      title: '2. Menghormati prefers-reduced-motion',
      shortLabel: 'Reduced Motion',
      explanation: `
        <p>Sebagian pengguna tidak nyaman dengan animasi bergerak. Gunakan <code>@media (prefers-reduced-motion: reduce)</code> untuk mematikan transisi/animasi.</p>
      `,
      task: 'Tambahkan blok @media (prefers-reduced-motion: reduce) yang menonaktifkan transition atau animation pada .kartu-gerak.',
      hint: '@media (prefers-reduced-motion: reduce) { .kartu-gerak { transition: none; animation: none; } }',
      quickTags: ['@media (prefers-reduced-motion: reduce) {', 'transition: none;', 'animation: none;'],
      starterCode: `<style>
  .kartu-gerak {
    padding: 12px;
    background: #FAF7F2;
    border: 1.5px solid #1E1E1C;
    transition: transform 0.2s ease;
  }
  /* Tambahkan @media (prefers-reduced-motion: reduce) di bawah */
  
</style>

<div class="kartu-gerak">Kartu Ramah Gerak</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/.test(css)) {
          return { ok: false, message: 'Tambahkan @media (prefers-reduced-motion: reduce).' };
        }
        if (!/(transition|animation)\s*:\s*none\b/.test(css)) {
          return { ok: false, message: 'Di dalam @media tersebut, set transition: none; atau animation: none;.' };
        }
        return { ok: true, message: 'Selamat! Seluruh jalur CSS (CSS 1–CSS 7) resmi tamat!' };
      },
    },
  ],
};
