function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderUiStyles(styles, activeStyle = 'default') {
  const current = styles.find((s) => s.id === activeStyle);
  const activeLabel = current ? current.name : 'Default (Tactile Indie)';

  return `
    <main id="ui-styles-view" data-ui-style="${escapeHtml(activeStyle)}" class="min-h-[calc(100vh-65px)] transition-colors duration-200">
      <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-action="back-home"
            class="tactile-btn rounded-md bg-paper-warm px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            ← Balik ke Beranda
          </button>

          <button
            type="button"
            data-action="reset-ui-style"
            class="tactile-btn rounded-md bg-white px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            Reset Semula
          </button>
        </div>

        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Eksplorasi Visual
            </span>
            <h1 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Macam-Macam UI Style
            </h1>
          </div>
          <p class="max-w-md text-xs font-medium leading-relaxed text-ink-muted">
            Kenali perbedaan gaya desain antarmuka. Klik <strong>Pakai di Halaman Ini</strong> pada kartu mana saja untuk mencoba suasananya langsung di halaman ini.
          </p>
        </div>

        <!-- Stage Preview -->
        <section class="ui-style-stage mt-6 rounded-lg border-[1.5px] border-ink bg-white p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Stage Preview Aktif
              </span>
              <h2 id="ui-style-active-name" class="mt-1 font-display text-xl font-bold text-ink">
                ${escapeHtml(activeLabel)}
              </h2>
              <p id="ui-style-active-analogy" class="mt-1 text-sm text-ink-muted">
                ${escapeHtml(current ? current.analogy : 'Pilih salah satu kartu di bawah untuk melihat perubahan gaya pada stage dan kartu di halaman ini.')}
              </p>
            </div>
            <span class="rounded border border-ink/30 bg-paper-warm px-2.5 py-1 font-mono text-xs font-bold text-ink">
              Scoped: #ui-styles-view
            </span>
          </div>
        </section>

        <!-- Daftar Kartu Gaya UI -->
        <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${styles
            .map(
              (item, idx) => `
            <article
              style="--stagger-index: ${idx};"
              class="ui-style-card stagger-item flex flex-col justify-between rounded-lg border-[1.5px] border-ink bg-white p-5"
            >
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="font-mono text-[10px] font-bold text-ink-muted">
                      0${idx + 1}
                    </span>
                    <h3 class="font-display text-lg font-bold text-ink leading-snug">
                      ${escapeHtml(item.name)}
                    </h3>
                  </div>
                  <button
                    type="button"
                    data-toggle-code="${escapeHtml(item.id)}"
                    aria-pressed="false"
                    aria-label="Lihat contoh kode"
                    title="Lihat contoh kode"
                    class="ui-code-toggle shrink-0 flex items-center justify-center rounded-full border-[1.5px] border-ink bg-paper-warm font-mono text-[11px] font-bold text-ink cursor-pointer"
                  >
                    &lt;/&gt;
                  </button>
                </div>

                <!-- Sisi Pengertian -->
                <div data-card-front="${escapeHtml(item.id)}">
                  <p class="mt-2 text-xs leading-relaxed text-ink-muted">
                    ${escapeHtml(item.analogy)}
                  </p>

                  <ul class="mt-3 space-y-1 text-xs text-ink">
                    ${item.traits
                      .map(
                        (t) => `<li class="flex items-center gap-1.5"><span class="text-sage font-bold">•</span> ${escapeHtml(t)}</li>`
                      )
                      .join('')}
                  </ul>

                  <!-- Mini-Card Contoh -->
                  <div class="ui-mini-sample mt-4 rounded-md border border-ink/25 bg-paper p-3">
                    <div class="text-xs font-bold text-ink">${escapeHtml(item.sampleTitle)}</div>
                    <div class="mt-0.5 text-[11px] text-ink-muted">${escapeHtml(item.sampleText)}</div>
                  </div>
                </div>

                <!-- Sisi Contoh Kode -->
                <div data-card-code="${escapeHtml(item.id)}" class="ui-code-panel hidden mt-3">
                  <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-sage mb-1.5">
                    Contoh CSS
                  </span>
                  <pre class="overflow-x-auto rounded-md border-[1.5px] border-ink bg-[#1E1E1C] p-3 font-mono text-[11px] leading-relaxed text-paper"><code>${escapeHtml(item.codeSnippet)}</code></pre>
                </div>
              </div>

              <div class="mt-5 flex items-center gap-2 pt-3 border-t border-dashed border-ink/20">
                <button
                  type="button"
                  data-apply-style="${escapeHtml(item.id)}"
                  class="tactile-btn flex-1 rounded-md bg-sage px-3 py-2 text-xs font-bold text-paper cursor-pointer"
                >
                  Pakai di Halaman Ini
                </button>
                <button
                  type="button"
                  data-action="reset-ui-style"
                  class="rounded-md border-[1.5px] border-ink bg-paper-warm px-2.5 py-2 text-xs font-bold text-ink hover:bg-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </main>
  `;
}

export function bindUiStylesEvents(container, styles, { onBackHome, onStyleChange } = {}) {
  const viewEl = container.querySelector('#ui-styles-view');
  const nameEl = container.querySelector('#ui-style-active-name');
  const analogyEl = container.querySelector('#ui-style-active-analogy');
  const styleMap = new Map(styles.map((s) => [s.id, s]));

  const applyStyle = (styleId) => {
    if (!viewEl) return;
    viewEl.setAttribute('data-ui-style', styleId);
    const info = styleMap.get(styleId);
    if (nameEl) {
      nameEl.textContent = info ? info.name : 'Default (Tactile Indie)';
    }
    if (analogyEl) {
      analogyEl.textContent = info
        ? info.analogy
        : 'Pilih salah satu kartu di bawah untuk melihat perubahan gaya pada stage dan kartu di halaman ini.';
    }
    onStyleChange?.(styleId);
  };

  container.querySelector('[data-action="back-home"]')?.addEventListener('click', () => {
    onBackHome?.();
  });

  container.querySelectorAll('[data-action="reset-ui-style"]').forEach((btn) => {
    btn.addEventListener('click', () => applyStyle('default'));
  });

  container.querySelectorAll('[data-apply-style]').forEach((btn) => {
    btn.addEventListener('click', () => applyStyle(btn.dataset.applyStyle));
  });

  // Toggle sisi pengertian <-> contoh kode per kartu (default false)
  const showCodeMap = new Map();
  container.querySelectorAll('[data-toggle-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.toggleCode;
      const nextState = !showCodeMap.get(cardId);
      showCodeMap.set(cardId, nextState);

      const frontEl = container.querySelector(`[data-card-front="${cardId}"]`);
      const codeEl = container.querySelector(`[data-card-code="${cardId}"]`);

      frontEl?.classList.toggle('hidden', nextState);
      codeEl?.classList.toggle('hidden', !nextState);

      btn.setAttribute('aria-pressed', String(nextState));
      btn.setAttribute('aria-label', nextState ? 'Lihat pengertian' : 'Lihat contoh kode');
      btn.setAttribute('title', nextState ? 'Lihat pengertian' : 'Lihat contoh kode');
      btn.classList.toggle('bg-ink', nextState);
      btn.classList.toggle('text-paper', nextState);
      btn.classList.toggle('bg-paper-warm', !nextState);
      btn.classList.toggle('text-ink', !nextState);
    });
  });
}
