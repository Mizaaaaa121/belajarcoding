/**
 * JS 3: Array, Map & Transformasi Data
 */

function stripComments(code) {
  return String(code || '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .trim();
}

function runIsolated(code, returnExpr) {
  const fn = new Function(
    'window',
    'document',
    'localStorage',
    'sessionStorage',
    'fetch',
    'globalThis',
    `"use strict";\n${code}\nreturn (${returnExpr});`
  );
  return fn(undefined, undefined, undefined, undefined, undefined, undefined);
}

export default {
  id: 'js-3',
  order: 15,
  track: 'js',
  trackOrder: 3,
  trackLabel: 'JS 3',
  title: 'Array, Map & Transformasi Data',
  subtitle: 'Olah daftar menu kedai memakai map(), filter(), dan reduce() tanpa mengubah array aslinya.',
  badge: 'Array & Data',
  estimatedTime: '± 15 Menit',
  xpReward: 130,
  tagLabel: 'JS 3',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'js3-tahap-1-map-filter',
      title: '1. Saring & Ubah Daftar dengan filter() + map()',
      shortLabel: 'Filter & Map',
      explanation: `
        <p><code>filter()</code> menyaring item yang memenuhi syarat, sedangkan <code>map()</code> mengubah bentuk tiap item menjadi array baru.</p>
      `,
      task: 'Buat fungsi ambilMenuTersedia(daftar) yang menyaring item dengan item.tersedia === true lalu mengambil item.nama memakai .filter() dan .map().',
      hint: 'return daftar.filter((item) => item.tersedia).map((item) => item.nama);',
      quickTags: ['.filter((item) => item.tersedia)', '.map((item) => item.nama)'],
      starterCode: `function ambilMenuTersedia(daftar) {
  // Saring yang tersedia, lalu ambil properti nama-nya
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\.filter\s*\(/.test(clean) || !/\.map\s*\(/.test(clean)) {
          return { ok: false, message: 'Gunakan metode .filter() dan .map() pada array daftar.' };
        }
        try {
          const out = runIsolated(
            clean,
            'ambilMenuTersedia([{ nama: "Kopi", tersedia: true }, { nama: "Teh", tersedia: false }, { nama: "Roti", tersedia: true }])'
          );
          if (!Array.isArray(out) || out.length !== 2 || out[0] !== 'Kopi' || out[1] !== 'Roti') {
            return { ok: false, message: 'Hasil harus berupa ["Kopi", "Roti"].' };
          }
          return { ok: true, message: 'Sip! Daftar menu tersedia berhasil disaring dan diubah.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
    {
      id: 'js3-tahap-2-reduce-total',
      title: '2. Hitung Total Keranjang dengan reduce()',
      shortLabel: 'Reduce Total',
      explanation: `
        <p><code>reduce((total, item) => ..., 0)</code> menggabungkan seluruh isi array menjadi satu nilai akhir, misalnya total harga.</p>
      `,
      task: 'Buat fungsi hitungKeranjang(daftar) yang menjumlahkan item.harga * item.qty menggunakan .reduce().',
      hint: 'return daftar.reduce((total, item) => total + item.harga * item.qty, 0);',
      quickTags: ['.reduce((total, item) => total + item.harga * item.qty, 0)'],
      starterCode: `function hitungKeranjang(daftar) {
  // Jumlahkan item.harga * item.qty memakai reduce()
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\.reduce\s*\(/.test(clean)) {
          return { ok: false, message: 'Gunakan metode .reduce() pada array daftar.' };
        }
        try {
          const total = runIsolated(
            clean,
            'hitungKeranjang([{ harga: 15000, qty: 2 }, { harga: 10000, qty: 1 }])'
          );
          if (total !== 40000) {
            return { ok: false, message: `Total harus 40000 (saat ini: ${total}).` };
          }
          return { ok: true, message: 'Mantap! Perhitungan keranjang pakai reduce() berhasil dan JS 3 tamat.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
  ],
};
