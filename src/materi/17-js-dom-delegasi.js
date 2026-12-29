/**
 * JS 5: DOM Query, Event & Delegasi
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
  id: 'js-5',
  order: 17,
  track: 'js',
  trackOrder: 5,
  trackLabel: 'JS 5',
  title: 'DOM Query, Event & Delegasi',
  subtitle: 'Tangkap klik tombol di dalam kontainer memakai event delegation dan atribut data-* tanpa listener berlebihan.',
  badge: 'DOM & Event',
  estimatedTime: '± 15 Menit',
  xpReward: 130,
  tagLabel: 'JS 5',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'js5-tahap-1-delegasi-data',
      title: '1. Event Delegation dengan closest() & data-*',
      shortLabel: 'Event Delegasi',
      explanation: `
        <p>Daripada memasang <code>addEventListener</code> di setiap tombol, pasang satu listener di kontainer lalu cari tombolnya pakai <code>event.target.closest("[data-menu]")</code>.</p>
      `,
      task: 'Buat fungsi tanganiKlik(event, onPilih) yang mencari target = event.target.closest("[data-menu]"), dan jika ada, memanggil onPilih(target.dataset.menu).',
      hint: 'const btn = event.target.closest("[data-menu]"); if (btn) onPilih(btn.dataset.menu);',
      quickTags: ['const btn = event.target.closest("[data-menu]");', 'if (btn) onPilih(btn.dataset.menu);'],
      starterCode: `function tanganiKlik(event, onPilih) {
  // Cari tombol terdekat dengan [data-menu] lalu panggil onPilih(btn.dataset.menu)
  
}`,
      validate(code) {
        const clean = stripComments(code);
        if (!/closest\s*\(/.test(clean) || !/dataset\.menu/.test(clean)) {
          return { ok: false, message: 'Gunakan event.target.closest("[data-menu]") dan btn.dataset.menu.' };
        }
        try {
          const picked = runIsolated(
            clean,
            '(() => { let hasil = null; const mockEvent = { target: { closest: (sel) => sel === "[data-menu]" ? { dataset: { menu: "kopi-aren" } } : null } }; tanganiKlik(mockEvent, (val) => { hasil = val; }); return hasil; })()'
          );
          if (picked !== 'kopi-aren') {
            return { ok: false, message: 'Pastikan onPilih dipanggil dengan nilai dataset.menu.' };
          }
          return { ok: true, message: 'Sip! Event delegation dengan closest() dan data-* berjalan rapi.' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
    {
      id: 'js5-tahap-2-toggle-kelas',
      title: '2. Toggle Kelas Aktif pada Kontainer',
      shortLabel: 'Toggle Class',
      explanation: `
        <p>Gunakan <code>element.classList.toggle("aktif", kondisi)</code> dan <code>setAttribute("aria-pressed", String(kondisi))</code> agar tampilan dan aksesibilitas selalu sinkron.</p>
      `,
      task: 'Buat fungsi setTombolAktif(btn, aktif) yang memanggil btn.classList.toggle("aktif", aktif) dan btn.setAttribute("aria-pressed", String(aktif)).',
      hint: 'btn.classList.toggle("aktif", aktif); btn.setAttribute("aria-pressed", String(aktif));',
      quickTags: ['btn.classList.toggle("aktif", aktif);', 'btn.setAttribute("aria-pressed", String(aktif));'],
      starterCode: `function setTombolAktif(btn, aktif) {
  // Sinkronkan classList.toggle dan aria-pressed
  
}`,
      validate(code) {
        const clean = stripComments(code);
        try {
          const res = runIsolated(
            clean,
            '(() => { const log = {}; const btn = { classList: { toggle: (c, v) => { log.cls = [c, v]; } }, setAttribute: (k, v) => { log.attr = [k, v]; } }; setTombolAktif(btn, true); return log; })()'
          );
          if (!res.cls || res.cls[0] !== 'aktif' || res.cls[1] !== true || !res.attr || res.attr[0] !== 'aria-pressed' || res.attr[1] !== 'true') {
            return { ok: false, message: 'Pastikan classList.toggle("aktif", aktif) dan setAttribute("aria-pressed", String(aktif)) dipanggil.' };
          }
          return { ok: true, message: 'Mantap! Tombol aktif dan aria-pressed sudah sinkron. JS 5 tamat!' };
        } catch (err) {
          return { ok: false, message: `Kesalahan sintaks: ${err.message}` };
        }
      },
    },
  ],
};
