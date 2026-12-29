/**
 * Bab 03: HTML Tabel & Form Santai
 * 3 tahapan dasar: tabel harga menu, form pesan kilat, dan textarea + submit.
 */

export default {
  id: 'html-tabel-form',
  order: 3,
  track: 'html',
  trackOrder: 3,
  trackLabel: 'HTML 3',
  title: 'HTML Tabel & Form Santai',
  subtitle: 'Susun daftar harga menu pakai tabel rapi, lalu bikin kotak pesan sederhana buat pengunjung warung.',
  badge: 'Pemula Santai',
  estimatedTime: '± 12 Menit',
  xpReward: 90,
  tagLabel: 'BAB 03',
  accentColor: '#3A6B5C',
  lessons: [
    {
      id: 'tahap-1-tabel-menu',
      title: '1. Daftar Harga Menu (<table>, <thead>, <tbody>)',
      shortLabel: 'Tabel Menu',
      explanation: `
        <p>Kalau mau menampilkan daftar menu lengkap dengan harganya biar sejajar rapi, kita pakai <code>&lt;table&gt;</code>.</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;thead&gt;</code> berisi judul kolom pakai <code>&lt;tr&gt;</code> dan <code>&lt;th&gt;</code>.</li>
          <li><code>&lt;tbody&gt;</code> berisi baris data menu pakai <code>&lt;tr&gt;</code> dan <code>&lt;td&gt;</code>.</li>
        </ul>
      `,
      task: 'Lengkapi tabel menu di bawah agar memiliki <thead> dengan minimal 2 <th> (misal Menu & Harga), dan <tbody> dengan minimal 2 baris <tr> yang masing-masing punya 2 <td>.',
      hint: 'Tambahkan satu baris <tr><td>Pisang Goreng</td><td>Rp 12.000</td></tr> lagi di dalam <tbody>.',
      quickTags: ['<tr></tr>', '<th></th>', '<td></td>'],
      starterCode: `<table>
  <thead>
    <tr>
      <th>Menu</th>
      <th>Harga</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Kopi Susu</td>
      <td>Rp 15.000</td>
    </tr>
    <!-- Tambah 1 baris menu & harga lagi di sini -->
  </tbody>
</table>`,
      validate(code, doc) {
        const table = doc.querySelector('table');
        if (!table) {
          return {
            ok: false,
            message: 'Tag <table> belum ketemu nih.',
          };
        }

        const thead = table.querySelector('thead');
        const ths = thead ? Array.from(thead.querySelectorAll('th')).filter((el) => el.textContent.replace(/\s+/g, ' ').trim()) : [];
        if (ths.length < 2) {
          return {
            ok: false,
            message: 'Pastikan <thead> punya minimal 2 judul kolom <th> yang ada isinya.',
          };
        }

        const tbody = table.querySelector('tbody');
        const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];
        const validRows = rows.filter((tr) => {
          const tds = Array.from(tr.querySelectorAll('td')).filter((td) => td.textContent.replace(/\s+/g, ' ').trim());
          return tds.length >= 2;
        });

        if (validRows.length < 2) {
          return {
            ok: false,
            message: `Baru ada ${validRows.length} baris menu di dalam <tbody>. Tambahkan minimal 2 baris <tr> dengan masing-masing 2 <td>.`,
          };
        }

        return {
          ok: true,
          message: 'Rapi! Papan daftar harga warungnya sudah enak dilihat.',
        };
      },
    },
    {
      id: 'tahap-2-form-input',
      title: '2. Kotak Pesan Kilat (<form>, <label>, <input>)',
      shortLabel: 'Form & Input',
      explanation: `
        <p>Supaya pengunjung bisa menulis nama atau pesanannya, kita pakai <code>&lt;form&gt;</code>.</p>
        <p class="mt-2">Biar rapi dan ramah aksesibilitas, hubungkan <code>&lt;label for="..."&gt;</code> dengan <code>&lt;input id="..."&gt;</code> menggunakan nama <code>id</code> yang sama.</p>
      `,
      task: 'Buat 1 <form> berisi <label for="nama"> dan <input id="nama" type="text"> (atribut for dan id harus sama dan tidak kosong).',
      hint: 'Contoh: <form><label for="nama">Nama Pemesan</label><input id="nama" type="text" placeholder="Tulis namamu" /></form>',
      quickTags: ['<form></form>', '<label for="nama"></label>', '<input id="nama" type="text" />'],
      starterCode: `<h3>Pesan Kilat</h3>
<form>
  <!-- Tambahkan <label for="nama"> dan <input id="nama" type="text"> -->
  
</form>`,
      validate(code, doc) {
        const form = doc.querySelector('form');
        if (!form) {
          return {
            ok: false,
            message: 'Tag <form>...</form> belum ada nih.',
          };
        }

        const label = form.querySelector('label');
        const input = form.querySelector('input');

        if (!label || !label.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <label> yang ada teksnya di dalam <form>.',
          };
        }

        if (!input) {
          return {
            ok: false,
            message: 'Tambahkan tag <input> di dalam <form>.',
          };
        }

        const forAttr = (label.getAttribute('for') || '').trim();
        const idAttr = (input.getAttribute('id') || '').trim();

        if (!forAttr || !idAttr || forAttr !== idAttr) {
          return {
            ok: false,
            message: 'Pastikan atribut for="..." pada <label> sama persis dengan id="..." pada <input>.',
          };
        }

        return {
          ok: true,
          message: 'Sip! Label dan kotak input-nya sudah terhubung rapi.',
        };
      },
    },
    {
      id: 'tahap-3-textarea-submit',
      title: '3. Tombol Kirim & Catatan (<textarea>, <button type="submit">)',
      shortLabel: 'Catatan & Kirim',
      explanation: `
        <p>Kalau pengunjung mau tulis catatan agak panjang (misal: <em>"esnya sedikit aja"</em>), kita pakai <code>&lt;textarea&gt;&lt;/textarea&gt;</code>.</p>
        <p class="mt-2">Terakhir, tutup dengan tombol <code>&lt;button type="submit"&gt;...&lt;/button&gt;</code> untuk mengirim pesanan.</p>
      `,
      task: 'Tambahkan 1 <textarea> untuk catatan pesanan dan 1 <button type="submit"> di dalam <form>.',
      hint: 'Tambahkan <textarea placeholder="Catatan tambahan..."></textarea> dan <button type="submit">Kirim Pesanan</button>.',
      quickTags: ['<textarea></textarea>', '<button type="submit"></button>'],
      starterCode: `<form>
  <label for="nama">Nama Pemesan</label>
  <input id="nama" type="text" placeholder="Raka" />
  <!-- Tambahkan <textarea> dan <button type="submit"> di bawah sini -->
  
</form>`,
      validate(code, doc) {
        const form = doc.querySelector('form');
        if (!form) {
          return {
            ok: false,
            message: 'Tag <form> belum ketemu.',
          };
        }

        const textarea = form.querySelector('textarea');
        if (!textarea) {
          return {
            ok: false,
            message: 'Tambahkan <textarea></textarea> di dalam <form> untuk catatan pesanan.',
          };
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn || !submitBtn.textContent.replace(/\s+/g, ' ').trim()) {
          return {
            ok: false,
            message: 'Tambahkan <button type="submit">...</button> dengan tulisan tombol di dalam <form>.',
          };
        }

        return {
          ok: true,
          message: 'Beres! Form pesan kilat warung kopimu sudah lengkap dan Bab 03 tamat.',
        };
      },
    },
  ],
};
