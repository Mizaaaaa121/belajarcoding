const STORAGE_KEY = 'bsn_nyantui_progress_v1';

const defaultState = () => ({
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedLessons: {}, // { [materiId]: string[] }
  completedMateri: [],  // string[]
});

/**
 * Mengambil state progres pengguna dari localStorage.
 */
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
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
  const doneIds = progress.completedLessons[materi.id] || [];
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
  const doneIds = progress.completedLessons[materiId] || [];
  return doneIds.includes(lessonId);
}

/**
 * Menandai satu lesson selesai, memperbarui streak harian, dan menambah XP.
 * Mengembalikan { state, earnedXp, materiJustCompleted }.
 */
export function markLessonComplete(materi, lessonId) {
  const state = loadProgress();
  const existing = state.completedLessons[materi.id] || [];

  let earnedXp = 0;
  let materiJustCompleted = false;

  if (!existing.includes(lessonId)) {
    const updatedLessons = [...existing, lessonId];
    state.completedLessons[materi.id] = updatedLessons;

    // Hitung XP per lesson secara proporsional agar total pas dengan xpReward materi
    const totalLessons = materi.lessons.length;
    const basePerLesson = Math.floor(materi.xpReward / totalLessons);
    const remainder = materi.xpReward - basePerLesson * totalLessons;

    const isLastLesson = updatedLessons.length >= totalLessons;
    earnedXp = isLastLesson ? basePerLesson + remainder : basePerLesson;
    state.xp += earnedXp;

    if (isLastLesson && !state.completedMateri.includes(materi.id)) {
      state.completedMateri.push(materi.id);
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
