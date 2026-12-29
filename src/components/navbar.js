/**
 * Navbar Sederhana BSN
 * Gaya meja kerja indie: border solid, tanpa blur, fokus pada identitas & Poin XP.
 */
export function renderNavbar(progress, activeView = 'landing') {
  const isLanding = activeView === 'landing';
  const isPengenalan = activeView === 'pengenalan';

  return `
    <header class="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          data-action="go-home"
          class="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          title="Balik ke Beranda"
        >
          <span class="tactile-btn flex h-9 w-9 items-center justify-center rounded-md bg-sage font-display text-lg font-bold text-paper">
            B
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

        <nav class="flex items-center gap-3 sm:gap-5" aria-label="Navigasi utama">
          <button
            type="button"
            data-nav-view="landing"
            class="text-xs font-bold underline decoration-[1.5px] underline-offset-4 transition cursor-pointer ${
              isLanding ? 'text-terracotta decoration-terracotta' : 'text-ink decoration-transparent hover:decoration-ink'
            }"
          >
            Rak Belajar
          </button>
          <button
            type="button"
            data-nav-view="pengenalan"
            class="text-xs font-bold underline decoration-[1.5px] underline-offset-4 transition cursor-pointer ${
              isPengenalan ? 'text-terracotta decoration-terracotta' : 'text-ink decoration-transparent hover:decoration-ink'
            }"
          >
            Pengenalan Kode
          </button>
        </nav>

        <div class="flex items-center gap-2.5">
          <div
            class="flex items-center gap-2 rounded-md border-[1.5px] border-ink bg-highlighter-soft px-3 py-1.5 text-xs font-bold text-ink"
            title="Total Poin XP yang sudah terkumpul"
          >
            <span class="inline-block h-2 w-2 rounded-full bg-terracotta"></span>
            <span>Poin XP: ${progress.xp}</span>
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

export function bindNavbarEvents(container, { onGoHome, onOpenPengenalan, onResetProgress }) {
  container.querySelectorAll('[data-action="go-home"]').forEach((btn) => {
    btn.addEventListener('click', () => onGoHome());
  });

  container.querySelector('[data-nav-view="landing"]')?.addEventListener('click', () => {
    onGoHome();
  });

  container.querySelector('[data-nav-view="pengenalan"]')?.addEventListener('click', () => {
    onOpenPengenalan?.();
  });

  const resetBtn = container.querySelector('[data-action="request-reset"]');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      onResetProgress();
    });
  }
}
