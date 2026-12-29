import { isLessonCompleted, loadProgress, markLessonComplete } from '../state.js';
import { launchConfetti } from '../utils/confetti.js';

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildPlaygroundPreview(code, track = 'html') {
  if (track === 'js') {
    return `<!DOCTYPE html>
<html lang="id">
  <head>
    <style>
      body {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        color: #1E1E1C;
        background: #FAF7F2;
        margin: 0;
        padding: 18px;
        font-size: 12px;
        line-height: 1.6;
      }
      .note {
        border: 1.5px dashed #1E1E1C;
        background: #F3EFE6;
        padding: 12px;
        border-radius: 6px;
      }
    </style>
  </head>
  <body>
    <div class="note">
      <strong>Mode Latihan JavaScript</strong><br />
      Ketik kodemu di editor, lalu klik <strong>Cek Hasilnya</strong> untuk menguji logika secara terisolasi.
    </div>
  </body>
</html>`;
  }

  return `<!DOCTYPE html>
<html lang="id">
  <head>
    <style>
      * { box-sizing: border-box; }
      body {
        font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        color: #1E1E1C;
        background: #FAF7F2;
        margin: 0;
        padding: 20px;
        line-height: 1.6;
      }
      h1, h2, h3 {
        font-family: "Fraunces", Georgia, serif;
        margin: 0 0 10px 0;
        color: #1E1E1C;
      }
      p { margin: 0 0 12px 0; color: #5C5B57; }
      button {
        font-family: inherit;
        background: #3A6B5C;
        color: #FAF7F2;
        border: 1.5px solid #1E1E1C;
        box-shadow: 2px 2px 0px #1E1E1C;
        padding: 8px 14px;
        border-radius: 6px;
        font-weight: 700;
        cursor: pointer;
        margin-right: 8px;
      }
      button:active {
        transform: translate(1px, 1px);
        box-shadow: 1px 1px 0px #1E1E1C;
      }
      a {
        color: #D96B43;
        font-weight: 700;
        text-decoration: underline;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 12px;
        font-size: 13px;
      }
      th, td {
        border: 1.5px solid #1E1E1C;
        padding: 6px 10px;
        text-align: left;
      }
      th {
        background: #F3EFE6;
        font-weight: 700;
      }
      form {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      label {
        font-size: 13px;
        font-weight: 700;
      }
      input, textarea {
        font-family: inherit;
        font-size: 13px;
        padding: 7px 10px;
        border: 1.5px solid #1E1E1C;
        border-radius: 6px;
        background: #FFFFFF;
      }
    </style>
  </head>
  <body>${code}</body>
</html>`;
}

/**
 * Menyisipkan tag ke posisi kursor di dalam textarea editor.
 */
function insertTagAtCursor(textarea, tagSnippet) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const selected = textarea.value.slice(start, end);

  let inserted = tagSnippet;
  let cursorOffset = tagSnippet.length;

  const closeIdx = tagSnippet.indexOf('></');
  if (closeIdx !== -1) {
    const openPart = tagSnippet.slice(0, closeIdx + 1);
    const closePart = tagSnippet.slice(closeIdx + 1);
    inserted = `${openPart}${selected}${closePart}`;
    cursorOffset = openPart.length + selected.length;
  }

  textarea.value =
    textarea.value.slice(0, start) + inserted + textarea.value.slice(end);
  textarea.focus();
  textarea.setSelectionRange(start + cursorOffset, start + cursorOffset);
  textarea.dispatchEvent(new Event('input'));
}

