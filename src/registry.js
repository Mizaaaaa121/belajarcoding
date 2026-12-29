/**
 * Auto-Registry Materi BSN
 * Otomatis mendeteksi seluruh file `.js` di folder `/src/materi/`,
 * mengambil export default-nya, dan mengurutkannya berdasarkan `order`.
 */

const materiModules = import.meta.glob('./materi/*.js', { eager: true });

const materiList = Object.entries(materiModules)
  .map(([filePath, mod]) => {
    const data = mod?.default;
    if (!data || !data.id || !Array.isArray(data.lessons)) {
      console.warn(`[BSN Registry] File materi tidak valid atau belum lengkap: ${filePath}`);
      return null;
    }
    const lowerId = String(data.id).toLowerCase();
    const lowerPath = filePath.toLowerCase();
    let inferredTrack = 'html';
    if ((lowerId.includes('html') && lowerId.includes('css')) || (lowerPath.includes('html') && lowerPath.includes('css'))) {
      inferredTrack = 'html-css';
    } else if (lowerId.startsWith('js') || lowerPath.includes('js')) {
      inferredTrack = 'js';
    } else if (lowerId.startsWith('css') || lowerPath.includes('css')) {
      inferredTrack = 'css';
    }

    const resolvedOrder = typeof data.order === 'number' ? data.order : 999;
    const resolvedTrack = data.track || inferredTrack;

    return {
      ...data,
      order: resolvedOrder,
      track: resolvedTrack,
      trackOrder: typeof data.trackOrder === 'number' ? data.trackOrder : resolvedOrder,
      trackLabel: data.trackLabel || data.tagLabel || `${resolvedTrack.toUpperCase()} ${resolvedOrder}`,
      _sourceFile: filePath,
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.order - b.order);

/**
 * Mengembalikan seluruh daftar materi yang sudah terurut.
 */
export function getAllMateri() {
  return materiList;
}

/**
 * Mencari satu materi berdasarkan ID uniknya.
 * @param {string} id
 */
export function getMateriById(id) {
  return materiList.find((item) => item.id === id) || null;
}
