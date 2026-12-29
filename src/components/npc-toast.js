import { getKiboSvg } from '../assets/kibo-expressions.js';

let activeCleanup = null;

const COMPLETION_BY_TRACK = {
  html: [
    { text: 'Bab HTML kelar. Sudah paham atau sudah tau? Kerangkanya udah berdiri, tuh.', expression: 'senyum' },
    { text: 'Tag-nya udah rapi—sudah paham atau sudah tau? Jangan lupa tutup tag, ya.', expression: 'penasaran' },
    { text: 'Gambar sama link udah nyambung. Sudah paham atau sudah tau?', expression: 'senyum' },
  ],
  css: [
    { text: 'Warna sama jarak udah kena. Sudah paham atau sudah tau? Jangan sampai kebablasan ngehias.', expression: 'ketawa' },
    { text: 'Kotaknya udah anteng di tempat. Sudah paham atau sudah tau?', expression: 'senyum' },
  ],
  'html-css': [
    { text: 'Etalase udah jadi, tuh. Sudah paham atau sudah tau? Lanjut ke logika?', expression: 'penasaran' },
  ],
  js: [
    { text: 'Logikanya jalan. Sudah paham atau sudah tau? Komputer mah nurut aja sama aturanmu.', expression: 'ketawa' },
    { text: 'Nilainya udah ketangkep. Sudah paham atau sudah tau? Cek lagi kalau ada edge case.', expression: 'penasaran' },
    { text: 'Halo lagi di jalur JS—sudah paham atau sudah tau? Pelan-pelan, nggak ngebut kok.', expression: 'senyum' },
  ],
};

const FALLBACK_COMPLETION = { text: 'sudah paham atau sudah tau?', expression: 'penasaran' };

const RETURNING_LINES = [
  {
    text: 'wih kamu lagi, keknya kamu betah sama web ini',
    expression: 'senyum',
  },
  {
    text: 'webnya serui ya? sampe kamu kesini lagi, wkwkwk',
    expression: 'ketawa',
  },
  {
    text: 'apaantuh? apantattt, wkwkwkwk, ga lucu ya? sorry',
    expression: 'ketawa',
  },
  {
    text: 'ciee balik lagi, mau nyantui apa mau seriusan ngoding nih?',
    expression: 'penasaran',
  },
  {
    text: 'kopinya udah siap belum? jangan ngoding sambil bengong ya',
    expression: 'senyum',
  },
  {
    text: 'wah pengunjung setia nih, bentar lagi jadi sepuh koding!',
    expression: 'ketawa',
  },
  {
    text: 'eh ketemu lagi, kemarin udah nyampe bab mana bro?',
    expression: 'penasaran',
  },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function hideNpcToast() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function showNpcToast({
  tagLabel = '',
  title = '',
  track = '',
  message = '',
  label = '',
  expression = '',
  duration = 5500,
} = {}) {
  hideNpcToast();

  const pool = COMPLETION_BY_TRACK[track];
  const picked =
    Array.isArray(pool) && pool.length > 0
      ? pool[Math.floor(Math.random() * pool.length)]
      : FALLBACK_COMPLETION;
  const finalMessage = message || `"${picked.text}"`;
  const finalExpression = expression || picked.expression;

  const wrapper = document.createElement('aside');
  wrapper.id = 'bsn-npc-toast';
  wrapper.setAttribute('role', 'status');
  wrapper.setAttribute('aria-live', 'polite');

  const headerLabel =
    label ||
    (tagLabel
      ? `Kibo • ${escapeHtml(tagLabel)} selesai${title ? ` — ${escapeHtml(title)}` : ''}`
      : 'Kibo • Catatan Meja');

  wrapper.innerHTML = `
    <div class="tactile-card flex items-start gap-4 rounded-xl bg-white p-5 w-[calc(100vw-2rem)] max-w-md">
      <div class="shrink-0 rounded-lg border-[1.5px] border-ink bg-paper p-1.5">
        ${getKiboSvg(finalExpression, 'bsn-mascot-pixel h-16 w-16')}
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
            ${headerLabel}
          </span>
          <button
            type="button"
            data-action="close-npc-toast"
            aria-label="Tutup dialog Kibo"
            class="rounded px-2 py-0.5 font-mono text-sm font-bold text-ink-muted hover:bg-paper-warm hover:text-ink cursor-pointer"
          >
            ×
          </button>
        </div>
        <p class="mt-1.5 font-display text-base sm:text-lg font-bold text-ink leading-snug">
          ${escapeHtml(finalMessage)}
        </p>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);

  const timerId = setTimeout(() => {
    hideNpcToast();
  }, duration);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      hideNpcToast();
    }
  };

  document.addEventListener('keydown', handleKeyDown);
  wrapper.querySelector('[data-action="close-npc-toast"]')?.addEventListener('click', () => {
    hideNpcToast();
  });

  activeCleanup = () => {
    clearTimeout(timerId);
    document.removeEventListener('keydown', handleKeyDown);
    wrapper.remove();
  };
}

export function showReturningWelcome() {
  const picked = RETURNING_LINES[Math.floor(Math.random() * RETURNING_LINES.length)];
  showNpcToast({
    label: 'Kibo • Halo Lagi!',
    message: `"${picked.text}"`,
    expression: picked.expression,
    duration: 6000,
  });
}
