import { getMateriStatus } from '../state.js';

const HERO_DEFAULT_CODE = `<h2>Halo, aku Kemed</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`;

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildMiniPreviewSrcdoc(code) {
  return `<!DOCTYPE html>
<html lang="id">
  <head>
    <style>
      body {
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        color: #1E1E1C;
        background: #FAF7F2;
        margin: 0;
        padding: 16px;
        line-height: 1.5;
      }
      h1, h2, h3 {
        font-family: "Fraunces", Georgia, serif;
        margin: 0 0 6px 0;
        font-size: 20px;
      }
      p {
        margin: 0;
        font-size: 13px;
        color: #5C5B57;
      }
    </style>
  </head>
  <body>${code}</body>
</html>`;
}

function renderMateriCard(materi, progress, index) {
  const { status, completedCount, totalCount } = getMateriStatus(materi, progress);
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Komposisi asimetris: kartu ganjil lebih lebar di desktop
  const colSpanClass = index % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5';

  let statusBadge = `<span class="inline-block rounded border-[1.5px] border-ink bg-paper-warm px-2.5 py-0.5 text-[11px] font-bold text-ink-muted">Belum Dibuka</span>`;
  let ctaText = 'Buka Catatan →';

  if (status === 'in-progress') {
    statusBadge = `<span class="inline-block rounded border-[1.5px] border-ink bg-highlighter-soft px-2.5 py-0.5 text-[11px] font-bold text-ink">Sedang Jalan (${completedCount}/${totalCount})</span>`;
    ctaText = 'Lanjut Belajar →';
  } else if (status === 'completed') {
    statusBadge = `<span class="inline-block rounded border-[1.5px] border-ink bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">Tamat +${materi.xpReward} XP</span>`;
    ctaText = 'Baca Ulang →';
  }

  const tagLabel = escapeHtml(materi.trackLabel || materi.tagLabel || `BAB 0${materi.order}`);
  const accent = materi.accentColor || '#3A6B5C';

  return `
    <article
      data-materi-id="${escapeHtml(materi.id)}"
      data-track="${escapeHtml(materi.track || 'html')}"
      data-track-order="${Number(materi.trackOrder ?? materi.order ?? 999)}"
      role="button"
      tabindex="0"
      style="--stagger-index: ${index};"
      class="${colSpanClass} stagger-item tactile-card tactile-card-interactive flex flex-col justify-between rounded-lg bg-white overflow-hidden cursor-pointer focus:outline-none"
    >
      <!-- Strip atas ala index card / tiket belajar -->
      <div>
        <div
          class="flex items-center justify-between border-b-[1.5px] border-ink px-5 py-2.5"
          style="background-color: ${accent}18;"
        >
          <span class="font-mono text-xs font-bold tracking-wider text-ink">
            ${tagLabel}
          </span>
          ${statusBadge}
        </div>

        <div class="p-6">
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
            <span class="rounded bg-paper-warm px-2 py-0.5 border border-ink/20 text-ink">${escapeHtml(materi.badge || 'Pemula')}</span>
            <span>•</span>
            <span>${escapeHtml(materi.estimatedTime || '± 10 Menit')}</span>
            <span>•</span>
            <span class="font-semibold text-sage">+${materi.xpReward} XP</span>
          </div>

          <h3 class="mt-3 font-display text-2xl font-bold text-ink leading-snug">
            ${escapeHtml(materi.title)}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted">
            ${escapeHtml(materi.subtitle)}
          </p>
        </div>
      </div>

      <div class="border-t-[1.5px] border-dashed border-ink/25 bg-paper/60 px-6 py-4">
        <div class="flex items-center justify-between text-xs font-medium text-ink-muted mb-2">
          <span>Progres: ${completedCount} dari ${totalCount} tahap</span>
          <span class="font-mono font-bold text-ink">${percent}%</span>
        </div>
        <div class="h-2.5 w-full overflow-hidden rounded-sm border-[1.5px] border-ink bg-white">
          <div
            class="h-full bg-sage transition-all duration-300"
            style="width: ${percent}%"
          ></div>
        </div>
        <div class="mt-4 flex items-center justify-end text-sm font-bold text-terracotta">
          ${ctaText}
        </div>
      </div>
    </article>
  `;
}

