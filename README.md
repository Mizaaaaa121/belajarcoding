# BSN — Belajar Sambil Nyantuii

Proyek web edukasi coding interaktif yang ringan dan ramah pemula. Dibangun dengan **Vite + Vanilla JavaScript (ES Modules) + Tailwind CSS**.

## Cara Menjalankan Proyek

1. Install dependencies:
   ```bash
   npm install
   ```
2. Jalankan development server:
   ```bash
   npm run dev
   ```
3. Build untuk produksi:
   ```bash
   npm run build
   ```

## Arsitektur Modular Auto-Registry

Seluruh materi belajar disimpan di folder `src/materi/`. File `src/registry.js` memakai `import.meta.glob('./materi/*.js', { eager: true })` milik Vite, sehingga **setiap file `.js` baru di `src/materi/` otomatis terdeteksi, diurutkan berdasarkan `order`, dan tampil di Rak Belajar** tanpa perlu mengubah HTML atau file utama lainnya.

### Template Menambah Materi Baru

Buat file baru di `src/materi/`, misalnya `02-css-santai.js`, lalu copy-paste template berikut:

```js
export default {
  id: 'css-santai',           // ID unik (tanpa spasi)
  order: 2,                   // Urutan tampil di Rak Belajar
  title: 'CSS Dasar: Mewarnai Halaman',
  subtitle: 'Bikin tampilan halaman nggak polos lagi pakai warna dan jarak yang rapi.',
  badge: 'Pemula',
  estimatedTime: '± 12 Menit',
  xpReward: 120,
  tagLabel: 'BAB 02',
  accentColor: '#D96B43',
  lessons: [
    {
      id: 'css-tahap-1',
      title: '1. Kasih Warna Teks',
      shortLabel: 'Warna Teks',
      explanation: `
        <p>Kita bisa mewarnai teks HTML pakai atribut <code>style="color: ..."</code>.</p>
      `,
      task: 'Ubah warna teks <h1> menjadi warna pilihanmu (misal: #3A6B5C atau green).',
      hint: 'Contoh: <h1 style="color: #3A6B5C;">Warung Kopi</h1>',
      quickTags: ['<h1 style="color: #3A6B5C;"></h1>'],
      starterCode: `<h1>Warung Kopi</h1>`,
      validate(code, doc) {
        const h1 = doc.querySelector('h1');
        if (!h1 || !h1.getAttribute('style')?.includes('color')) {
          return {
            ok: false,
            message: 'Tambahkan atribut style="color: ...;" pada tag <h1> ya.',
          };
        }
        return {
          ok: true,
          message: 'Pas! Warnanya langsung berubah.',
        };
      },
    },
  ],
};
```
