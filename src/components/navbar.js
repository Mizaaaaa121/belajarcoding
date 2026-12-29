import mascotUrl from '../assets/mascot-kibo-pixel.svg';

/**
 * Navbar Sederhana BSN
 * Gaya meja kerja indie: border solid, tanpa blur, fokus pada identitas & Poin XP.
 */
export function renderNavbar(progress, activeView = 'landing') {
  const isLanding = activeView === 'landing';
  const isPengenalan = activeView === 'pengenalan';
  const isUiStyles = activeView === 'ui-styles';

  return `
    <header class="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          data-action="go-home"
          class="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          title="Balik ke Beranda"
        >
          <span class="tactile-btn flex h-9 w-9 items-center justify-center overflow-hidden rounded-md bg-paper">
            <img
              src="${mascotUrl}"
              alt="Maskot BSN"
              width="32"
              height="32"
              class="bsn-mascot-pixel h-8 w-8"
            />
          </span>
          <div>
            <span class="block font-display text-lg font-bold tracking-tight text-ink leading-none">
              BSN
            </span>
            <span class="block text-[11px] font-medium text-ink-muted mt-0.5">
              Belajar Sambil Nyantuii
            </span>
          </div>
        </button>

        <nav class="relative flex items-center gap-3 sm:gap-5" aria-label="Navigasi utama">
          <button
            type="button"
            data-nav-view="landing"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${
              isLanding ? 'text-terracotta' : 'text-ink hover:text-terracotta'
            }"
          >
            Rak Belajar
          </button>
          <button
            type="button"
            data-nav-view="pengenalan"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${
              isPengenalan ? 'text-terracotta' : 'text-ink hover:text-terracotta'
            }"
          >
            Pengenalan Kode
          </button>
          <button
            type="button"
            data-nav-view="ui-styles"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${
              isUiStyles ? 'text-terracotta' : 'text-ink hover:text-terracotta'
            }"
          >
            UI Style
          </button>
          <span
            id="nav-sliding-underline"
            aria-hidden="true"
            class="pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full bg-terracotta transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style="width: 0px; transform: translateX(0px); opacity: 0;"
          ></span>
        </nav>

        <div class="flex items-center gap-2.5">
          <div
            class="flex items-center gap-2 rounded-md border-[1.5px] border-ink bg-highlighter-soft px-3 py-1.5 text-xs font-bold text-ink"
            title="Total Poin XP yang sudah terkumpul"
          >
            <span class="inline-block h-2 w-2 rounded-full bg-terracotta"></span>
            <span id="nav-xp-text">Poin XP: ${progress.xp}</span>
          </div>

          <button
            type="button"
            data-action="request-reset"
            class="rounded-md border-[1.5px] border-ink bg-paper-warm px-2.5 py-1.5 text-xs font-semibold text-ink-muted transition hover:bg-terracotta-soft hover:text-ink cursor-pointer"
            title="Hapus progres belajar dari browser"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  `;
}

export function updateNavbarState(container, progress, activeView = 'landing') {
  const xpEl = container.querySelector('#nav-xp-text');
  if (xpEl) {
    xpEl.textContent = `Poin XP: ${progress.xp}`;
  }

  const navButtons = container.querySelectorAll('[data-nav-view]');
  let activeBtn = null;
  navButtons.forEach((btn) => {
    const isActive = btn.dataset.navView === activeView;
    btn.classList.toggle('text-terracotta', isActive);
    btn.classList.toggle('text-ink', !isActive);
    if (isActive) activeBtn = btn;
  });

  const underline = container.querySelector('#nav-sliding-underline');
  if (!underline) return;

  if (activeBtn) {
    underline.style.opacity = '1';
    underline.style.width = `${activeBtn.offsetWidth}px`;
    underline.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  } else {
    underline.style.opacity = '0';
  }
}

export function bindNavbarEvents(container, { onGoHome, onOpenPengenalan, onOpenUiStyles, onResetProgress }) {
  container.querySelectorAll('[data-action="go-home"]').forEach((btn) => {
    btn.addEventListener('click', () => onGoHome());
  });

  container.querySelector('[data-nav-view="landing"]')?.addEventListener('click', () => {
    onGoHome();
  });

  container.querySelector('[data-nav-view="pengenalan"]')?.addEventListener('click', () => {
    onOpenPengenalan?.();
  });

  container.querySelector('[data-nav-view="ui-styles"]')?.addEventListener('click', () => {
    onOpenUiStyles?.();
  });

  const resetBtn = container.querySelector('[data-action="request-reset"]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      onResetProgress();
    });
  }
}
