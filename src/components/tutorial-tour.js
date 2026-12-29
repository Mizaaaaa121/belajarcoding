import { getKiboSvg } from '../assets/kibo-expressions.js';

const VISITED_KEY = 'bsn_visited_v1';
let activeTourCleanup = null;

const TOUR_STEPS = [
  {
    selector: null,
    title: 'Halo Bro!',
    text: 'selamat datang bro, makasih ya udh mau klik linknya, skrg ayo belajar',
    expression: 'senyum',
  },
  {
    selector: '[data-nav-view="landing"]',
    title: '1. Rak Belajar',
    text: 'Di sini pusat semua bab belajar (HTML, CSS, dan JS). Kalau lagi nyasar, klik aja tombol ini buat balik ke beranda.',
    expression: 'penasaran',
  },
  {
    selector: '[data-nav-view="pengenalan"]',
    title: '2. Pengenalan Kode',
    text: 'Lupa bedanya class, id, atau style? Masuk ke sini buat lihat kamus visual cepat sebelum mulai ngoding.',
    expression: 'penasaran',
  },
  {
    selector: '[data-nav-view="ui-styles"]',
    title: '3. Macam-Macam UI Style',
    text: 'Penasaran sama gaya desain web seperti Claymorphism atau Neubrutalism? Coba langsung di halaman ini.',
    expression: 'ketawa',
  },
  {
    selector: '#nav-xp-text',
    title: '4. Poin XP & Progres',
    text: 'Tiap kamu menyelesaikan tahap atau bab, Poin XP-mu nambah otomatis dan tersimpan di browser.',
    expression: 'senyum',
  },
  {
    selector: '#hero-code-input',
    title: '5. Mini-Sandbox Hero',
    text: 'Mau pemanasan dulu? Langsung edit kode HTML di kotak hitam ini, hasilnya langsung muncul di sebelahnya.',
    expression: 'penasaran',
  },
  {
    selector: '#rak-belajar',
    title: '6. Pilih Jalur & Mulai!',
    text: 'Pilih jalur HTML, CSS, atau JS di Rak Belajar, lalu klik kartu Bab 01 buat mulai nyantui. Gas!',
    expression: 'senyum',
  },
];

export function hasVisitedBefore() {
  try {
    return localStorage.getItem(VISITED_KEY) === '1';
  } catch {
    return true;
  }
}

export function markVisited() {
  try {
    localStorage.setItem(VISITED_KEY, '1');
  } catch {
    // Abaikan jika storage diblokir
  }
}

export function stopTutorialTour() {
  if (activeTourCleanup) {
    activeTourCleanup();
    activeTourCleanup = null;
  }
}

export function startTutorialTour() {
  stopTutorialTour();

  const overlay = document.createElement('div');
  overlay.id = 'bsn-tutorial-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Tutorial Pengenalan BSN');

  overlay.innerHTML = `
    <div id="bsn-tutorial-dim" class="fixed inset-0 z-[70] bg-ink/65 transition-opacity duration-200"></div>
    <div id="bsn-tutorial-spotlight" class="pointer-events-none fixed z-[71] hidden rounded-lg border-2 border-highlighter transition-all duration-200"></div>
    <div id="bsn-tutorial-card" class="fixed z-[72] w-[calc(100vw-2rem)] max-w-sm"></div>
  `;

  document.body.appendChild(overlay);

  const dimEl = overlay.querySelector('#bsn-tutorial-dim');
  const spotEl = overlay.querySelector('#bsn-tutorial-spotlight');
  const cardEl = overlay.querySelector('#bsn-tutorial-card');

  let stepIndex = 0;

  const finishTour = () => {
    markVisited();
    stopTutorialTour();
  };

  const positionStep = () => {
    const step = TOUR_STEPS[stepIndex];
    const target = step.selector ? document.querySelector(step.selector) : null;

    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const rect = target.getBoundingClientRect();
      const pad = 6;

      dimEl.classList.add('hidden');
      spotEl.classList.remove('hidden');
      spotEl.style.top = `${Math.max(4, rect.top - pad)}px`;
      spotEl.style.left = `${Math.max(4, rect.left - pad)}px`;
      spotEl.style.width = `${rect.width + pad * 2}px`;
      spotEl.style.height = `${rect.height + pad * 2}px`;

      // Posisikan kartu dialog di bawah atau atas target
      const spaceBelow = window.innerHeight - rect.bottom;
      if (spaceBelow > 210) {
        cardEl.style.top = `${Math.min(window.innerHeight - 210, rect.bottom + 14)}px`;
        cardEl.style.bottom = 'auto';
      } else {
        cardEl.style.top = 'auto';
        cardEl.style.bottom = `${Math.min(window.innerHeight - 210, window.innerHeight - rect.top + 14)}px`;
      }
      cardEl.style.left = `${Math.max(16, Math.min(window.innerWidth - 390, rect.left))}px`;
      cardEl.style.transform = 'none';
    } else {
      dimEl.classList.remove('hidden');
      spotEl.classList.add('hidden');
      cardEl.style.top = '50%';
      cardEl.style.left = '50%';
      cardEl.style.bottom = 'auto';
      cardEl.style.transform = 'translate(-50%, -50%)';
    }
  };

  const renderStep = () => {
    const step = TOUR_STEPS[stepIndex];
    const isLast = stepIndex === TOUR_STEPS.length - 1;

    cardEl.innerHTML = `
      <div class="tactile-card rounded-lg bg-white p-4">
        <div class="flex items-start gap-3">
          <div class="shrink-0 rounded-md border-[1.5px] border-ink bg-paper p-1">
            ${getKiboSvg(step.expression, 'bsn-mascot-pixel h-11 w-11')}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] font-bold uppercase tracking-wider text-terracotta">
                Kibo • ${stepIndex + 1}/${TOUR_STEPS.length}
              </span>
              <button
                type="button"
                data-tour-skip
                class="font-mono text-[11px] font-bold text-ink-muted hover:text-ink cursor-pointer"
              >
                Lewati
              </button>
            </div>
            <h3 class="mt-0.5 font-display text-base font-bold text-ink">
              ${step.title}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-ink-muted">
              ${step.text}
            </p>
          </div>
        </div>
        <div class="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            data-tour-next
            class="tactile-btn rounded-md bg-sage px-4 py-1.5 text-xs font-bold text-paper cursor-pointer"
          >
            ${isLast ? 'Siap Belajar! →' : 'Lanjut →'}
          </button>
        </div>
      </div>
    `;

    cardEl.querySelector('[data-tour-skip]')?.addEventListener('click', finishTour);
    cardEl.querySelector('[data-tour-next]')?.addEventListener('click', () => {
      if (isLast) {
        finishTour();
      } else {
        stepIndex += 1;
        renderStep();
        positionStep();
      }
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      finishTour();
    }
  };

  const handleResize = () => positionStep();

  document.addEventListener('keydown', handleKeyDown);
  window.addEventListener('resize', handleResize);

  renderStep();
  positionStep();

  activeTourCleanup = () => {
    document.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('resize', handleResize);
    overlay.remove();
  };
}