export function renderPlayground(materi, lessonIndex) {
  const progress = loadProgress();
  const lesson = materi.lessons[lessonIndex];
  const isLastLesson = lessonIndex === materi.lessons.length - 1;
  const alreadyDone = isLessonCompleted(materi.id, lesson.id, progress);

  return `
    <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <!-- Top Bar Playground -->
      <div class="tactile-card flex flex-col gap-4 rounded-lg bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-action="back-home"
            class="tactile-btn rounded-md bg-paper-warm px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            ← Balik ke Beranda
          </button>
          <div>
            <span class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
              ${escapeHtml(materi.tagLabel || `BAB 0${materi.order}`)}
            </span>
            <h1 class="font-display text-lg font-bold text-ink leading-tight">
              ${escapeHtml(materi.title)}
            </h1>
          </div>
        </div>

        <!-- Stepper Tahapan -->
        <div class="flex flex-wrap items-center gap-2">
          ${materi.lessons
            .map((l, idx) => {
              const done = isLessonCompleted(materi.id, l.id, progress);
              const active = idx === lessonIndex;
              let cls = 'bg-paper text-ink-muted hover:bg-paper-warm';
              if (active) {
                cls = 'bg-sage text-paper shadow-[2px_2px_0px_#1E1E1C]';
              } else if (done) {
                cls = 'bg-sage-soft text-sage';
              }
              return `
                <button
                  type="button"
                  data-lesson-step="${idx}"
                  class="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink px-3 py-1.5 text-xs font-bold transition cursor-pointer ${cls}"
                >
                  <span class="font-mono">${done && !active ? '✓' : idx + 1}</span>
                  <span class="hidden md:inline">${escapeHtml(l.shortLabel || `Tahap ${idx + 1}`)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <!-- 3-Pane Ruang Belajar -->
      <div class="mt-6 grid gap-5 lg:grid-cols-12">
        <!-- Panel Kiri: Instruksi ala Teman Sebangku -->
        <section style="--stagger-index: 0;" class="stagger-item tactile-card flex flex-col justify-between rounded-lg bg-white p-5 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="rounded border-[1.5px] border-ink bg-highlighter-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink">
                TAHAP ${lessonIndex + 1} / ${materi.lessons.length}
              </span>
              ${
                alreadyDone
                  ? `<span class="rounded border-[1.5px] border-ink bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">Sudah Lewat</span>`
                  : ''
              }
            </div>

            <h2 class="mt-3 font-display text-xl font-bold text-ink leading-snug">
              ${escapeHtml(lesson.title)}
            </h2>

            <div class="mt-3 text-sm leading-relaxed text-ink-muted [&_code]:rounded [&_code]:border [&_code]:border-ink/20 [&_code]:bg-paper-warm [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-ink [&_strong]:text-ink">
              ${lesson.explanation}
            </div>

            <div class="mt-5 rounded-md border-[1.5px] border-ink bg-paper p-4">
              <div class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Yang Perlu Kamu Coba:
              </div>
              <p class="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                ${escapeHtml(lesson.task)}
              </p>
            </div>
          </div>

          ${
            lesson.hint
              ? `
            <div class="mt-5 pt-4 border-t border-dashed border-ink/25">
              <button
                type="button"
                data-action="toggle-hint"
                class="text-xs font-bold text-terracotta underline decoration-[1.5px] underline-offset-4 cursor-pointer"
              >
                Butuh contekkan dikit? Klik di sini
              </button>
              <p
                id="playground-hint"
                class="hidden mt-2.5 rounded-md border-[1.5px] border-ink bg-highlighter-soft p-3 font-mono text-xs leading-relaxed text-ink"
              >
                ${escapeHtml(lesson.hint)}
              </p>
            </div>
          `
              : ''
          }
        </section>

        <!-- Panel Tengah: Editor Kode HTML + Tombol Cepat Sisip Tag -->
        <section style="--stagger-index: 1;" class="stagger-item tactile-card flex flex-col rounded-lg bg-[#1E1E1C] p-4 lg:col-span-4">
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
            <span class="font-mono text-xs font-semibold text-paper">
              index.html
            </span>
            <button
              type="button"
              data-action="reset-code"
              class="rounded border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-paper transition hover:bg-white/20 cursor-pointer"
            >
              Reset Kode
            </button>
          </div>

          <!-- Tombol Bantu Sisip Tag -->
          <div class="mt-3">
            <span class="block text-[11px] font-medium text-paper/70 mb-1.5">
              Tombol cepat sisip tag:
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${(lesson.quickTags || [])
                .map(
                  (tag) => `
                <button
                  type="button"
                  data-insert-tag="${escapeHtml(tag)}"
                  class="rounded border border-paper/30 bg-[#2C2C29] px-2.5 py-1 font-mono text-xs text-highlighter transition hover:border-highlighter hover:bg-[#383834] cursor-pointer"
                >
                  ${escapeHtml(tag)}
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <textarea
            id="playground-editor"
            spellcheck="false"
            aria-label="Editor kode HTML"
            class="mt-3 min-h-[260px] flex-1 w-full resize-y rounded-md border border-white/15 bg-[#272724] p-3.5 font-mono text-[13px] leading-relaxed text-paper focus:outline-none focus:ring-2 focus:ring-highlighter"
          >${escapeHtml(lesson.starterCode)}</textarea>
        </section>

        <!-- Panel Kanan: Live Preview & Cek Hasilnya -->
        <section style="--stagger-index: 2;" class="stagger-item tactile-card flex flex-col rounded-lg bg-white p-4 lg:col-span-4">
          <div class="flex items-center justify-between pb-3 border-b-[1.5px] border-dashed border-ink/25">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-ink">
              Live Preview
            </span>
            <span class="text-[11px] font-medium text-ink-muted">Otomatis berubah</span>
          </div>

          <iframe
            id="playground-preview"
            title="Hasil Live Preview HTML"
            sandbox=""
            class="mt-3 min-h-[220px] flex-1 w-full rounded-md border-[1.5px] border-ink bg-paper"
          ></iframe>

          <!-- Feedback Box -->
          <div id="playground-feedback" class="hidden mt-3 rounded-md border-[1.5px] border-ink p-3 text-sm font-medium"></div>

          <!-- Tombol Aksi -->
          <div class="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              data-action="check-answer"
              class="tactile-btn flex-1 rounded-md bg-sage px-4 py-2.5 text-sm font-bold text-paper cursor-pointer"
            >
              Cek Hasilnya
            </button>

            <button
              type="button"
              id="btn-next-lesson"
              class="${alreadyDone ? '' : 'hidden '}tactile-btn rounded-md bg-highlighter px-4 py-2.5 text-sm font-bold text-ink cursor-pointer"
            >
              ${isLastLesson ? 'Selesai & Beranda →' : 'Tahap Berikutnya →'}
            </button>
          </div>
        </section>
      </div>
    </main>
  `;
}

export function bindPlaygroundEvents(
  container,
  materi,
  lessonIndex,
  { onBackHome, onSelectLesson, onProgressUpdated }
) {
  const lesson = materi.lessons[lessonIndex];
  const isLastLesson = lessonIndex === materi.lessons.length - 1;

  const editor = container.querySelector('#playground-editor');
  const preview = container.querySelector('#playground-preview');
  const feedback = container.querySelector('#playground-feedback');
  const nextBtn = container.querySelector('#btn-next-lesson');

  const syncPreview = () => {
    if (preview && editor) {
      preview.srcdoc = buildPlaygroundPreview(editor.value, materi.track);
    }
  };

  syncPreview();
  editor?.addEventListener('input', syncPreview);

  // Balik ke Beranda
  container.querySelector('[data-action="back-home"]')?.addEventListener('click', () => {
    onBackHome();
  });

  // Stepper tahap
  container.querySelectorAll('[data-lesson-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.lessonStep);
      onSelectLesson(idx);
    });
  });

  // Toggle contekkan
  const hintBtn = container.querySelector('[data-action="toggle-hint"]');
  const hintBox = container.querySelector('#playground-hint');
  if (hintBtn && hintBox) {
    hintBtn.addEventListener('click', () => {
      hintBox.classList.toggle('hidden');
    });
  }

  // Reset kode awal
  container.querySelector('[data-action="reset-code"]')?.addEventListener('click', () => {
    if (!editor) return;
    editor.value = lesson.starterCode;
    syncPreview();
    if (feedback) feedback.classList.add('hidden');
  });

  // Sisip tag cepat
  container.querySelectorAll('[data-insert-tag]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!editor) return;
      insertTagAtCursor(editor, btn.dataset.insertTag);
    });
  });

  // Cek Hasilnya
  container.querySelector('[data-action="check-answer"]')?.addEventListener('click', () => {
    if (!editor || !feedback) return;

    const code = editor.value;
    const doc = materi.track === 'js' ? null : new DOMParser().parseFromString(code, 'text/html');
    const result = lesson.validate(code, doc);

    feedback.classList.remove(
      'hidden',
      'bg-sage-soft',
      'text-sage',
      'bg-terracotta-soft',
      'text-ink'
    );

    if (result.ok) {
      const { earnedXp, materiJustCompleted } = markLessonComplete(materi, lesson.id);
      launchConfetti();

      const xpText = earnedXp > 0 ? ` (+${earnedXp} XP)` : ' (Sudah selesai sebelumnya)';
      const finishText = materiJustCompleted
        ? ' Bab ini selesai!'
        : '';

      feedback.classList.add('bg-sage-soft', 'text-sage');
      feedback.textContent = `✓ ${result.message}${xpText}${finishText}`;

      if (nextBtn) {
        nextBtn.classList.remove('hidden');
      }

      onProgressUpdated({ materiJustCompleted, materi });
    } else {
      feedback.classList.add('bg-terracotta-soft', 'text-ink');
      feedback.textContent = `Belum pas: ${result.message}`;
    }
  });

  // Lanjut / Selesai
  nextBtn?.addEventListener('click', () => {
    if (isLastLesson) {
      onBackHome();
    } else {
      onSelectLesson(lessonIndex + 1);
    }
  });
}
