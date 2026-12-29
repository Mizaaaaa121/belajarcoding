/**
 * Bab 08: JavaScript Dasar (Logika Kedai Mini)
 * 3 tahapan: variabel & tipe data, operator & subtotal, percabangan status pesanan.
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
  id: 'js-dasar',
  order: 8,
  track: 'js',
  trackOrder: 1,
  trackLabel: 'JS 1',
  title: 'JavaScript Dasar: Logika Kedai',
  subtitle: 'Bikin halaman kedai mini jadi hidup: simpan data menu di variabel, hitung subtotal, dan tentukan status pesanan.',
  badge: 'Logika JS',
  estimatedTime: '± 15 Menit',
  xpReward: 130,
  tagLabel: 'BAB 01',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'tahap-1-variabel-kedai',
      title: '1. Variabel & Tipe Data Kedai',
      shortLabel: 'Variabel',
      explanation: `
        <p>Di JavaScript, kita menyimpan data pakai <code>const</code> (nilai tetap) atau <code>let</code> (nilai bisa berubah).</p>
        <p class="mt-2">Gabungkan <em>string</em>, <em>number</em>, <em>boolean</em>, dan <em>template literal</em> (<code>\`... \${variabel}\`</code>) untuk membuat info kedai.</p>
      `,
      task: 'Buat const namaKedai (string), let hargaSatuan (number > 0), const tersedia (boolean), dan const infoMenu menggunakan template literal (`...${...}`).',
      hint: 'Contoh: const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;',
      quickTags: ['const namaKedai = "Kedai Nyantui";', 'let hargaSatuan = 15000;', 'const tersedia = true;', 'const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;'],
      starterCode: `const namaKedai = "Kedai Nyantui";
let hargaSatuan = 15000;
const tersedia = true;
// Buat const infoMenu memakai template literal (\`...\${...}\`)
`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\bconst\b/.test(clean) || !/\blet\b/.test(clean)) {
          return {
            ok: false,
            message: 'Gunakan const dan let untuk mendeklarasikan variabel kedai.',
          };
        }
        if (!/`[^`]*\$\{[^}]+\}[^`]*`/.test(clean)) {
          return {
            ok: false,
            message: 'Buat infoMenu menggunakan template literal (`...${...}`).',
          };
        }

        try {
          const res = runIsolated(
            clean,
            '{ namaKedai: typeof namaKedai === "string" ? namaKedai : "", hargaSatuan, tersedia, infoMenu }'
          );
          if (!res.namaKedai.trim() || typeof res.hargaSatuan !== 'number' || res.hargaSatuan <= 0 || typeof res.tersedia !== 'boolean') {
            return {
              ok: false,
              message: 'Pastikan namaKedai (string), hargaSatuan (number > 0), dan tersedia (boolean) terisi benar.',
            };
          }
          if (typeof res.infoMenu !== 'string' || !res.infoMenu.includes(res.namaKedai)) {
            return {
              ok: false,
              message: 'Pastikan infoMenu berisi teks gabungan yang memuat namaKedai.',
            };
          }
          return {
            ok: true,
            message: `Mantap! Output: "${res.infoMenu}"`,
          };
        } catch (err) {
          return {
            ok: false,
            message: `Ada kesalahan sintaks JS: ${err.message}`,
          };
        }
      },
    },
    {
      id: 'tahap-2-operator-subtotal',
      title: '2. Operator & Hitung Subtotal',
      shortLabel: 'Subtotal',
      explanation: `
        <p>Gunakan operator aritmetika (<code>*</code>, <code>-</code>, <code>+</code>), perbandingan (<code>>=</code>), serta <em>fallback</em> nilai (<code>||</code> atau <code>??</code>) untuk menghitung total pesanan.</p>
      `,
      task: 'Buat fungsi hitungTotal(jumlah, harga, diskon) yang memakai fallback (jumlah || 1), menghitung subtotal = jumlah * harga, dan mengurangi diskon jika subtotal >= 30000.',
      hint: 'Contoh: const jml = jumlah || 1; const subtotal = jml * harga; return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;',
      quickTags: ['function hitungTotal(jumlah, harga, diskon) {', 'const subtotal = (jumlah || 1) * harga;', 'return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;'],
      starterCode: `function hitungTotal(jumlah, harga, diskon) {
  // Gunakan fallback jumlah || 1, hitung subtotal, lalu cek diskon jika >= 30000
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/(\|\||\?\?)/.test(clean)) {
          return {
            ok: false,
            message: 'Gunakan operator fallback (|| atau ??) untuk nilai default.',
          };
        }
        if (!/>=|<=|>|</.test(clean)) {
          return {
            ok: false,
            message: 'Gunakan operator perbandingan (misal >= 30000) untuk syarat diskon.',
          };
        }

        try {
          const out1 = runIsolated(clean, 'hitungTotal(2, 15000, 5000)');
          const out2 = runIsolated(clean, 'hitungTotal(1, 15000, 5000)');
          const out3 = runIsolated(clean, 'hitungTotal(0, 15000, 0)');

          if (out1 !== 25000) {
            return {
              ok: false,
              message: `Untuk hitungTotal(2, 15000, 5000), hasilnya harus 25000 (saat ini: ${out1}).`,
            };
          }
          if (out2 !== 15000) {
            return {
              ok: false,
              message: `Untuk hitungTotal(1, 15000, 5000), subtotal < 30000 sehingga harus 15000 (saat ini: ${out2}).`,
            };
          }
          if (out3 !== 15000) {
            return {
              ok: false,
              message: `Untuk jumlah 0, fallback harus menjadikannya 1 * 15000 = 15000 (saat ini: ${out3}).`,
            };
          }

          return {
            ok: true,
            message: 'Tepat! Perhitungan subtotal, diskon, dan fallback nilainya sudah akurat.',
          };
        } catch (err) {
          return {
            ok: false,
            message: `Ada kesalahan sintaks JS: ${err.message}`,
          };
        }
      },
    },
    {
      id: 'tahap-3-percabangan-status',
      title: '3. Percabangan Status Pesanan',
      shortLabel: 'If / Else',
      explanation: `
        <p>Dengan <code>if / else</code> dan operator logika (<code>&&</code> / <code>||</code>), kita bisa mengecek input kosong (<em>guard</em>) sebelum mengonfirmasi pesanan.</p>
      `,
      task: 'Buat fungsi cekStatus(nama, jumlah) yang mengembalikan "Data tidak lengkap" jika nama kosong atau jumlah <= 0, dan mengembalikan "Pesanan diterima" jika valid.',
      hint: 'if (!nama || jumlah <= 0) { return "Data tidak lengkap"; } else { return "Pesanan diterima"; }',
      quickTags: ['if (!nama || jumlah <= 0) {', 'return "Data tidak lengkap";', '} else {', 'return "Pesanan diterima";'],
      starterCode: `function cekStatus(nama, jumlah) {
  // Tambahkan guard if / else untuk mengecek nama dan jumlah
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/\bif\b/.test(clean) || !/\belse\b/.test(clean)) {
          return {
            ok: false,
            message: 'Gunakan percabangan if dan else di dalam fungsi cekStatus.',
          };
        }
        if (!/(&&|\|\|)/.test(clean)) {
          return {
            ok: false,
            message: 'Gunakan operator logika && atau || untuk mengecek kondisi gabungan.',
          };
        }

        try {
          const emptyName = runIsolated(clean, 'cekStatus("", 2)');
          const zeroQty = runIsolated(clean, 'cekStatus("Raka", 0)');
          const valid = runIsolated(clean, 'cekStatus("Raka", 2)');

          if (emptyName !== 'Data tidak lengkap' || zeroQty !== 'Data tidak lengkap') {
            return {
              ok: false,
              message: 'Guard gagal: jika nama kosong atau jumlah <= 0, harus mengembalikan "Data tidak lengkap".',
            };
          }
          if (valid !== 'Pesanan diterima') {
            return {
              ok: false,
              message: 'Jika nama terisi dan jumlah > 0, harus mengembalikan "Pesanan diterima".',
            };
          }

          return {
            ok: true,
            message: 'Beres! Logika guard dan status pesanan kedai sudah berjalan mulus. Bab 08 tamat!',
          };
        } catch (err) {
          return {
            ok: false,
            message: `Ada kesalahan sintaks JS: ${err.message}`,
          };
        }
      },
    },
  ],
};
