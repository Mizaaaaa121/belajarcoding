/**
 * JS 6: State Lokal, Timer & Cleanup (Escape)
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
  id: 'js-6',
  order: 18,
  track: 'js',
  trackOrder: 6,
  trackLabel: 'JS 6',
  title: 'State Lokal, Timer & Cleanup (Escape)',
  subtitle: 'Kelola toggle state, bersihkan timer, dan lepas listener Escape saat komponen ditutup agar tidak bocor.',
  badge: 'State & Cleanup',
  estimatedTime: '± 15 Menit',
  xpReward: 140,
  tagLabel: 'JS 6',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'js6-tahap-1-toggle-state',
      title: '1. State Lokal Toggle',
      shortLabel: 'Toggle State',
      explanation: `
        <p>Menyimpan state lokal di dalam fungsi penutup (<em>closure</em>) membuat komponen tetap terisolasi tanpa mencemari variabel global.</p>
      `,
      task: 'Buat fungsi buatToggle(awal = false) yang mengembalikan fungsi; setiap kali dipanggil, nilainya berbalik (!state) dan mengembalikan nilai terbaru.',
      hint: 'function buatToggle(awal = false) { let aktif = awal; return () => { aktif = !aktif; return aktif; }; }',
      quickTags: ['let aktif = awal;', 'return () => { aktif = !aktif; return aktif; };'],
      starterCode: `function buatToggle(awal = false) {
  // Simpan state lokal lalu kembalikan fungsi toggle
  
}`,
      validate(code) {
        const clean = stripComments(code);
        try {
          const out = runIsolated(
            clean,
            '(() => { const t = buatToggle(false); return [t(), t(), t()]; })()'
          );
          if (!Array.isArray(out) || out[0] !== true || out[1] !== false || out[2] !== true) {
            return { ok: false, message: 'Setiap pemanggilan harus membalik nilai boolean sebelumnya.' };
          }
          return { ok: true, message: 'Sip! State lokal toggle berfungsi bersih tanpa variabel global.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
    {
      id: 'js6-tahap-2-cleanup-escape',
      title: '2. Cleanup Timer & Listener Escape',
      shortLabel: 'Cleanup Escape',
      explanation: `
        <p>Setiap kali memasang <code>setTimeout</code> dan <code>addEventListener("keydown", ...)</code>, selalu sediakan fungsi <em>cleanup</em> yang memanggil <code>clearTimeout</code> dan <code>removeEventListener</code>.</p>
      `,
      task: 'Lengkapi fungsi pasangEscape(doc, timerId, onTutup) agar mengembalikan fungsi cleanup yang memanggil clearTimeout(timerId) dan doc.removeEventListener("keydown", handler).',
      hint: 'Pastikan clearTimeout(timerId) dan doc.removeEventListener("keydown", onKey) dipanggil di dalam fungsi yang dikembalikan.',
      quickTags: ['clearTimeout(timerId);', 'doc.removeEventListener("keydown", onKey);'],
      starterCode: `function pasangEscape(doc, timerId, onTutup) {
  function onKey(e) {
    if (e.key === "Escape") onTutup();
  }
  doc.addEventListener("keydown", onKey);
  return function cleanup() {
    // Bersihkan timerId dan lepas listener onKey dari doc
    
  };
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/clearTimeout\s*\(/.test(clean) || !/removeEventListener\s*\(/.test(clean)) {
          return { ok: false, message: 'Panggil clearTimeout(timerId) dan doc.removeEventListener("keydown", onKey) di dalam cleanup().' };
        }
        try {
          const res = runIsolated(
            clean,
            '(() => { let removed = false; let closed = false; const mockDoc = { addEventListener: (ev, fn) => { mockDoc.fn = fn; }, removeEventListener: (ev, fn) => { if (ev === "keydown" && fn === mockDoc.fn) removed = true; } }; const stop = pasangEscape(mockDoc, 123, () => { closed = true; }); mockDoc.fn({ key: "Escape" }); stop(); return { closed, removed }; })()'
          );
          if (!res.closed || !res.removed) {
            return { ok: false, message: 'Pastikan Escape memicu onTutup() dan cleanup() melepas listener.' };
          }
          return { ok: true, message: 'Selamat! Seluruh jalur JS (JS 1–JS 6) resmi tamat!' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
  ],
};