export function renderLanding(materiList, progress) {
  const firstMateriId = materiList[0]?.id || '';

  return `
    <main>
      <!-- Hero Section: Split Layout Asimetris -->
      <section class="border-b-[1.5px] border-ink bg-paper">
        <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <!-- Sisi Kiri -->
          <div class="lg:col-span-6">
            <div class="inline-block -rotate-1 rounded border-[1.5px] border-ink bg-highlighter px-3 py-1 font-mono text-xs font-semibold text-ink shadow-[2px_2px_0px_#1E1E1C]">
              Catatan Belajar Mandiri
            </div>

            <h1 class="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              Ngoding nggak harus sambil pusing. Belajar pelan-pelan, yang penting <span class="stabilo-underline">paham</span>.
            </h1>

            <p class="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              Nggak perlu hafalin istilah ribet di awal. Di BSN kamu baca penjelasan sepotong kecil, langsung ketik kodenya di tempat, dan lihat hasilnya detik itu juga.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-action="start-bab-1"
                data-first-id="${escapeHtml(firstMateriId)}"
                class="tactile-btn rounded-md bg-sage px-6 py-3 text-sm font-bold text-paper cursor-pointer"
              >
                Mulai dari Bab 1 →
              </button>
              <a
                href="#rak-belajar"
                class="text-sm font-bold text-ink underline decoration-[1.5px] underline-offset-4 hover:text-terracotta"
              >
                Lihat rak belajar ↓
              </a>
            </div>
          </div>

          <!-- Sisi Kanan: Mini-Sandbox Interaktif langsung di Hero -->
          <div class="lg:col-span-6">
            <div class="tactile-card rounded-lg bg-white p-5">
              <div class="flex items-center justify-between border-b-[1.5px] border-dashed border-ink/25 pb-3">
                <div>
                  <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
                    Coba Ketik Di Sini
                  </span>
                  <p class="text-xs text-ink-muted mt-0.5">
                    Edit 2 baris HTML di kiri, lihat kartu di kanan langsung berubah.
                  </p>
                </div>
                <span class="rounded border border-ink bg-paper-warm px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
                  live.html
                </span>
              </div>

              <div class="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label for="hero-code-input" class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
                    Kode HTML:
                  </label>
                  <textarea
                    id="hero-code-input"
                    rows="4"
                    spellcheck="false"
                    class="w-full resize-none rounded-md border-[1.5px] border-ink bg-[#1E1E1C] p-3 font-mono text-xs leading-relaxed text-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-highlighter"
                  >${escapeHtml(HERO_DEFAULT_CODE)}</textarea>
                </div>

                <div>
                  <span class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
                    Pratinjau Kartu:
                  </span>
                  <iframe
                    id="hero-live-preview"
                    title="Pratinjau mini HTML"
                    sandbox=""
                    class="h-[106px] w-full rounded-md border-[1.5px] border-ink bg-paper"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Rak Belajar / Daftar Materi (Auto-Generated) -->
      <section id="rak-belajar" class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
              Rak Belajar
            </span>
            <h2 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Pilih Bab yang Mau Dibuka
            </h2>
          </div>
          <p class="text-xs font-medium text-ink-muted">
            Otomatis terisi dari file di <code class="rounded border border-ink/20 bg-white px-1.5 py-0.5 font-mono text-ink">/src/materi/</code>
          </p>
        </div>

        <!-- Tombol Pemilih Jalur (HTML / CSS) -->
        <div class="mt-6 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter jalur belajar">
          <button
            type="button"
            data-track-filter="html"
            aria-pressed="true"
            class="tactile-btn rounded-md bg-ink px-4 py-1.5 font-mono text-xs font-bold text-paper cursor-pointer"
          >
            HTML
          </button>
          <button
            type="button"
            data-track-filter="css"
            aria-pressed="false"
            class="tactile-btn rounded-md bg-white px-4 py-1.5 font-mono text-xs font-bold text-ink hover:bg-paper-warm cursor-pointer"
          >
            CSS
          </button>
          <button
            type="button"
            data-track-filter="js"
            aria-pressed="false"
            class="tactile-btn rounded-md bg-white px-4 py-1.5 font-mono text-xs font-bold text-ink hover:bg-paper-warm cursor-pointer"
          >
            JS
          </button>
        </div>

        <div id="rak-belajar-grid" class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          ${materiList.map((m, idx) => renderMateriCard(m, progress, idx)).join('')}

          <!-- Kartu Kosong Modular -->
          <div
            id="rak-placeholder-card"
            style="--stagger-index: ${materiList.length};"
            class="${materiList.length % 2 === 0 ? 'md:col-span-12' : 'md:col-span-5'} stagger-item flex flex-col items-start justify-center rounded-lg border-2 border-dashed border-ink/40 bg-paper-warm/70 p-6"
          >
            <span class="rounded border border-ink/30 bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">
              MODULAR REGISTRY
            </span>
            <h3 class="mt-3 font-display text-xl font-bold text-ink">
              Bab Berikutnya Menyusul
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Tinggal tambah 1 file <code class="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-ink/20">.js</code> di <code class="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-ink/20">/src/materi/</code> — kartu bab barunya otomatis muncul di rak ini tanpa ubah kode lain.
            </p>
          </div>
        </div>
      </section>

      <!-- Bagian Penjelasan Santai: Layout Editorial 2 Kolom -->
      <section class="border-t-[1.5px] border-ink bg-paper-warm">
        <div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 sm:py-18">
          <div class="md:col-span-5">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Filosofi Catatan
            </span>
            <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl leading-snug">
              Kenapa Formatnya Begini?
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">
              Banyak orang berhenti belajar coding di minggu pertama karena materinya langsung terasa seperti buku kuliah yang tebal. Di sini kita balik polanya.
            </p>
          </div>

          <div class="md:col-span-7 divide-y divide-dashed divide-ink/25 border-t border-b border-dashed border-ink/25">
            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">01</span>
              <div>
                <h3 class="font-bold text-ink">Belajar sepotong demi sepotong</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Satu tahap cuma membahas satu atau dua tag saja. Nggak ada timer, nggak ada poin minus kalau salah ketik.
                </p>
              </div>
            </div>

            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">02</span>
              <div>
                <h3 class="font-bold text-ink">Langsung ketik dan lihat hasilnya</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Setiap penjelasan langsung bersebelahan dengan editor kode dan layar pratinjau. Kalau bingung ngetik kurung siku, tinggal klik tombol bantu sisip tag.
                </p>
              </div>
            </div>

            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">03</span>
              <div>
                <h3 class="font-bold text-ink">Progres tersimpan otomatis di browser</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Nggak perlu bikin akun atau ingat password. Poin XP dan bab yang sudah tamat disimpan rapi di <code class="font-mono text-xs bg-white px-1 rounded border border-ink/20">localStorage</code> browser kamu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Ajakan Ringan ke Pengenalan Kode -->
      <section class="border-t-[1.5px] border-ink bg-paper">
        <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div style="--stagger-index: 0;" class="stagger-item tactile-card flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
                Kamus Visual
              </span>
              <h3 class="mt-1 font-display text-xl font-bold text-ink">
                Masih bingung bedanya <code class="font-mono text-base">class</code>, <code class="font-mono text-base">id</code>, atau <code class="font-mono text-base">style</code>?
              </h3>
              <p class="mt-1 text-sm text-ink-muted">
                Mampir sebentar ke ruang <strong>Pengenalan Kode</strong> buat lihat contoh langsungnya sebelum lanjut ke bab berikutnya.
              </p>
            </div>
            <button
              type="button"
              data-action="open-pengenalan"
              class="tactile-btn shrink-0 rounded-md bg-highlighter px-5 py-2.5 text-sm font-bold text-ink cursor-pointer"
            >
              Buka Pengenalan Kode →
            </button>
          </div>
        </div>
      </section>

      <!-- Footer Minimalis -->
      <footer class="border-t-[1.5px] border-ink bg-paper">
        <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-7 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6">
          <div>
            <div class="font-display font-bold text-sm text-ink">
              BSN — Belajar Sambil Nyantuii
            </div>
            <p class="mt-1.5 max-w-xl leading-relaxed text-ink">
              "ni aku buat buat wahab tp kalo kepake sama orang lain ya alhamdulillah, kalo ada kritik saran ngomong ae langsung lewat ig <span class="font-mono font-bold text-terracotta">@mihhunnn</span>"
              <span class="ml-1 font-bold text-sage">— Dev Ganteng</span>
            </p>
          </div>
          <div class="shrink-0">
            Dibuat dengan sepenuh cinta dan setetes muawani :&gt;
          </div>
        </div>
      </footer>
    </main>
  `;
}

