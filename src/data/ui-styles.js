/**
 * Data modular untuk halaman "Macam-Macam UI Style".
 * Berisi analogi singkat, ciri visual utama, dan contoh mini-card.
 */

export const uiStyles = [
  {
    id: 'tactile-indie',
    name: 'Tactile Indie / Editorial',
    analogy: 'Seperti buku catatan fisik di meja kerja yang diberi garis tinta dan bayangan tegas.',
    traits: ['Border solid 1.5px', 'Hard offset shadow', 'Warna kertas hangat'],
    sampleTitle: 'Catatan Kopi Sore',
    sampleText: 'Nyaman dibaca, terasa seperti kertas cetak.',
    codeSnippet: `.kartu-tactile {\n  background: #FAF7F2;\n  border: 1.5px solid #1E1E1C;\n  border-radius: 8px;\n  box-shadow: 4px 4px 0px #1E1E1C;\n}`,
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    analogy: 'Seperti mainan tanah liat empuk yang membulat dan punya pantulan cahaya lembut.',
    traits: ['Sudut membulat besar', 'Inner + outer shadow', 'Permukaan empuk'],
    sampleTitle: 'Kartu Tanah Liat',
    sampleText: 'Terasa timbul dan ramah disentuh.',
    codeSnippet: `.kartu-clay {\n  background: #F3EFE6;\n  border-radius: 22px;\n  box-shadow: 8px 8px 18px rgba(78, 70, 60, 0.16),\n    inset 4px 4px 10px rgba(255, 255, 255, 0.85);\n}`,
  },
  {
    id: 'flat-minimal',
    name: 'Flat / Minimal',
    analogy: 'Seperti poster papan pengumuman yang bersih tanpa bayangan atau hiasan berlebih.',
    traits: ['Tanpa bayangan', 'Garis tipis atau polos', 'Fokus pada tipografi'],
    sampleTitle: 'Papan Ringkas',
    sampleText: 'Cepat dipindai mata dan ringan.',
    codeSnippet: `.kartu-flat {\n  background: #FFFFFF;\n  border: 1px solid #D6D2C8;\n  border-radius: 6px;\n  box-shadow: none;\n}`,
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    analogy: 'Seperti kaca buram (frosted glass) yang diletakkan di atas latar berwarna.',
    traits: ['Transparansi lembut', 'Efek blur latar', 'Garis tepi tipis terang'],
    sampleTitle: 'Panel Kaca Buram',
    sampleText: 'Memberi kesan berlapis dan modern.',
    codeSnippet: `.kartu-glass {\n  background: rgba(255, 255, 255, 0.58);\n  backdrop-filter: blur(10px);\n  border: 1.5px solid rgba(255, 255, 255, 0.8);\n  border-radius: 16px;\n}`,
  },
  {
    id: 'neubrutalism',
    name: 'Neubrutalism',
    analogy: 'Seperti stiker tebal dengan warna mencolok dan garis hitam pekat tanpa kompromi.',
    traits: ['Border tebal 2.5px', 'Shadow blok padat', 'Kontras tinggi'],
    sampleTitle: 'Stiker Berani',
    sampleText: 'Langsung mencuri perhatian.',
    codeSnippet: `.kartu-neubrutal {\n  background: #FDF5D7;\n  border: 2.5px solid #1E1E1C;\n  border-radius: 0px;\n  box-shadow: 6px 6px 0px #1E1E1C;\n}`,
  },
  {
    id: 'bento-grid',
    name: 'Bento Grid',
    analogy: 'Seperti kotak bekal Jepang yang membagi ruang rapi menjadi beberapa sekat fungsional.',
    traits: ['Sekat kotak teratur', 'Sudut seragam', 'Hierarki ukuran jelas'],
    sampleTitle: 'Kotak Terstruktur',
    sampleText: 'Banyak info tetap terasa rapi.',
    codeSnippet: `.kartu-bento {\n  background: #F3EFE6;\n  border: 1.5px solid #1E1E1C;\n  border-radius: 18px;\n  box-shadow: 0 2px 0 #1E1E1C;\n}`,
  },
];
