/**
 * Bab 01: HTML Dasar (Bener-bener Dasar)
 * 4 tahapan santai dengan nada ngobrol ala teman sebangku.
 */

export default {
  id: 'html-dasar',
  order: 1,
  track: 'html',
  trackOrder: 1,
  trackLabel: 'HTML 1',
  title: 'HTML Dasar (Bener-bener Dasar)',
  subtitle: 'Bikin halaman web pertama dari nol. Pelan-pelan aja, mulai dari judul, paragraf, sampai kartu nama mini.',
  badge: 'Nol Pengalaman',
  estimatedTime: '± 10 Menit',
  xpReward: 100,
  tagLabel: 'BAB 01',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'tahap-1-warung-kopi',
      title: '1. Kenalan sama Tag (<h1> & <p>)',
      shortLabel: 'Judul & Paragraf',
      explanation: `
        <p>Anggap saja HTML itu papan tulis di warung kopi. Sebelum menghiasinya macam-macam, kita perlu menulis teksnya dulu dengan jelas.</p>
        <p class="mt-2">Di HTML, teks dibungkus pakai <strong>tag</strong>: <code>&lt;h1&gt;...&lt;/h1&gt;</code> buat <strong>judul besar</strong>, dan <code>&lt;p&gt;...&lt;/p&gt;</code> buat <strong>paragraf</strong> biasa di bawahnya.</p>
      `,
      task: 'Ubah teks di dalam <h1> menjadi nama warung kopi virtual versimu, lalu tambahkan 1 tag <p> di bawahnya sebagai kalimat pembuka (minimal 5 huruf).',
      hint: 'Contoh: <h1>Warung Kopi Sudut</h1> lalu di baris bawahnya tulis <p>Buka tiap sore buat yang mau ngoding pelan-pelan.</p>',
      quickTags: ['<h1></h1>', '<p></p>'],
      starterCode: `<!-- Ganti nama warungnya, lalu tambah kalimat pembuka pakai <p> -->
<h1>Nama Warung Kopi</h1>`,
      validate(code, doc) {
        const h1 = doc.querySelector('h1');
        const p = doc.querySelector('p');

        if (!h1 || !h1.textContent.trim()) {
          return {
            ok: false,
            message: 'Tag <h1> belum ketemu atau masih kosong. Tulis judul warungnya dulu ya.',
          };
        }
        if (h1.textContent.trim().toLowerCase() === 'nama warung kopi') {
          return {
            ok: false,
            message: 'Judulnya masih "Nama Warung Kopi". Coba ganti jadi nama warung versimu sendiri.',
          };
        }
        if (!p || p.textContent.trim().length < 5) {
          return {
            ok: false,
            message: 'Sekarang tambahkan tag <p>...</p> di bawah <h1> berisi kalimat pembuka minimal 5 huruf.',
          };
        }

        return {
          ok: true,
          message: 'Pas! Papan nama warung kopi virtualmu sudah berdiri rapi.',
        };
      },
    },
    {
      id: 'tahap-2-tebal-miring',
      title: '2. Tebal & Miring (<strong> & <em>)',
      shortLabel: 'Tebal & Miring',
      explanation: `
        <p>Kalau semua tulisan bentuknya sama rata, pembaca kadang bingung mana bagian yang penting.</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li>Pakai <code>&lt;strong&gt;...&lt;/strong&gt;</code> biar kata tertentu tampil <strong>tebal</strong>.</li>
          <li>Pakai <code>&lt;em&gt;...&lt;/em&gt;</code> biar kata tertentu tampil <em>miring</em>.</li>
        </ul>
      `,
      task: 'Di dalam paragraf yang ada, bungkus minimal satu kata pakai <strong> dan minimal satu kata lagi pakai <em>.',
      hint: 'Contoh: <p>Kopi susu <strong>gula aren</strong> paling pas diminum <em>sore hari</em>.</p>',
      quickTags: ['<strong></strong>', '<em></em>', '<p></p>'],
      starterCode: `<p>Kopi susu gula aren paling pas diminum sore hari sambil baca catatan.</p>`,
      validate(code, doc) {
        const strong = doc.querySelector('strong');
        const em = doc.querySelector('em');

        if (!strong || !strong.textContent.trim()) {
          return {
            ok: false,
            message: 'Belum ada kata yang dibungkus <strong>...</strong>. Coba tebalkan satu kata dulu.',
          };
        }
        if (!em || !em.textContent.trim()) {
          return {
            ok: false,
            message: 'Tag <strong> sudah oke! Tinggal bungkus satu kata lain pakai <em>...</em>.',
          };
        }

        return {
          ok: true,
          message: 'Sip, sekarang penekanan kalimatnya jauh lebih enak dibaca.',
        };
      },
    },
    {
      id: 'tahap-3-tombol-tautan',
      title: '3. Bikin Tombol & Tautan (<button> & <a>)',
      shortLabel: 'Tombol & Tautan',
      explanation: `
        <p>Halaman web terasa hidup kalau pengunjung bisa mengeklik sesuatu. Ada dua tag yang paling sering dipakai:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;button&gt;...&lt;/button&gt;</code> untuk bikin <strong>tombol</strong> aksi.</li>
          <li><code>&lt;a href="..."&gt;...&lt;/a&gt;</code> untuk bikin <strong>tautan (link)</strong> ke halaman lain.</li>
        </ul>
      `,
      task: 'Buat 1 tombol ajakan pakai <button>, dan 1 tautan pakai <a> yang punya atribut href (misal href="https://contoh.com").',
      hint: 'Contoh: <button>Pesan Kopi</button> dan <a href="https://contoh.com">Lihat Menu</a>',
      quickTags: ['<button></button>', '<a href="https://"></a>'],
      starterCode: `<h3>Meja Pemesanan</h3>
<!-- Tambahkan <button> dan <a href="..."> di bawah sini -->
`,
      validate(code, doc) {
        const btn = doc.querySelector('button');
        const link = doc.querySelector('a');

        if (!btn || !btn.textContent.trim()) {
          return {
            ok: false,
            message: 'Tombol <button> belum ada atau teksnya masih kosong nih.',
          };
        }
        if (!link || !link.textContent.trim()) {
          return {
            ok: false,
            message: 'Tautan <a> belum ada atau belum dikasih teks link.',
          };
        }
        const href = link.getAttribute('href');
        if (!href || !href.trim()) {
          return {
            ok: false,
            message: 'Tag <a> sudah ada, jangan lupa isi atribut href="..." di dalamnya ya.',
          };
        }

        return {
          ok: true,
          message: 'Mantap! Tombol ajakan dan tautanmu sudah siap diklik.',
        };
      },
    },
    {
      id: 'tahap-4-mini-project',
      title: '4. Mini-Project Santai: Kartu Nama Digital',
      shortLabel: 'Kartu Nama',
      explanation: `
        <p>Sekarang kita gabungkan semua tag tadi jadi satu benda nyata: <strong>kartu nama digital mini</strong>.</p>
        <p class="mt-2">Kotak kartunya (<code>&lt;div class="kartu"&gt;</code>) sudah disiapkan. Tinggal kamu isi bagian dalamnya pelan-pelan.</p>
      `,
      task: 'Isi di dalam <div class="kartu"> dengan: 1) Nama kamu pakai <h2>, 2) Perkenalan singkat pakai <p> yang ada <strong> atau <em>, dan 3) Tombol sapaan pakai <button>.',
      hint: 'Susun di dalam <div class="kartu">...</div>: <h2>Namamu</h2>, <p>Suka ngopi dan <strong>ngoding santai</strong>.</p>, dan <button>Kenalan Yuk</button>.',
      quickTags: ['<h2></h2>', '<p></p>', '<strong></strong>', '<em></em>', '<button></button>'],
      starterCode: `<div class="kartu" style="padding: 20px; border: 2px solid #1E1E1C; box-shadow: 4px 4px 0 #1E1E1C; background: #FAF7F2;">
  <!-- Susun kartu namamu di sini: <h2>, <p> dengan <strong>/<em>, dan <button> -->
  
</div>`,
      validate(code, doc) {
        const card = doc.querySelector('.kartu') || doc.body;
        const h2 = card.querySelector('h2');
        const p = card.querySelector('p');
        const emphasis = card.querySelector('strong, em');
        const btn = card.querySelector('button');

        if (!h2 || !h2.textContent.trim()) {
          return {
            ok: false,
            message: 'Tulis namamu pakai tag <h2>...</h2> di dalam kotak kartu ya.',
          };
        }
        if (!p || !p.textContent.trim()) {
          return {
            ok: false,
            message: 'Tambahkan perkenalan singkat pakai <p>...</p> di bawah namamu.',
          };
        }
        if (!emphasis || !emphasis.textContent.trim()) {
          return {
            ok: false,
            message: 'Selipkan <strong> atau <em> di dalam paragraf <p> biar ada kata yang menonjol.',
          };
        }
        if (!btn || !btn.textContent.trim()) {
          return {
            ok: false,
            message: 'Terakhir, tambahkan tombol sapaan pakai <button>...</button> di dalam kartu.',
          };
        }

        return {
          ok: true,
          message: 'Beres! Kartu nama digital pertamamu sudah jadi dan Bab 01 resmi tamat.',
        };
      },
    },
  ],
};