export function bindLandingEvents(container, { onSelectMateri, onOpenPengenalan }) {
  // Hero mini-sandbox real-time update + efek ketik-hapus nama otomatis
  const heroInput = container.querySelector('#hero-code-input');
  const heroPreview = container.querySelector('#hero-live-preview');

  const updateHeroPreview = () => {
    if (heroPreview && heroInput) {
      heroPreview.srcdoc = buildMiniPreviewSrcdoc(heroInput.value);
    }
  };

  if (heroInput && heroPreview) {
    updateHeroPreview();

    const heroNames = ['Kemed', 'Misbah', 'Wahab', 'Leysat', 'Panjul', 'Amba', 'Fuad', 'Rosdin'];
    let nameIndex = 0;
    let charIndex = heroNames[0].length;
    let isDeleting = true;
    let userEdited = false;
    let timerId = null;

    const tickTypewriter = () => {
      if (userEdited || !document.body.contains(heroInput)) return;

      const currentName = heroNames[nameIndex];
      if (isDeleting) {
        charIndex--;
        if (charIndex <= 0) {
          charIndex = 0;
          isDeleting = false;
          nameIndex = (nameIndex + 1) % heroNames.length;
        }
      } else {
        charIndex++;
        if (charIndex >= currentName.length) {
          charIndex = currentName.length;
          isDeleting = true;
          heroInput.value = `<h2>Halo, aku ${currentName.slice(0, charIndex)}</h2>\n<p>Status: Lagi nyantui sambil ngopi</p>`;
          updateHeroPreview();
          timerId = setTimeout(tickTypewriter, 1500);
          return;
        }
      }

      const activeName = heroNames[nameIndex].slice(0, charIndex);
      heroInput.value = `<h2>Halo, aku ${activeName}</h2>\n<p>Status: Lagi nyantui sambil ngopi</p>`;
      updateHeroPreview();

      const delay = isDeleting ? 75 : 115;
      timerId = setTimeout(tickTypewriter, delay);
    };

    timerId = setTimeout(tickTypewriter, 1500);

    heroInput.addEventListener('input', () => {
      userEdited = true;
      if (timerId) clearTimeout(timerId);
      updateHeroPreview();
    });
  }

  // Tombol utama "Mulai dari Bab 1"
  const startBab1Btn = container.querySelector('[data-action="start-bab-1"]');
  if (startBab1Btn) {
    startBab1Btn.addEventListener('click', () => {
      const firstId = startBab1Btn.dataset.firstId;
      if (firstId) {
        onSelectMateri(firstId);
      }
    });
  }

  // Tombol ajakan ke Pengenalan Kode
  container.querySelector('[data-action="open-pengenalan"]')?.addEventListener('click', () => {
    onOpenPengenalan?.();
  });

  // Filter jalur HTML / CSS di Rak Belajar (default: html)
  const trackBtns = container.querySelectorAll('[data-track-filter]');
  const materiCards = container.querySelectorAll('[data-materi-id]');
  const placeholderCard = container.querySelector('#rak-placeholder-card');

  const applyTrackFilter = (selected, animate = true) => {
    trackBtns.forEach((b) => {
      const isActive = b.dataset.trackFilter === selected;
      b.setAttribute('aria-pressed', String(isActive));
      b.classList.toggle('bg-ink', isActive);
      b.classList.toggle('text-paper', isActive);
      b.classList.toggle('bg-white', !isActive);
      b.classList.toggle('text-ink', !isActive);
    });

    const matchedCards = [];
    materiCards.forEach((card) => {
      const cardTrack = card.dataset.track || 'html';
      const match = cardTrack === selected || cardTrack === 'html-css';
      card.classList.toggle('hidden', !match);
      if (match) {
        matchedCards.push(card);
      }
    });

    matchedCards.sort(
      (a, b) => Number(a.dataset.trackOrder || 999) - Number(b.dataset.trackOrder || 999)
    );

    let visibleIdx = 0;
    matchedCards.forEach((card) => {
      card.style.order = String(visibleIdx);
      card.classList.remove('md:col-span-7', 'md:col-span-5');
      card.classList.add(visibleIdx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5');
      card.style.setProperty('--stagger-index', String(visibleIdx++));
      if (animate) {
        card.classList.remove('stagger-item');
        void card.offsetWidth;
        card.classList.add('stagger-item');
      }
    });

    if (placeholderCard) {
      placeholderCard.style.order = String(visibleIdx);
      placeholderCard.classList.remove('md:col-span-12', 'md:col-span-5');
      placeholderCard.classList.add(visibleIdx % 2 === 0 ? 'md:col-span-12' : 'md:col-span-5');
      placeholderCard.style.setProperty('--stagger-index', String(visibleIdx));
      if (animate) {
        placeholderCard.classList.remove('stagger-item');
        void placeholderCard.offsetWidth;
        placeholderCard.classList.add('stagger-item');
      }
    }
  };

  applyTrackFilter('html', false);

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTrackFilter(btn.dataset.trackFilter, true);
    });
  });

  // Kartu materi di Rak Belajar
  container.querySelectorAll('[data-materi-id]').forEach((card) => {
    const open = () => onSelectMateri(card.dataset.materiId);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}
