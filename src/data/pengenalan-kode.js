/**
 * Data modular untuk seksi "Pengenalan Kode" (Kamus Visual & Selector CSS).
 * Mencakup: Class, Inline style, ID, Attribute selector, Pseudo-class/element, dan CSS Variables.
 */

export const pengenalanKode = [
  {
    id: 'class-selector',
    category: 'Selektor & Atribut',
    selectorBadge: '.wisdom-text',
    title: 'Class Selector (.nama)',
    summary:
      'Atribut class="..." bisa dipasang di banyak elemen sekaligus agar semuanya berbagi satu aturan gaya yang sama.',
    whenToUse: 'Pakai untuk komponen berulang seperti kartu, tombol, atau teks kutipan.',
    whenToAvoid: 'Hindari memberi nama class yang terlalu spesifik ke warna kalau isinya bisa berubah.',
    htmlExample: '<p class="wisdom-text">Pelan-pelan yang penting nyantol.</p>',
    cssExample: `.wisdom-text {\n  font-family: "Fraunces", serif;\n  font-size: 1.125rem;\n  font-weight: 500;\n}`,
    previewConfig: {
      sampleText: 'Pelan-pelan yang penting nyantol.',
      baseStyle: 'padding: 12px 14px; border-radius: 12px; background: #FAF7F2; color: #1E1E1C;',
    },
    controls: [
      {
        label: 'Serif (Fraunces)',
        style: 'font-family: "Fraunces", Georgia, serif; font-size: 1.125rem; font-weight: 500;',
        cssExample: `.wisdom-text {\n  font-family: "Fraunces", serif;\n  font-size: 1.125rem;\n  font-weight: 500;\n}`,
      },
      {
        label: 'Monospace',
        style: 'font-family: "JetBrains Mono", monospace; font-size: 0.875rem; font-weight: 600;',
        cssExample: `.wisdom-text {\n  font-family: "JetBrains Mono", monospace;\n  font-size: 0.875rem;\n  font-weight: 600;\n}`,
      },
    ],
  },
  {
    id: 'inline-style',
    category: 'Selektor & Atribut',
    selectorBadge: 'style="..."',
    title: 'Inline Style Langsung di Tag',
    summary:
      'Menulis gaya langsung di dalam atribut style="..." pada tag HTML tanpa membuat aturan di file CSS terpisah.',
    whenToUse: 'Cocok untuk eksperimen kilat 1 elemen atau nilai dinamis dari JS.',
    whenToAvoid: 'Hindari untuk banyak elemen karena sulit dirawat dan menimpa CSS eksternal.',
    htmlExample: '<p style="color: #D96B43;">Ngopi dulu sebelum lanjut.</p>',
    cssExample: '/* Tidak perlu selector CSS terpisah — gaya menempel langsung di tag HTML */',
    previewConfig: {
      sampleText: 'Ngopi dulu sebelum lanjut.',
      baseStyle: 'padding: 12px 14px; border-radius: 12px; background: #FAF7F2; font-weight: 700;',
    },
    controls: [
      {
        label: 'Terakota (#D96B43)',
        style: 'color: #D96B43;',
        htmlExample: '<p style="color: #D96B43;">Ngopi dulu sebelum lanjut.</p>',
        cssExample: '/* Tidak perlu selector CSS terpisah — gaya menempel langsung di tag HTML */',
      },
      {
        label: 'Sage + Latar',
        style: 'color: #FAF7F2; background: #4E5D52;',
        htmlExample: '<p style="color: #FAF7F2; background: #4E5D52;">Ngopi dulu sebelum lanjut.</p>',
        cssExample: '/* Gaya langsung di tag: color + background */',
      },
    ],
  },
  {
    id: 'id-selector',
    category: 'Selektor & Atribut',
    selectorBadge: '#pojok-kopi',
    title: 'ID Selector (#nama)',
    summary:
      'Atribut id="..." menandai satu elemen unik di halaman—sering dipakai untuk target link lompat (#pojok-kopi) atau selector #pojok-kopi.',
    whenToUse: 'Pakai untuk jangkar navigasi halaman atau elemen tunggal yang benar-benar unik.',
    whenToAvoid: 'Hindari memakai id untuk styling massal karena tidak bisa dipakai ulang dan spesifisitasnya terlalu tinggi.',
    htmlExample: '<section id="pojok-kopi">Meja sudut dekat jendela.</section>',
    cssExample: `#pojok-kopi {\n  padding: 12px 16px;\n  background: #E8E2D5;\n  border-radius: 12px;\n}`,
    previewConfig: {
      sampleText: 'Meja sudut dekat jendela.',
      baseStyle: 'border-radius: 12px; color: #1E1E1C; font-size: 13px; font-weight: 600;',
    },
    controls: [
      {
        label: 'Krem Kalem',
        style: 'padding: 12px 16px; background: #E8E2D5;',
        cssExample: `#pojok-kopi {\n  padding: 12px 16px;\n  background: #E8E2D5;\n  border-radius: 12px;\n}`,
      },
      {
        label: 'Stabilo Sorot',
        style: 'padding: 14px 18px; background: #F3ECD4;',
        cssExample: `#pojok-kopi {\n  padding: 14px 18px;\n  background: #F3ECD4;\n  border-radius: 12px;\n}`,
      },
    ],
  },
  {
    id: 'attribute-selector',
    category: 'Selektor & Atribut',
    selectorBadge: '[type="email"]',
    title: 'Attribute Selector ([...])',
    summary:
      'Selector [atribut="nilai"] menargetkan elemen berdasarkan atribut HTML-nya, tanpa perlu menambah class baru.',
    whenToUse: 'Cocok untuk membedakan tipe input ([type="email"]) atau link eksternal ([target="_blank"]).',
    whenToAvoid: 'Hindari mencocokkan atribut yang nilainya sering berubah-ubah atau terlalu panjang.',
    htmlExample: '<input type="email" placeholder="nama@email.com" />',
    cssExample: `input[type="email"] {\n  padding: 8px 12px;\n  background: #E3E8E2;\n  border-radius: 10px;\n}`,
    previewConfig: {
      sampleText: 'nama@email.com (Contoh tampilan input[type="email"])',
      baseStyle: 'border-radius: 10px; color: #1E1E1C; font-size: 13px; font-family: "JetBrains Mono", monospace;',
    },
    controls: [
      {
        label: '[type="email"]',
        style: 'padding: 8px 12px; background: #E3E8E2;',
        htmlExample: '<input type="email" placeholder="nama@email.com" />',
        cssExample: `input[type="email"] {\n  padding: 8px 12px;\n  background: #E3E8E2;\n  border-radius: 10px;\n}`,
      },
      {
        label: '[target="_blank"]',
        style: 'padding: 8px 12px; background: #EBE3DC;',
        htmlExample: '<a href="https://contoh.com" target="_blank">Buka Tab Baru ↗</a>',
        cssExample: `a[target="_blank"] {\n  padding: 8px 12px;\n  background: #EBE3DC;\n  border-radius: 10px;\n}`,
      },
    ],
  },
  {
    id: 'css-variables',
    category: 'Warna & Variabel',
    selectorBadge: 'var(--kertas-bsn)',
    title: 'CSS Variables (--*)',
    summary:
      'Variabel CSS (--nama-token) menyimpan nilai warna atau jarak di satu tempat agar konsisten dan mudah diganti serentak.',
    whenToUse: 'Pakai untuk palet warna utama, jarak standar, dan tema yang dipakai di banyak komponen.',
    whenToAvoid: 'Hindari membuat variabel untuk angka sekali pakai yang tidak pernah diulang.',
    htmlExample: '<div class="kartu-catatan">Catatan bertoken warna.</div>',
    cssExample: `:root {\n  --kertas-bsn: #F3EFE6;\n  --aksen-terakota: #7D6252;\n}\n.kartu-catatan {\n  background: var(--kertas-bsn);\n  color: var(--aksen-terakota);\n}`,
    previewConfig: {
      sampleText: 'Catatan bertoken warna.',
      baseStyle: 'padding: 12px 16px; border-radius: 12px; font-size: 13px; font-weight: 700;',
    },
    controls: [
      {
        label: '--kertas-bsn',
        style: 'background: #F3EFE6; color: #7D6252;',
        cssExample: `:root {\n  --kertas-bsn: #F3EFE6;\n  --aksen-terakota: #7D6252;\n}\n.kartu-catatan {\n  background: var(--kertas-bsn);\n  color: var(--aksen-terakota);\n}`,
      },
      {
        label: '--aksen-sage',
        style: 'background: #E3E8E2; color: #4E5D52;',
        cssExample: `:root {\n  --aksen-sage: #4E5D52;\n}\n.kartu-catatan {\n  background: #E3E8E2;\n  color: var(--aksen-sage);\n}`,
      },
    ],
  },
  {
    id: 'pseudo-dan-posisi',
    category: 'Tipografi & Posisi',
    selectorBadge: ':hover / ::first-letter',
    title: 'Pseudo-class, Pseudo-element & Posisi Teks',
    summary:
      'Pseudo-class (:hover, :focus-visible) bereaksi pada interaksi, pseudo-element (::first-letter) menata huruf awal, dan text-align mengatur perataan.',
    whenToUse: 'Pakai :hover/:focus-visible untuk umpan balik tombol, dan text-align untuk merapikan paragraf.',
    whenToAvoid: 'Hindari menaruh efek :hover yang menggeser layout terlalu jauh hingga bikin teks meloncat.',
    htmlExample: '<button class="tombol-sapa">Sapa Barista</button>',
    cssExample: `.tombol-sapa:hover {\n  background: #4E5D52;\n  color: #F3EFE6;\n}`,
    previewConfig: {
      sampleText: 'Sapa Barista — Catatan sore di meja belajar.',
      baseStyle: 'padding: 10px 16px; border-radius: 12px; font-weight: 600; font-size: 13px;',
    },
    controls: [
      {
        label: ':hover',
        style: 'background: #4E5D52; color: #F3EFE6; text-align: left;',
        htmlExample: '<button class="tombol-sapa">Sapa Barista</button>',
        cssExample: `.tombol-sapa:hover {\n  background: #4E5D52;\n  color: #F3EFE6;\n}`,
      },
      {
        label: 'text-align: center',
        style: 'background: #E8E2D5; color: #1E1E1C; text-align: center;',
        htmlExample: '<p class="kutipan-tengah">Catatan sore di meja belajar.</p>',
        cssExample: `.kutipan-tengah {\n  text-align: center;\n  line-height: 1.6;\n}`,
      },
      {
        label: '::first-letter',
        style: 'background: #FAF7F2; color: #1E1E1C; font-family: "Fraunces", serif;',
        htmlExample: '<p class="catatan-awal">Seduh pelan tiap sore.</p>',
        cssExample: `.catatan-awal::first-letter {\n  font-size: 1.5rem;\n  color: #7D6252;\n}`,
      },
    ],
  },
];
