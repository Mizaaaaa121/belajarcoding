/**
 * JS 2: Kondisional, Guard & Fungsi Kecil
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
  id: 'js-2',
  order: 14,
  track: 'js',
  trackOrder: 2,
  trackLabel: 'JS 2',
  title: 'Kondisional, Guard & Fungsi Kecil',
  subtitle: 'Tulis fungsi murni dengan early return agar kode tetap rapi dan aman dari input kosong.',
  badge: 'Fungsi & Guard',
  estimatedTime: '± 12 Menit',
  xpReward: 120,
  tagLabel: 'JS 2',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'js2-tahap-1-early-return',
      title: '1. Fungsi Murni dengan Early Return',
      shortLabel: 'Early Return',
      explanation: `
        <p>Daripada menumpuk <code>if / else</code> bersarang, gunakan <em>early return</em> untuk langsung keluar dari fungsi saat input tidak valid.</p>
      `,
      task: 'Buat fungsi formatHarga(angka) yang langsung mengembalikan "Gratis" jika angka <= 0, dan mengembalikan "Rp " + angka jika angka > 0.',
      hint: 'function formatHarga(angka) { if (angka <= 0) return "Gratis"; return "Rp " + angka; }',
      quickTags: ['if (angka <= 0) return "Gratis";', 'return "Rp " + angka;'],
      starterCode: `function formatHarga(angka) {
  // Tambahkan early return jika angka <= 0
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\bif\b/.test(clean) || !/\breturn\b/.test(clean)) {
          return { ok: false, message: 'Gunakan if dan return untuk early return.' };
        }
        try {
          const r1 = runIsolated(clean, 'formatHarga(0)');
          const r2 = runIsolated(clean, 'formatHarga(15000)');
          if (r1 !== 'Gratis' || r2 !== 'Rp 15000') {
            return { ok: false, message: `Hasil belum pas: formatHarga(0)="${r1}", formatHarga(15000)="${r2}".` };
          }
          return { ok: true, message: 'Rapi! Early return bikin fungsi jauh lebih mudah dibaca.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
    {
      id: 'js2-tahap-2-validasi-input',
      title: '2. Validasi Input Tanpa Efek Samping',
      shortLabel: 'Validasi Input',
      explanation: `
        <p>Fungsi murni tidak mengubah variabel di luar dirinya dan selalu mengembalikan hasil yang konsisten untuk input yang sama.</p>
      `,
      task: 'Buat fungsi validasiNama(nama) yang mengembalikan true jika typeof nama === "string" dan nama.trim().length >= 3, selain itu false.',
      hint: 'function validasiNama(nama) { if (typeof nama !== "string") return false; return nama.trim().length >= 3; }',
      quickTags: ['if (typeof nama !== "string") return false;', 'return nama.trim().length >= 3;'],
      starterCode: `function validasiNama(nama) {
  // Cek tipe string dan panjang minimal 3 huruf setelah trim()
  
}`,
      validate(code) {
        const clean = stripComments(code);
        try {
          const a = runIsolated(clean, 'validasiNama("  ")');
          const b = runIsolated(clean, 'validasiNama(123)');
          const c = runIsolated(clean, 'validasiNama("Kopi")');
          if (a !== false || b !== false || c !== true) {
            return { ok: false, message: 'Pastikan string kosong/spasi dan non-string mengembalikan false, sedangkan "Kopi" mengembalikan true.' };
          }
          return { ok: true, message: 'Mantap! Fungsi validasi murnimu sudah aman dan JS 2 tamat.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
  ],
};
