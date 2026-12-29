/**
 * Bab 06: CSS Layout Dasar (Flexbox & Grid)
 * 3 tahapan: baris menu Flexbox, rak kartu CSS Grid, dan tata letak responsif bertoken var(--*).
 */

function normalizeCss(doc) {
  const styleEls = Array.from(doc.querySelectorAll('style'));
  return styleEls
    .map((el) => el.textContent || '')
    .join(' ')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export default {
  id: 'css-layout-dasar',
  order: 6,
  track: 'css',
  trackOrder: 2,
  trackLabel: 'CSS 2',
  title: 'CSS Layout Dasar: Flexbox & Grid',
  subtitle: 'Susun baris menu pakai Flexbox dan rak kartu pakai CSS Grid biar tata letak halaman rapi di berbagai layar.',
  badge: 'Tata Letak',
  estimatedTime: '± 15 Menit',
  xpReward: 120,
  tagLabel: 'BAB 02',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'tahap-1-flexbox-menu',
      title: '1. Baris Menu dengan Flexbox',
      shortLabel: 'Flexbox',
      explanation: `
        <p>Kalau elemen mau disusun berjajar ke samping secara rapi, kita pakai <code>display: flex;</code> pada wadahnya.</p>
        <p class="mt-2">Tambahkan <code>gap</code> untuk jarak antar-item, serta <code>justify-content</code> atau <code>align-items</code> untuk mengatur perataan sumbunya.</p>
      `,
      task: 'Lengkapi aturan .baris-menu di dalam <style> dengan display: flex, gap, dan justify-content (atau align-items).',
      hint: 'Contoh: .baris-menu { display: flex; gap: 12px; justify-content: space-between; align-items: center; }',
      quickTags: ['display: flex;', 'gap: 12px;', 'justify-content: space-between;', 'align-items: center;'],
      starterCode: `<style>
  .baris-menu {
    padding: 12px;
    background: #F3EFE6;
    /* Tambahkan display: flex, gap, dan justify-content / align-items */
    
  }
  .item {
    padding: 6px 12px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
</style>

<nav class="baris-menu">
  <span class="item">Kopi</span>
  <span class="item">Teh</span>
  <span class="item">Roti</span>
</nav>`,
      validate(code, doc) {
        const container = doc.querySelector('[class], [id]');
        if (!container) {
          return {
            ok: false,
            message: 'Pastikan wadah menu memiliki class atau id.',
          };
        }

        const css = normalizeCss(doc);
        if (!/display\s*:\s*flex\b/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan display: flex; pada wadah .baris-menu.',
          };
        }
        if (!/gap\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan properti gap: ...; untuk memberi jarak antar-item.',
          };
        }
        if (!/(justify-content|align-items)\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan justify-content: ...; atau align-items: ...; untuk perataan sumbu.',
          };
        }

        return {
          ok: true,
          message: 'Rapi! Item menu sekarang berjajar sejajar dengan jarak yang pas.',
        };
      },
    },
    {
      id: 'tahap-2-css-grid',
      title: '2. Rak Kartu dengan CSS Grid',
      shortLabel: 'CSS Grid',
      explanation: `
        <p>Untuk menyusun kartu ke dalam kolom-kolom yang terstruktur, gunakan <code>display: grid;</code>.</p>
        <p class="mt-2">Atur jumlah dan lebar kolomnya lewat <code>grid-template-columns</code> (misal <code>1fr 1fr</code> atau <code>repeat(2, 1fr)</code>) dan beri jarak dengan <code>gap</code>.</p>
      `,
      task: 'Lengkapi .rak-kartu (berisi minimal 2 kartu anak) dengan display: grid, grid-template-columns (pakai fr atau repeat), dan gap.',
      hint: 'Contoh: .rak-kartu { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }',
      quickTags: ['display: grid;', 'grid-template-columns: repeat(2, 1fr);', 'gap: 12px;'],
      starterCode: `<style>
  .rak-kartu {
    /* Tambahkan display: grid, grid-template-columns, dan gap */
    
  }
  .kartu {
    padding: 12px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
</style>

<section class="rak-kartu">
  <article class="kartu">Kopi Tubruk</article>
  <article class="kartu">Es Kopi Susu</article>
</section>`,
      validate(code, doc) {
        const gridEl = doc.querySelector('.rak-kartu, [class], [id]');
        const children = gridEl ? Array.from(gridEl.children) : [];
        if (children.length < 2) {
          return {
            ok: false,
            message: 'Pastikan wadah grid berisi minimal 2 kartu anak.',
          };
        }

        const css = normalizeCss(doc);
        if (!/display\s*:\s*grid\b/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan display: grid; pada wadah .rak-kartu.',
          };
        }
        if (!/grid-template-columns\s*:[^;]*(fr|repeat\s*\()/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan grid-template-columns dengan satuan fr atau repeat(...).',
          };
        }
        if (!/gap\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Tambahkan properti gap: ...; di antara kartu.',
          };
        }

        return {
          ok: true,
          message: 'Mantap! Rak kartumu sudah tersusun rapi dalam kolom Grid.',
        };
      },
    },
    {
      id: 'tahap-3-responsif-token',
      title: '3. Tata Letak Responsif & Token Variabel',
      shortLabel: 'Responsif & Token',
      explanation: `
        <p>Agar tata letak nggak meluber di layar sempit, kita bisa pakai <code>flex-wrap: wrap;</code> (untuk Flexbox) atau <code>repeat(auto-fit, minmax(140px, 1fr))</code> (untuk Grid).</p>
        <p class="mt-2">Gabungkan juga dengan token variabel CSS <code>var(--...)</code> agar jarak atau warnanya konsisten.</p>
      `,
      task: 'Lengkapi .wadah-menu dengan gap, flex-wrap (atau repeat(..., minmax(...))), dan minimal satu penggunaan var(--...).',
      hint: 'Contoh: .wadah-menu { display: flex; flex-wrap: wrap; gap: var(--jarak); padding: 12px; }',
      quickTags: ['flex-wrap: wrap;', 'gap: var(--jarak);', 'repeat(auto-fit, minmax(140px, 1fr))'],
      starterCode: `<style>
  :root {
    --jarak: 12px;
    --kertas: #F3EFE6;
  }
  .wadah-menu {
    display: flex;
    padding: 12px;
    background: var(--kertas);
    /* Tambahkan flex-wrap: wrap (atau grid minmax) dan gap pakai var(--jarak) */
    
  }
  .kartu-mini {
    padding: 10px 14px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
</style>

<div class="wadah-menu">
  <div class="kartu-mini">Espresso</div>
  <div class="kartu-mini">Matcha</div>
  <div class="kartu-mini">Croissant</div>
</div>`,
      validate(code, doc) {
        const css = normalizeCss(doc);
        if (!/gap\s*:/.test(css)) {
          return {
            ok: false,
            message: 'Pastikan properti gap: ...; sudah ditulis.',
          };
        }
        const hasResponsive =
          /flex-wrap\s*:\s*wrap\b/.test(css) ||
          /repeat\s*\([^)]*minmax\s*\(/.test(css);
        if (!hasResponsive) {
          return {
            ok: false,
            message: 'Tambahkan flex-wrap: wrap; atau repeat(..., minmax(...)) agar responsif.',
          };
        }
        if (!/var\(\s*--[a-z0-9_-]+/.test(css)) {
          return {
            ok: false,
            message: 'Gunakan minimal satu token variabel CSS var(--...) di dalam CSS.',
          };
        }

        return {
          ok: true,
          message: 'Beres! Tata letak responsif bertoken variabelmu sudah siap dan Bab 06 tamat.',
        };
      },
    },
  ],
};
