function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderPengenalanCard(item, index) {
  const colSpanClass = index % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5';
  const defaultControl = item.controls[0];
  const initialStyle = `${item.previewConfig.baseStyle} ${defaultControl?.style || ''}`;
  const initialHtml = defaultControl?.htmlExample || item.htmlExample;
  const initialCss = defaultControl?.cssExample || item.cssExample;

  return `
    <article
      data-pengenalan-card="${escapeHtml(item.id)}"
      data-category="${escapeHtml(item.category)}"
      style="--stagger-index: ${index};"
      class="${colSpanClass} stagger-item tactile-card flex flex-col justify-between bg-paper overflow-hidden"
    >
      <div>
        <div class="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper-warm/70 px-5 py-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold tracking-wider text-terracotta">
              ${escapeHtml(item.category)}
            </span>
            <span class="rounded-lg bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink shadow-2xs">
              ${escapeHtml(item.selectorBadge || '')}
            </span>
          </div>
          <button
            type="button"
            data-copy-snippet="${escapeHtml(item.id)}"
            class="tactile-btn shrink-0 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-ink cursor-pointer"
          >
            Salin Cuplikan
          </button>
        </div>

        <div class="p-5">
          <h3 class="font-display text-xl font-bold text-ink leading-snug">
            ${escapeHtml(item.title)}
          </h3>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            ${escapeHtml(item.summary)}
          </p>

          <!-- Kapan dipakai & kapan dihindari -->
          <div class="mt-3 rounded-md border border-dashed border-ink/30 bg-paper p-3 text-xs leading-relaxed text-ink-muted space-y-1">
            <p><strong class="text-sage">Kapan dipakai:</strong> ${escapeHtml(item.whenToUse)}</p>
            <p><strong class="text-terracotta">Kapan dihindari:</strong> ${escapeHtml(item.whenToAvoid)}</p>
          </div>

          <!-- Kontrol Coba Cepat -->
          <div class="mt-4">
            <span class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
              Coba klik opsi:
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${item.controls
                .map(
                  (ctrl, cIdx) => `
                <button
                  type="button"
                  data-ctrl-card="${escapeHtml(item.id)}"
                  data-ctrl-index="${cIdx}"
                  class="rounded border-[1.5px] border-ink px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                    cIdx === 0
                      ? 'bg-sage text-paper'
                      : 'bg-paper text-ink hover:bg-paper-warm'
                  }"
                >
                  ${escapeHtml(ctrl.label)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- Pratinjau Mini -->
          <div class="mt-4 rounded-md border-[1.5px] border-dashed border-ink/35 bg-paper p-3">
            <div
              data-preview-box="${escapeHtml(item.id)}"
              style="${escapeHtml(initialStyle)}"
              class="transition-all duration-150"
            >
              ${escapeHtml(item.previewConfig.sampleText)}
            </div>
          </div>
        </div>
      </div>

      <!-- Pasangan Kode HTML + CSS -->
      <div class="border-t-[1.5px] border-ink bg-[#1E1E1C] px-5 py-3.5 space-y-2.5">
        <div>
          <span class="block font-mono text-[10px] uppercase tracking-wider text-highlighter mb-1">
            HTML
          </span>
          <pre
            data-html-box="${escapeHtml(item.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper"
          >${escapeHtml(initialHtml)}</pre>
        </div>
        <div class="border-t border-white/15 pt-2.5">
          <span class="block font-mono text-[10px] uppercase tracking-wider text-highlighter mb-1">
            CSS
          </span>
          <pre
            data-css-box="${escapeHtml(item.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper/90"
          >${escapeHtml(initialCss)}</pre>
        </div>
      </div>
    </article>
  `;
}

export function renderPengenalan(items) {
  const categories = ['Semua', ...new Set(items.map((item) => item.category))];

  return `
    <main id="pengenalan-kode" class="bg-paper min-h-[calc(100vh-65px)] rounded-t-3xl border-t-[1.5px] border-white/70 shadow-[0_-8px_24px_rgba(78,70,60,0.12)]">
      <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div class="mb-6">
          <button
            type="button"
            data-action="back-home"
            class="tactile-btn rounded-md bg-paper-warm px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            ← Balik ke Beranda
          </button>
        </div>

        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Kamus Visual
            </span>
            <h2 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Pengenalan Kode
            </h2>
          </div>
          <p class="max-w-md text-xs font-medium leading-relaxed text-ink-muted">
            Kenali cara menata tampilan lewat <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">style</code>, <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">class</code>, <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">id</code>, selector atribut, pseudo, hingga variabel CSS.
          </p>
        </div>

        <!-- Filter Kategori Ringan -->
        <div class="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori Pengenalan Kode">
          ${categories
            .map(
              (cat, idx) => `
            <button
              type="button"
              data-filter-category="${escapeHtml(cat)}"
              class="rounded-md border-[1.5px] border-ink px-3 py-1 font-mono text-xs font-bold transition cursor-pointer ${
                idx === 0
                  ? 'bg-ink text-paper'
                  : 'bg-white text-ink hover:bg-paper-warm'
              }"
            >
              ${escapeHtml(cat)}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          ${items.map((item, idx) => renderPengenalanCard(item, idx)).join('')}
        </div>
      </div>
    </main>
  `;
}

export function bindPengenalanEvents(container, items, { onBackHome } = {}) {
  const itemMap = new Map(items.map((item) => [item.id, item]));
  const sheetEl = container.querySelector('#pengenalan-kode');

  const handleKeyDown = (e) => {
    if (!sheetEl || !document.body.contains(sheetEl)) {
      document.removeEventListener('keydown', handleKeyDown);
      return;
    }
    if (e.key === 'Escape') {
      document.removeEventListener('keydown', handleKeyDown);
      onBackHome?.();
    }
  };

  document.addEventListener('keydown', handleKeyDown);

  container.querySelector('[data-action="back-home"]')?.addEventListener('click', () => {
    document.removeEventListener('keydown', handleKeyDown);
    onBackHome?.();
  });

  // Filter kategori
  const filterBtns = container.querySelectorAll('[data-filter-category]');
  const cards = container.querySelectorAll('[data-pengenalan-card]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filterCategory;

      filterBtns.forEach((b) => {
        b.classList.remove('bg-ink', 'text-paper');
        b.classList.add('bg-white', 'text-ink');
      });
      btn.classList.remove('bg-white', 'text-ink');
      btn.classList.add('bg-ink', 'text-paper');

      let visibleIdx = 0;
      cards.forEach((card) => {
        const match = selected === 'Semua' || card.dataset.category === selected;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.style.setProperty('--stagger-index', String(visibleIdx++));
          card.classList.remove('stagger-item');
          void card.offsetWidth;
          card.classList.add('stagger-item');
        }
      });
    });
  });

  // Kontrol coba cepat
  container.querySelectorAll('[data-ctrl-card]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cardId = btn.dataset.ctrlCard;
      const ctrlIdx = Number(btn.dataset.ctrlIndex);
      const item = itemMap.get(cardId);
      const ctrl = item?.controls[ctrlIdx];
      if (!item || !ctrl) return;

      const previewBox = container.querySelector(`[data-preview-box="${cardId}"]`);
      const htmlBox = container.querySelector(`[data-html-box="${cardId}"]`);
      const cssBox = container.querySelector(`[data-css-box="${cardId}"]`);

      if (previewBox) {
        previewBox.setAttribute('style', `${item.previewConfig.baseStyle} ${ctrl.style}`);
      }
      if (htmlBox) {
        htmlBox.textContent = ctrl.htmlExample || item.htmlExample;
      }
      if (cssBox) {
        cssBox.textContent = ctrl.cssExample || item.cssExample;
      }

      container.querySelectorAll(`[data-ctrl-card="${cardId}"]`).forEach((b) => {
        b.classList.remove('bg-sage', 'text-paper');
        b.classList.add('bg-paper', 'text-ink');
      });
      btn.classList.remove('bg-paper', 'text-ink');
      btn.classList.add('bg-sage', 'text-paper');
    });
  });

  // Tombol Salin Cuplikan (HTML + CSS)
  container.querySelectorAll('[data-copy-snippet]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cardId = btn.dataset.copySnippet;
      const htmlText = container.querySelector(`[data-html-box="${cardId}"]`)?.textContent || '';
      const cssText = container.querySelector(`[data-css-box="${cardId}"]`)?.textContent || '';
      const combined = `<!-- HTML -->\n${htmlText}\n\n/* CSS */\n${cssText}`;
      if (!htmlText && !cssText) return;

      try {
        await navigator.clipboard.writeText(combined);
        const original = btn.textContent;
        btn.textContent = 'Tersalin!';
        btn.classList.add('bg-sage-soft');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('bg-sage-soft');
        }, 1400);
      } catch {
        btn.textContent = 'Gagal salin';
        setTimeout(() => {
          btn.textContent = 'Salin Cuplikan';
        }, 1400);
      }
    });
  });
}
