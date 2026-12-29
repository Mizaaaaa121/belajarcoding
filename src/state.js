const STORAGE_KEY = 'bsn_nyantui_progress_v1';

const V1_TO_V2_ID_MAP = {
  'html-dasar': 'html-1',
  'html-gambar-list': 'html-2',
  'html-tabel-form': 'html-3',
  'html-struktur-semantik': 'html-4',
  'css-dasar': 'css-1',
  'css-layout-dasar': 'css-2',
  'proyek-mini-html-css': 'html-css-1',
  'js-dasar': 'js-1',
};

function getProgressKey(materiId) {
  return V1_TO_V2_ID_MAP[materiId] || materiId;
}

const defaultState = () => ({
  schemaVersion: 2,
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: {}, // { [progressKey]: string[] }
  completedMateri: [],  // string[]
});

/**
 * Migrasi ringan & non-destruktif dari skema v1 (BAB 01-08) ke v2 (per-jalur).
 */
export function migrateV1ToV2(state) {
  if (!state || typeof state !== 'object') return defaultState();
  if ((state.schemaVersion || 1) >= 2) return state;

  const migratedLessons = {};
  const rawLessons = state.completedLessons && typeof state.completedLessons === 'object' ? state.completedLessons : {};

  for (const [oldKey, lessonIds] of Object.entries(rawLessons)) {
    if (!Array.isArray(lessonIds)) continue;
    const newKey = getProgressKey(oldKey);
    const merged = new Set([...(migratedLessons[newKey] || []), ...lessonIds]);
    migratedLessons[newKey] = Array.from(merged);
  }

  const rawMateri = Array.isArray(state.completedMateri) ? state.completedMateri : [];
  const migratedMateri = Array.from(new Set(rawMateri.map((id) => getProgressKey(id))));

  return {
    ...defaultState(),
    ...state,
    schemaVersion: 2,
    completedLessons: migratedLessons,
    completedMateri: migratedMateri,
  };
}

/**
 * Mengambil state progres pengguna dari localStorage.
 */
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultState();

    if ((parsed.schemaVersion || 1) < 2) {
      const migrated = migrateV1ToV2(parsed);
      saveProgress(migrated);
      return migrated;
    }

    return {
      ...defaultState(),
      ...parsed,
      completedLessons: parsed.completedLessons || {},
      completedMateri: Array.isArray(parsed.completedMateri) ? parsed.completedMateri : [],
    };
  } catch {
    return defaultState();
  }
}

/**
 * Menyimpan state progres ke localStorage.
 */
export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('[BSN State] Gagal menyimpan ke localStorage:', err);
  }
}

/**
 * Menghapus semua progres belajar pengguna dari localStorage.
 */
export function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('[BSN State] Gagal menghapus localStorage:', err);
  }
  return defaultState();
}

/**
 * Menghitung status progres sebuah materi ('not-started' | 'in-progress' | 'completed').
 */
export function getMateriStatus(materi, progress = loadProgress()) {
  const totalCount = materi.lessons.length;
  const key = getProgressKey(materi.id);
  const doneIds = progress.completedLessons[key] || [];
  const completedCount = doneIds.length;

  if (completedCount === 0) {
    return { status: 'not-started', completedCount: 0, totalCount };
  }
  if (completedCount >= totalCount) {
    return { status: 'completed', completedCount: totalCount, totalCount };
  }
  return { status: 'in-progress', completedCount, totalCount };
}

/**
 * Memeriksa apakah sebuah lesson tertentu sudah selesai.
 */
export function isLessonCompleted(materiId, lessonId, progress = loadProgress()) {
  const key = getProgressKey(materiId);
  const doneIds = progress.completedLessons[key] || [];
  return doneIds.includes(lessonId);
}

/**
 * Menandai satu lesson selesai, memperbarui streak harian, dan menambah XP.
 * Mengembalikan { state, earnedXp, materiJustCompleted }.
 */
export function markLessonComplete(materi, lessonId) {
  const state = loadProgress();
  const key = getProgressKey(materi.id);
  const existing = state.completedLessons[key] || [];

  let earnedXp = 0;
  let materiJustCompleted = false;

  if (!existing.includes(lessonId)) {
    const updatedLessons = Array.from(new Set([...existing, lessonId]));
    state.completedLessons[key] = updatedLessons;

    // Hitung XP per lesson secara proporsional agar total pas dengan xpReward materi
    const totalLessons = materi.lessons.length;
    const basePerLesson = Math.floor(materi.xpReward / totalLessons);
    const remainder = materi.xpReward - basePerLesson * totalLessons;

    const isLastLesson = updatedLessons.length >= totalLessons;
    earnedXp = isLastLesson ? basePerLesson + remainder : basePerLesson;
    state.xp += earnedXp;

    if (isLastLesson && !state.completedMateri.includes(key)) {
      state.completedMateri.push(key);
      materiJustCompleted = true;
    }

    // Update streak harian
    const today = new Date().toISOString().slice(0, 10);
    if (!state.lastActiveDate) {
      state.streak = 1;
      state.lastActiveDate = today;
    } else if (state.lastActiveDate !== today) {
      const prev = new Date(state.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
      state.lastActiveDate = today;
    }

    saveProgress(state);
  }

  return { state, earnedXp, materiJustCompleted };
}
