/**
 * JS 4: Object & Skema Data Non-Mutatif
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
  id: 'js-4',
  order: 16,
  track: 'js',
  trackOrder: 4,
  trackLabel: 'JS 4',
  title: 'Object & Skema Data Non-Mutatif',
  subtitle: 'Salin dan perbarui object pesanan memakai spread ({ ... }) tanpa merusak data aslinya.',
  badge: 'Object Aman',
  estimatedTime: '± 12 Menit',
  xpReward: 120,
  tagLabel: 'JS 4',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'js4-tahap-1-spread-update',
      title: '1. Salin & Ubah Properti dengan Spread',
      shortLabel: 'Spread Object',
      explanation: `
        <p>Mengubah properti object langsung (<code>pesanan.status = "selesai"</code>) bisa menimbulkan bug. Gunakan <code>{ ...pesanan, status: "selesai" }</code> untuk membuat salinan baru.</p>
      `,
      task: 'Buat fungsi selesaikanPesanan(pesanan) yang mengembalikan object baru dengan status: "selesai" tanpa memutasi object pesanan asli.',
      hint: 'return { ...pesanan, status: "selesai" };',
      quickTags: ['return { ...pesanan, status: "selesai" };'],
      starterCode: `function selesaikanPesanan(pesanan) {
  // Kembalikan object baru dengan status: "selesai" tanpa mengubah pesanan asli
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\.\.\./.test(clean)) {
          return { ok: false, message: 'Gunakan spread operator (...) untuk menyalin object.' };
        }
        try {
          const check = runIsolated(
            clean,
            '(() => { const asli = { id: 1, status: "proses" }; const baru = selesaikanPesanan(asli); return { asliStatus: asli.status, baruStatus: baru.status, bedaRef: asli !== baru }; })()'
          );
          if (check.asliStatus !== 'proses' || check.baruStatus !== 'selesai' || !check.bedaRef) {
            return { ok: false, message: 'Pastikan object asli tetap "proses" dan object baru bernilai "selesai".' };
          }
          return { ok: true, message: 'Sip! Object asli tetap aman dan salinan barunya sudah diperbarui.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
    {
      id: 'js4-tahap-2-destructuring',
      title: '2. Destructuring & Default Properti',
      shortLabel: 'Destructuring',
      explanation: `
        <p>Dengan <em>destructuring</em> <code>const { nama, catatan = "-" } = pesanan</code>, kita bisa mengambil properti sekaligus memberi nilai default.</p>
      `,
      task: 'Buat fungsi ringkasPesanan(pesanan) yang mengambil nama dan catatan (default "-") lalu mengembalikan "${nama}: ${catatan}".',
      hint: 'const { nama, catatan = "-" } = pesanan; return `${nama}: ${catatan}`;',
      quickTags: ['const { nama, catatan = "-" } = pesanan;', 'return `${nama}: ${catatan}`;'],
      starterCode: `function ringkasPesanan(pesanan) {
  // Gunakan destructuring dengan default catatan = "-"
  
}`,
      validate(code) {
        const clean = stripComments(code);
        try {
          const a = runIsolated(clean, 'ringkasPesanan({ nama: "Raka" })');
          const b = runIsolated(clean, 'ringkasPesanan({ nama: "Kemed", catatan: "Less sugar" })');
          if (a !== 'Raka: -' || b !== 'Kemed: Less sugar') {
            return { ok: false, message: `Hasil belum sesuai: "${a}" dan "${b}".` };
          }
          return { ok: true, message: 'Mantap! Destructuring dan default properti berhasil dan JS 4 tamat.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
  ],
};
