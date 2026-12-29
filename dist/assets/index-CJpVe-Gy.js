(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const Ea={id:"html-dasar",order:1,track:"html",trackOrder:1,trackLabel:"HTML 1",title:"HTML Dasar (Bener-bener Dasar)",subtitle:"Bikin halaman web pertama dari nol. Pelan-pelan aja, mulai dari judul, paragraf, sampai kartu nama mini.",badge:"Nol Pengalaman",estimatedTime:"± 10 Menit",xpReward:100,tagLabel:"BAB 01",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-warung-kopi",title:"1. Kenalan sama Tag (<h1> & <p>)",shortLabel:"Judul & Paragraf",explanation:`
        <p>Anggap saja HTML itu papan tulis di warung kopi. Sebelum menghiasinya macam-macam, kita perlu menulis teksnya dulu dengan jelas.</p>
        <p class="mt-2">Di HTML, teks dibungkus pakai <strong>tag</strong>: <code>&lt;h1&gt;...&lt;/h1&gt;</code> buat <strong>judul besar</strong>, dan <code>&lt;p&gt;...&lt;/p&gt;</code> buat <strong>paragraf</strong> biasa di bawahnya.</p>
      `,task:"Ubah teks di dalam <h1> menjadi nama warung kopi virtual versimu, lalu tambahkan 1 tag <p> di bawahnya sebagai kalimat pembuka (minimal 5 huruf).",hint:"Contoh: <h1>Warung Kopi Sudut</h1> lalu di baris bawahnya tulis <p>Buka tiap sore buat yang mau ngoding pelan-pelan.</p>",quickTags:["<h1></h1>","<p></p>"],starterCode:`<!-- Ganti nama warungnya, lalu tambah kalimat pembuka pakai <p> -->
<h1>Nama Warung Kopi</h1>`,validate(a,t){const e=t.querySelector("h1"),n=t.querySelector("p");return!e||!e.textContent.trim()?{ok:!1,message:"Tag <h1> belum ketemu atau masih kosong. Tulis judul warungnya dulu ya."}:e.textContent.trim().toLowerCase()==="nama warung kopi"?{ok:!1,message:'Judulnya masih "Nama Warung Kopi". Coba ganti jadi nama warung versimu sendiri.'}:!n||n.textContent.trim().length<5?{ok:!1,message:"Sekarang tambahkan tag <p>...</p> di bawah <h1> berisi kalimat pembuka minimal 5 huruf."}:{ok:!0,message:"Pas! Papan nama warung kopi virtualmu sudah berdiri rapi."}}},{id:"tahap-2-tebal-miring",title:"2. Tebal & Miring (<strong> & <em>)",shortLabel:"Tebal & Miring",explanation:`
        <p>Kalau semua tulisan bentuknya sama rata, pembaca kadang bingung mana bagian yang penting.</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li>Pakai <code>&lt;strong&gt;...&lt;/strong&gt;</code> biar kata tertentu tampil <strong>tebal</strong>.</li>
          <li>Pakai <code>&lt;em&gt;...&lt;/em&gt;</code> biar kata tertentu tampil <em>miring</em>.</li>
        </ul>
      `,task:"Di dalam paragraf yang ada, bungkus minimal satu kata pakai <strong> dan minimal satu kata lagi pakai <em>.",hint:"Contoh: <p>Kopi susu <strong>gula aren</strong> paling pas diminum <em>sore hari</em>.</p>",quickTags:["<strong></strong>","<em></em>","<p></p>"],starterCode:"<p>Kopi susu gula aren paling pas diminum sore hari sambil baca catatan.</p>",validate(a,t){const e=t.querySelector("strong"),n=t.querySelector("em");return!e||!e.textContent.trim()?{ok:!1,message:"Belum ada kata yang dibungkus <strong>...</strong>. Coba tebalkan satu kata dulu."}:!n||!n.textContent.trim()?{ok:!1,message:"Tag <strong> sudah oke! Tinggal bungkus satu kata lain pakai <em>...</em>."}:{ok:!0,message:"Sip, sekarang penekanan kalimatnya jauh lebih enak dibaca."}}},{id:"tahap-3-tombol-tautan",title:"3. Bikin Tombol & Tautan (<button> & <a>)",shortLabel:"Tombol & Tautan",explanation:`
        <p>Halaman web terasa hidup kalau pengunjung bisa mengeklik sesuatu. Ada dua tag yang paling sering dipakai:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;button&gt;...&lt;/button&gt;</code> untuk bikin <strong>tombol</strong> aksi.</li>
          <li><code>&lt;a href="..."&gt;...&lt;/a&gt;</code> untuk bikin <strong>tautan (link)</strong> ke halaman lain.</li>
        </ul>
      `,task:'Buat 1 tombol ajakan pakai <button>, dan 1 tautan pakai <a> yang punya atribut href (misal href="https://contoh.com").',hint:'Contoh: <button>Pesan Kopi</button> dan <a href="https://contoh.com">Lihat Menu</a>',quickTags:["<button></button>",'<a href="https://"></a>'],starterCode:`<h3>Meja Pemesanan</h3>
<!-- Tambahkan <button> dan <a href="..."> di bawah sini -->
`,validate(a,t){const e=t.querySelector("button"),n=t.querySelector("a");if(!e||!e.textContent.trim())return{ok:!1,message:"Tombol <button> belum ada atau teksnya masih kosong nih."};if(!n||!n.textContent.trim())return{ok:!1,message:"Tautan <a> belum ada atau belum dikasih teks link."};const i=n.getAttribute("href");return!i||!i.trim()?{ok:!1,message:'Tag <a> sudah ada, jangan lupa isi atribut href="..." di dalamnya ya.'}:{ok:!0,message:"Mantap! Tombol ajakan dan tautanmu sudah siap diklik."}}},{id:"tahap-4-mini-project",title:"4. Mini-Project Santai: Kartu Nama Digital",shortLabel:"Kartu Nama",explanation:`
        <p>Sekarang kita gabungkan semua tag tadi jadi satu benda nyata: <strong>kartu nama digital mini</strong>.</p>
        <p class="mt-2">Kotak kartunya (<code>&lt;div class="kartu"&gt;</code>) sudah disiapkan. Tinggal kamu isi bagian dalamnya pelan-pelan.</p>
      `,task:'Isi di dalam <div class="kartu"> dengan: 1) Nama kamu pakai <h2>, 2) Perkenalan singkat pakai <p> yang ada <strong> atau <em>, dan 3) Tombol sapaan pakai <button>.',hint:'Susun di dalam <div class="kartu">...</div>: <h2>Namamu</h2>, <p>Suka ngopi dan <strong>ngoding santai</strong>.</p>, dan <button>Kenalan Yuk</button>.',quickTags:["<h2></h2>","<p></p>","<strong></strong>","<em></em>","<button></button>"],starterCode:`<div class="kartu" style="padding: 20px; border: 2px solid #1E1E1C; box-shadow: 4px 4px 0 #1E1E1C; background: #FAF7F2;">
  <!-- Susun kartu namamu di sini: <h2>, <p> dengan <strong>/<em>, dan <button> -->
  
</div>`,validate(a,t){const e=t.querySelector(".kartu")||t.body,n=e.querySelector("h2"),i=e.querySelector("p"),s=e.querySelector("strong, em"),r=e.querySelector("button");return!n||!n.textContent.trim()?{ok:!1,message:"Tulis namamu pakai tag <h2>...</h2> di dalam kotak kartu ya."}:!i||!i.textContent.trim()?{ok:!1,message:"Tambahkan perkenalan singkat pakai <p>...</p> di bawah namamu."}:!s||!s.textContent.trim()?{ok:!1,message:"Selipkan <strong> atau <em> di dalam paragraf <p> biar ada kata yang menonjol."}:!r||!r.textContent.trim()?{ok:!1,message:"Terakhir, tambahkan tombol sapaan pakai <button>...</button> di dalam kartu."}:{ok:!0,message:"Beres! Kartu nama digital pertamamu sudah jadi dan Bab 01 resmi tamat."}}}]},Ta=Object.freeze(Object.defineProperty({__proto__:null,default:Ea},Symbol.toStringTag,{value:"Module"})),ja="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90' viewBox='0 0 120 90'%3E%3Crect width='120' height='90' rx='8' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M36 38h34v22a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14V38z' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M70 43h8a7 7 0 0 1 0 14h-8' fill='none' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M46 26c0-5 5-5 5-10M57 26c0-5 5-5 5-10' fill='none' stroke='%23D96B43' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E",La={id:"html-gambar-list",order:2,track:"html",trackOrder:2,trackLabel:"HTML 2",title:"HTML Gambar & Daftar",subtitle:"Bikin daftar belanja, langkah seduh kopi yang urut, sampai pasang gambar menu yang ramah pembaca.",badge:"Pemula Santai",estimatedTime:"± 10 Menit",xpReward:90,tagLabel:"BAB 02",accentColor:"#D96B43",lessons:[{id:"tahap-1-daftar-belanja",title:"1. Daftar Belanja Warung (<ul> & <li>)",shortLabel:"Daftar Acak",explanation:`
        <p>Kalau mau menulis daftar yang urutannya nggak terlalu penting—misalnya daftar belanjaan—kita pakai <code>&lt;ul&gt;</code> (<em>unordered list</em>).</p>
        <p class="mt-2">Setiap barang di dalamnya dibungkus pakai tag <code>&lt;li&gt;...&lt;/li&gt;</code>.</p>
      `,task:"Buat 1 daftar <ul> berisi minimal 3 barang belanjaan warung kopi menggunakan tag <li>.",hint:"Contoh: <ul><li>Biji kopi</li><li>Susu segar</li><li>Gula aren</li></ul>",quickTags:["<ul></ul>","<li></li>"],starterCode:`<h3>Belanjaan Sore</h3>
<!-- Tambahkan <ul> dengan minimal 3 <li> di bawah sini -->
<ul>
  <li>Biji kopi</li>
</ul>`,validate(a,t){const e=t.querySelector("ul");if(!e)return{ok:!1,message:"Tag <ul> belum ketemu nih. Bungkus daftarnya pakai <ul>...</ul> ya."};const n=Array.from(e.querySelectorAll("li")).filter(i=>i.textContent.replace(/\s+/g," ").trim().length>0);return n.length<3?{ok:!1,message:`Baru ada ${n.length} barang di dalam <ul>. Tambahkan minimal 3 tag <li> yang ada isinya.`}:{ok:!0,message:"Rapi! Daftar belanjaan warungnya sudah lengkap dengan poin-poin."}}},{id:"tahap-2-langkah-seduh",title:"2. Urutan Langkah Seduh Kopi (<ol> & <li>)",shortLabel:"Daftar Urut",explanation:`
        <p>Beda sama daftar belanja, resep atau cara menyeduh kopi harus berurutan. Untuk itu kita pakai <code>&lt;ol&gt;</code> (<em>ordered list</em>) biar otomatis muncul nomor 1, 2, 3.</p>
        <p class="mt-2">Isinya tetap pakai tag <code>&lt;li&gt;...&lt;/li&gt;</code> ya.</p>
      `,task:"Buat 1 daftar berurutan <ol> berisi minimal 3 langkah menyeduh kopi menggunakan <li>.",hint:"Contoh: <ol><li>Panaskan air</li><li>Tuang ke bubuk kopi</li><li>Aduk pelan</li></ol>",quickTags:["<ol></ol>","<li></li>"],starterCode:`<h3>Cara Seduh Kopi</h3>
<!-- Buat <ol> dengan minimal 3 langkah <li> -->
`,validate(a,t){const e=t.querySelector("ol");if(!e)return{ok:!1,message:"Tag <ol> belum ada nih. Pakai <ol>...</ol> supaya langkahnya bernomor."};const n=Array.from(e.querySelectorAll("li")).filter(i=>i.textContent.replace(/\s+/g," ").trim().length>0);return n.length<3?{ok:!1,message:`Baru ada ${n.length} langkah di dalam <ol>. Isi minimal 3 langkah <li> ya.`}:{ok:!0,message:"Mantap! Langkah seduh kopinya sudah urut dari awal sampai siap minum."}}},{id:"tahap-3-gambar-menu",title:"3. Gambar Menu & Teks Alternatif (<img>)",shortLabel:"Gambar & Alt",explanation:`
        <p>Untuk menampilkan gambar, kita pakai tag <code>&lt;img&gt;</code>. Tag ini nggak punya penutup, tapi wajib punya dua atribut penting:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>src="..."</code> untuk alamat gambarnya (di sini kita pakai gambar SVG lokal).</li>
          <li><code>alt="..."</code> untuk deskripsi teks kalau gambar gagal dimuat atau dibaca screen reader.</li>
        </ul>
      `,task:'Tambahkan atribut alt="..." yang bermakna (minimal 4 huruf) pada tag <img> yang sudah disediakan.',hint:'Tambahkan alt="Ilustrasi cangkir kopi hangat" di dalam tag <img>.',quickTags:['alt="Secangkir kopi hangat"'],starterCode:`<h3>Menu Andalan</h3>
<img src="${ja}" />
<p>Kopi Tubruk Hangat</p>`,validate(a,t){const e=t.querySelector("img");return e?(e.getAttribute("src")||"").trim()?(e.getAttribute("alt")||"").replace(/\s+/g," ").trim().length<4?{ok:!1,message:'Tambahkan atribut alt="..." yang menjelaskan gambarnya (minimal 4 huruf).'}:{ok:!0,message:"Pas! Gambar menu tampil jelas dan ramah aksesibilitas. Bab 02 tamat!"}:{ok:!1,message:'Atribut src="..." pada <img> masih kosong.'}:{ok:!1,message:"Tag <img>-nya terhapus nih. Kembalikan tag <img> atau klik Reset Kode."}}}]},Ma=Object.freeze(Object.defineProperty({__proto__:null,default:La},Symbol.toStringTag,{value:"Module"})),Aa={id:"html-tabel-form",order:3,track:"html",trackOrder:3,trackLabel:"HTML 3",title:"HTML Tabel & Form Santai",subtitle:"Susun daftar harga menu pakai tabel rapi, lalu bikin kotak pesan sederhana buat pengunjung warung.",badge:"Pemula Santai",estimatedTime:"± 12 Menit",xpReward:90,tagLabel:"BAB 03",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-tabel-menu",title:"1. Daftar Harga Menu (<table>, <thead>, <tbody>)",shortLabel:"Tabel Menu",explanation:`
        <p>Kalau mau menampilkan daftar menu lengkap dengan harganya biar sejajar rapi, kita pakai <code>&lt;table&gt;</code>.</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;thead&gt;</code> berisi judul kolom pakai <code>&lt;tr&gt;</code> dan <code>&lt;th&gt;</code>.</li>
          <li><code>&lt;tbody&gt;</code> berisi baris data menu pakai <code>&lt;tr&gt;</code> dan <code>&lt;td&gt;</code>.</li>
        </ul>
      `,task:"Lengkapi tabel menu di bawah agar memiliki <thead> dengan minimal 2 <th> (misal Menu & Harga), dan <tbody> dengan minimal 2 baris <tr> yang masing-masing punya 2 <td>.",hint:"Tambahkan satu baris <tr><td>Pisang Goreng</td><td>Rp 12.000</td></tr> lagi di dalam <tbody>.",quickTags:["<tr></tr>","<th></th>","<td></td>"],starterCode:`<table>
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
</table>`,validate(a,t){const e=t.querySelector("table");if(!e)return{ok:!1,message:"Tag <table> belum ketemu nih."};const n=e.querySelector("thead");if((n?Array.from(n.querySelectorAll("th")).filter(l=>l.textContent.replace(/\s+/g," ").trim()):[]).length<2)return{ok:!1,message:"Pastikan <thead> punya minimal 2 judul kolom <th> yang ada isinya."};const s=e.querySelector("tbody"),o=(s?Array.from(s.querySelectorAll("tr")):[]).filter(l=>Array.from(l.querySelectorAll("td")).filter(m=>m.textContent.replace(/\s+/g," ").trim()).length>=2);return o.length<2?{ok:!1,message:`Baru ada ${o.length} baris menu di dalam <tbody>. Tambahkan minimal 2 baris <tr> dengan masing-masing 2 <td>.`}:{ok:!0,message:"Rapi! Papan daftar harga warungnya sudah enak dilihat."}}},{id:"tahap-2-form-input",title:"2. Kotak Pesan Kilat (<form>, <label>, <input>)",shortLabel:"Form & Input",explanation:`
        <p>Supaya pengunjung bisa menulis nama atau pesanannya, kita pakai <code>&lt;form&gt;</code>.</p>
        <p class="mt-2">Biar rapi dan ramah aksesibilitas, hubungkan <code>&lt;label for="..."&gt;</code> dengan <code>&lt;input id="..."&gt;</code> menggunakan nama <code>id</code> yang sama.</p>
      `,task:'Buat 1 <form> berisi <label for="nama"> dan <input id="nama" type="text"> (atribut for dan id harus sama dan tidak kosong).',hint:'Contoh: <form><label for="nama">Nama Pemesan</label><input id="nama" type="text" placeholder="Tulis namamu" /></form>',quickTags:["<form></form>",'<label for="nama"></label>','<input id="nama" type="text" />'],starterCode:`<h3>Pesan Kilat</h3>
<form>
  <!-- Tambahkan <label for="nama"> dan <input id="nama" type="text"> -->
  
</form>`,validate(a,t){const e=t.querySelector("form");if(!e)return{ok:!1,message:"Tag <form>...</form> belum ada nih."};const n=e.querySelector("label"),i=e.querySelector("input");if(!n||!n.textContent.replace(/\s+/g," ").trim())return{ok:!1,message:"Tambahkan <label> yang ada teksnya di dalam <form>."};if(!i)return{ok:!1,message:"Tambahkan tag <input> di dalam <form>."};const s=(n.getAttribute("for")||"").trim(),r=(i.getAttribute("id")||"").trim();return!s||!r||s!==r?{ok:!1,message:'Pastikan atribut for="..." pada <label> sama persis dengan id="..." pada <input>.'}:{ok:!0,message:"Sip! Label dan kotak input-nya sudah terhubung rapi."}}},{id:"tahap-3-textarea-submit",title:'3. Tombol Kirim & Catatan (<textarea>, <button type="submit">)',shortLabel:"Catatan & Kirim",explanation:`
        <p>Kalau pengunjung mau tulis catatan agak panjang (misal: <em>"esnya sedikit aja"</em>), kita pakai <code>&lt;textarea&gt;&lt;/textarea&gt;</code>.</p>
        <p class="mt-2">Terakhir, tutup dengan tombol <code>&lt;button type="submit"&gt;...&lt;/button&gt;</code> untuk mengirim pesanan.</p>
      `,task:'Tambahkan 1 <textarea> untuk catatan pesanan dan 1 <button type="submit"> di dalam <form>.',hint:'Tambahkan <textarea placeholder="Catatan tambahan..."></textarea> dan <button type="submit">Kirim Pesanan</button>.',quickTags:["<textarea></textarea>",'<button type="submit"></button>'],starterCode:`<form>
  <label for="nama">Nama Pemesan</label>
  <input id="nama" type="text" placeholder="Raka" />
  <!-- Tambahkan <textarea> dan <button type="submit"> di bawah sini -->
  
</form>`,validate(a,t){const e=t.querySelector("form");if(!e)return{ok:!1,message:"Tag <form> belum ketemu."};if(!e.querySelector("textarea"))return{ok:!1,message:"Tambahkan <textarea></textarea> di dalam <form> untuk catatan pesanan."};const i=e.querySelector('button[type="submit"]');return!i||!i.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:'Tambahkan <button type="submit">...</button> dengan tulisan tombol di dalam <form>.'}:{ok:!0,message:"Beres! Form pesan kilat warung kopimu sudah lengkap dan Bab 03 tamat."}}}]},Ba=Object.freeze(Object.defineProperty({__proto__:null,default:Aa},Symbol.toStringTag,{value:"Module"})),Fa={id:"html-struktur-semantik",order:4,track:"html",trackOrder:4,trackLabel:"HTML 4",title:"HTML Struktur & Semantik",subtitle:"Merapikan kerangka halaman warung kopi biar nggak cuma tumpukan <div>, tapi punya bagian yang jelas.",badge:"Penutup Dasar",estimatedTime:"± 12 Menit",xpReward:100,tagLabel:"BAB 04",accentColor:"#D96B43",lessons:[{id:"tahap-1-header-main-footer",title:"1. Kepala & Tubuh Halaman (<header>, <main>, <footer>)",shortLabel:"Kerangka Utama",explanation:`
        <p>Halaman web yang rapi punya tiga bagian utama seperti buku catatan:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;header&gt;</code> untuk kepala halaman (nama warung atau judul).</li>
          <li><code>&lt;main&gt;</code> untuk isi utama yang paling penting.</li>
          <li><code>&lt;footer&gt;</code> untuk kaki halaman (jam buka atau catatan kecil).</li>
        </ul>
      `,task:"Susun kerangka halaman berisi <header>, <main>, dan <footer> yang masing-masing memiliki teks/konten di dalamnya.",hint:"Contoh: <header><h1>Warung Kopi</h1></header><main><p>Menu hari ini</p></main><footer><p>Buka tiap sore</p></footer>",quickTags:["<header></header>","<main></main>","<footer></footer>"],starterCode:`<header>
  <h1>Warung Kopi Sudut</h1>
</header>
<!-- Tambahkan <main> dan <footer> di bawah sini -->
`,validate(a,t){const e=t.querySelector("header"),n=t.querySelector("main"),i=t.querySelector("footer");return!e||!e.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Bagian <header> belum ada atau masih kosong nih."}:!n||!n.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Tambahkan <main>...</main> berisi konten utama halaman."}:!i||!i.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Tambahkan <footer>...</footer> di bagian paling bawah."}:{ok:!0,message:"Rapi! Kerangka kepala, isi utama, dan kaki halaman sudah jelas."}}},{id:"tahap-2-nav-section-article",title:"2. Bagian & Artikel (<nav>, <section>, <article>)",shortLabel:"Bagian & Artikel",explanation:`
        <p>Di dalam kerangka utama, kita bisa mengelompokkan konten lebih rapi lagi:</p>
        <ul class="mt-2 space-y-1 list-disc list-inside text-sm">
          <li><code>&lt;nav&gt;</code> untuk menu navigasi/tautan singkat.</li>
          <li><code>&lt;section&gt;</code> untuk mengelompokkan satu bagian topik (misal daftar menu).</li>
          <li><code>&lt;article&gt;</code> untuk satu catatan mandiri (misal info promo sore).</li>
        </ul>
      `,task:"Buat 1 <nav> (berisi minimal 1 <a>), 1 <section> untuk daftar menu, dan 1 <article> untuk catatan promo.",hint:'Contoh: <nav><a href="#menu">Menu</a></nav><section><h2>Daftar Kopi</h2></section><article><h3>Promo Sore</h3></article>',quickTags:["<nav></nav>","<section></section>","<article></article>"],starterCode:`<nav>
  <a href="#menu">Menu</a>
</nav>
<!-- Tambahkan <section> dan <article> di bawah sini -->
`,validate(a,t){const e=t.querySelector("nav"),n=e?e.querySelector("a"):null,i=t.querySelector("section"),s=t.querySelector("article");return!e||!n||!n.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Pastikan ada <nav> yang berisi minimal satu tautan <a>."}:!i||!i.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Tambahkan <section>...</section> untuk mengelompokkan bagian menu."}:!s||!s.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Tambahkan <article>...</article> untuk catatan promo warung."}:{ok:!0,message:"Sip! Navigasi, bagian menu, dan artikel promo sudah tertata."}}},{id:"tahap-3-rangkuman-mini-halaman",title:"3. Rangkuman Mini Halaman Warung Kopi",shortLabel:"Mini Halaman",explanation:`
        <p>Sebagai penutup dasar HTML, mari gabungkan semua yang sudah kamu pelajari ke dalam satu halaman mini yang utuh dan semantik.</p>
      `,task:"Lengkapi halaman mini dengan: <header> (berisi <h1>), <main> (berisi daftar <ul>/<ol> atau <table> DAN tombol <button> atau <form>), serta <footer>.",hint:"Isi <main> dengan daftar menu <ul><li>Kopi Susu</li></ul> dan <button>Pesan Sekarang</button>, lalu tutup dengan <footer>.",quickTags:["<ul><li></li></ul>","<button></button>","<footer></footer>"],starterCode:`<header>
  <h1>Warung Kopi Nyantui</h1>
</header>
<main>
  <!-- Tambahkan daftar (<ul>/<ol>/<table>) dan <button> atau <form> di sini -->
  
</main>
<!-- Jangan lupa <footer> di bawah -->
`,validate(a,t){const e=t.querySelector("header"),n=e?e.querySelector("h1"):null,i=t.querySelector("main"),s=t.querySelector("footer");return!e||!n||!n.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Pastikan <header> memiliki judul <h1> yang ada isinya."}:i?i.querySelector("ul, ol, table")?i.querySelector("button, form")?!s||!s.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Lengkapi bagian bawah dengan <footer>...</footer>."}:{ok:!0,message:"Selamat! Kamu sudah menuntaskan seluruh dasar HTML di BSN dengan santai."}:{ok:!1,message:"Di dalam <main>, tambahkan <button> atau <form> untuk aksi pengunjung."}:{ok:!1,message:"Di dalam <main>, tambahkan daftar (<ul>/<ol>) atau tabel (<table>)."}:{ok:!1,message:"Tag <main> belum ketemu."}}}]},$a=Object.freeze(Object.defineProperty({__proto__:null,default:Fa},Symbol.toStringTag,{value:"Module"}));function O(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\s+/g," ").trim().toLowerCase()}const _a={id:"css-dasar",order:5,track:"css",trackOrder:1,trackLabel:"CSS 1",title:"CSS Dasar & Penghubung Selektor",subtitle:"Sambungkan HTML ke aturan CSS: atur warna, tipografi, posisi teks, hingga kartu catatan bertoken variabel.",badge:"Fondasi Gaya",estimatedTime:"± 15 Menit",xpReward:110,tagLabel:"BAB 01",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-selektor-warna",title:"1. Selektor (class / id) & Warna",shortLabel:"Selektor & Warna",explanation:`
        <p>Di HTML, kita menandai elemen pakai <code>class="..."</code> atau <code>id="..."</code>. Lalu di dalam blok <code>&lt;style&gt;...&lt;/style&gt;</code>, kita memanggilnya pakai titik (<code>.nama</code>) atau pagar (<code>#nama</code>).</p>
        <p class="mt-2">Gunakan <code>color</code> untuk warna huruf dan <code>background</code> (atau <code>background-color</code>) untuk warna latarnya.</p>
      `,task:"Di dalam <style>, buat aturan untuk .sapaan (atau #sapaan) yang mengatur color dan background / background-color.",hint:"Contoh: .sapaan { color: #FAF7F2; background-color: #3A6B5C; padding: 10px; }",quickTags:[`.sapaan {
  color: #FAF7F2;
  background-color: #3A6B5C;
}`],starterCode:`<style>
  /* Tulis aturan CSS untuk .sapaan di bawah ini */
  .sapaan {
    
  }
</style>

<p class="sapaan">Ngopi sore sambil belajar CSS.</p>`,validate(a,t){const e=O(t);return t.querySelector("[class], [id]")?/[.#][a-z0-9_-]+/i.test(e)?/color\s*:/.test(e)?/(background|background-color)\s*:/.test(e)?{ok:!0,message:"Sip! Selektor berhasil terhubung dan warna teks serta latarnya sudah berubah."}:{ok:!1,message:"Tambahkan properti background: ...; atau background-color: ...; ya."}:{ok:!1,message:"Tambahkan properti color: ...; di dalam aturan CSS-mu."}:{ok:!1,message:"Tambahkan selektor class (.nama) atau id (#nama) di dalam <style>."}:{ok:!1,message:"Pastikan elemen HTML memiliki atribut class atau id."}}},{id:"tahap-2-tipografi-posisi",title:"2. Tipografi & Posisi Teks",shortLabel:"Tipografi & Posisi",explanation:`
        <p>Supaya tulisan enak dibaca, kita bisa mengatur jenis huruf (<code>font-family</code>), ukuran (<code>font-size</code>), jarak antar-baris (<code>line-height</code>), dan perataan teks (<code>text-align</code>).</p>
      `,task:"Lengkapi aturan .kutipan di dalam <style> dengan font-family, font-size, line-height, dan text-align.",hint:"Contoh: .kutipan { font-family: Georgia, serif; font-size: 18px; line-height: 1.6; text-align: center; }",quickTags:["font-family: Georgia, serif;","font-size: 18px;","line-height: 1.6;","text-align: center;"],starterCode:`<style>
  .kutipan {
    /* Tambahkan font-family, font-size, line-height, dan text-align */
    
  }
</style>

<p class="kutipan">Pelan-pelan yang penting nyantol di kepala.</p>`,validate(a,t){const e=O(t),i=["font-family","font-size","line-height","text-align"].filter(s=>!new RegExp(`${s}\\s*:`).test(e));return i.length>0?{ok:!1,message:`Masih ada properti yang belum ditulis: ${i.join(", ")}.`}:{ok:!0,message:"Cakep! Tipografi dan posisi teksnya sudah tertata rapi."}}},{id:"tahap-3-kartu-variabel",title:"3. Kartu Catatan dengan Token CSS Variable",shortLabel:"Kartu & Variabel",explanation:`
        <p>Sekarang kita buat kartu catatan sungguhan memakai <code>padding</code>, <code>margin</code>, <code>border</code>, <code>border-radius</code>, serta minimal satu token variabel <code>var(--...)</code>.</p>
      `,task:"Lengkapi .kartu-catatan (pada <div>/<section>/<article>) dengan padding, margin, border, border-radius, dan minimal satu penggunaan var(--...).",hint:"Gunakan var(--aksen) pada border: 2px solid var(--aksen); lalu isi padding: 14px; margin: 8px; border-radius: 10px;.",quickTags:["padding: 14px;","margin: 8px;","border: 2px solid var(--aksen);","border-radius: 10px;"],starterCode:`<style>
  :root {
    --aksen: #3A6B5C;
  }
  .kartu-catatan {
    /* Tambahkan padding, margin, border, border-radius, dan var(--aksen) */
    
  }
</style>

<article class="kartu-catatan">
  <h3>Catatan Meja Belajar</h3>
  <p>Bab 05 selesai dengan santai.</p>
</article>`,validate(a,t){if(!t.querySelector("div, section, article"))return{ok:!1,message:"Pastikan ada elemen <div>, <section>, atau <article> untuk kartu catatan."};const n=O(t),s=[{name:"padding",regex:/padding\s*:/},{name:"margin",regex:/margin(?:-[a-z]+)?\s*:/},{name:"border",regex:/border\s*:/},{name:"border-radius",regex:/border-radius\s*:/},{name:"var(--...)",regex:/var\(\s*--[a-z0-9_-]+/}].filter(r=>!r.regex.test(n)).map(r=>r.name);return s.length>0?{ok:!1,message:`Lengkapi dulu bagian berikut di CSS: ${s.join(", ")}.`}:{ok:!0,message:"Beres! Kartu catatan bertoken variabelmu sudah jadi dan Bab 05 tamat."}}}]},Pa=Object.freeze(Object.defineProperty({__proto__:null,default:_a},Symbol.toStringTag,{value:"Module"}));function I(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const qa={id:"css-layout-dasar",order:6,track:"css",trackOrder:2,trackLabel:"CSS 2",title:"CSS Layout Dasar: Flexbox & Grid",subtitle:"Susun baris menu pakai Flexbox dan rak kartu pakai CSS Grid biar tata letak halaman rapi di berbagai layar.",badge:"Tata Letak",estimatedTime:"± 15 Menit",xpReward:120,tagLabel:"BAB 02",accentColor:"#D96B43",lessons:[{id:"tahap-1-flexbox-menu",title:"1. Baris Menu dengan Flexbox",shortLabel:"Flexbox",explanation:`
        <p>Kalau elemen mau disusun berjajar ke samping secara rapi, kita pakai <code>display: flex;</code> pada wadahnya.</p>
        <p class="mt-2">Tambahkan <code>gap</code> untuk jarak antar-item, serta <code>justify-content</code> atau <code>align-items</code> untuk mengatur perataan sumbunya.</p>
      `,task:"Lengkapi aturan .baris-menu di dalam <style> dengan display: flex, gap, dan justify-content (atau align-items).",hint:"Contoh: .baris-menu { display: flex; gap: 12px; justify-content: space-between; align-items: center; }",quickTags:["display: flex;","gap: 12px;","justify-content: space-between;","align-items: center;"],starterCode:`<style>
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
</nav>`,validate(a,t){if(!t.querySelector("[class], [id]"))return{ok:!1,message:"Pastikan wadah menu memiliki class atau id."};const n=I(t);return/display\s*:\s*flex\b/.test(n)?/gap\s*:/.test(n)?/(justify-content|align-items)\s*:/.test(n)?{ok:!0,message:"Rapi! Item menu sekarang berjajar sejajar dengan jarak yang pas."}:{ok:!1,message:"Tambahkan justify-content: ...; atau align-items: ...; untuk perataan sumbu."}:{ok:!1,message:"Tambahkan properti gap: ...; untuk memberi jarak antar-item."}:{ok:!1,message:"Tambahkan display: flex; pada wadah .baris-menu."}}},{id:"tahap-2-css-grid",title:"2. Rak Kartu dengan CSS Grid",shortLabel:"CSS Grid",explanation:`
        <p>Untuk menyusun kartu ke dalam kolom-kolom yang terstruktur, gunakan <code>display: grid;</code>.</p>
        <p class="mt-2">Atur jumlah dan lebar kolomnya lewat <code>grid-template-columns</code> (misal <code>1fr 1fr</code> atau <code>repeat(2, 1fr)</code>) dan beri jarak dengan <code>gap</code>.</p>
      `,task:"Lengkapi .rak-kartu (berisi minimal 2 kartu anak) dengan display: grid, grid-template-columns (pakai fr atau repeat), dan gap.",hint:"Contoh: .rak-kartu { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }",quickTags:["display: grid;","grid-template-columns: repeat(2, 1fr);","gap: 12px;"],starterCode:`<style>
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
</section>`,validate(a,t){const e=t.querySelector(".rak-kartu, [class], [id]");if((e?Array.from(e.children):[]).length<2)return{ok:!1,message:"Pastikan wadah grid berisi minimal 2 kartu anak."};const i=I(t);return/display\s*:\s*grid\b/.test(i)?/grid-template-columns\s*:[^;]*(fr|repeat\s*\()/.test(i)?/gap\s*:/.test(i)?{ok:!0,message:"Mantap! Rak kartumu sudah tersusun rapi dalam kolom Grid."}:{ok:!1,message:"Tambahkan properti gap: ...; di antara kartu."}:{ok:!1,message:"Tambahkan grid-template-columns dengan satuan fr atau repeat(...)."}:{ok:!1,message:"Tambahkan display: grid; pada wadah .rak-kartu."}}},{id:"tahap-3-responsif-token",title:"3. Tata Letak Responsif & Token Variabel",shortLabel:"Responsif & Token",explanation:`
        <p>Agar tata letak nggak meluber di layar sempit, kita bisa pakai <code>flex-wrap: wrap;</code> (untuk Flexbox) atau <code>repeat(auto-fit, minmax(140px, 1fr))</code> (untuk Grid).</p>
        <p class="mt-2">Gabungkan juga dengan token variabel CSS <code>var(--...)</code> agar jarak atau warnanya konsisten.</p>
      `,task:"Lengkapi .wadah-menu dengan gap, flex-wrap (atau repeat(..., minmax(...))), dan minimal satu penggunaan var(--...).",hint:"Contoh: .wadah-menu { display: flex; flex-wrap: wrap; gap: var(--jarak); padding: 12px; }",quickTags:["flex-wrap: wrap;","gap: var(--jarak);","repeat(auto-fit, minmax(140px, 1fr))"],starterCode:`<style>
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
</div>`,validate(a,t){const e=I(t);return/gap\s*:/.test(e)?/flex-wrap\s*:\s*wrap\b/.test(e)||/repeat\s*\([^)]*minmax\s*\(/.test(e)?/var\(\s*--[a-z0-9_-]+/.test(e)?{ok:!0,message:"Beres! Tata letak responsif bertoken variabelmu sudah siap dan Bab 06 tamat."}:{ok:!1,message:"Gunakan minimal satu token variabel CSS var(--...) di dalam CSS."}:{ok:!1,message:"Tambahkan flex-wrap: wrap; atau repeat(..., minmax(...)) agar responsif."}:{ok:!1,message:"Pastikan properti gap: ...; sudah ditulis."}}}]},Ka=Object.freeze(Object.defineProperty({__proto__:null,default:qa},Symbol.toStringTag,{value:"Module"})),Y="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60' viewBox='0 0 80 60'%3E%3Crect width='80' height='60' rx='6' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='2'/%3E%3Crect x='22' y='20' width='28' height='22' rx='4' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='2'/%3E%3C/svg%3E";function G(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Da={id:"proyek-mini-html-css",order:7,track:"html-css",trackOrder:5,trackLabel:"HTML + CSS",title:"Proyek Mini: Katalog & Catatan Kedai",subtitle:"Gabungkan semua fondasi HTML & CSS dari Bab 01–06 menjadi satu halaman kedai mini yang utuh.",badge:"Proyek Mini",estimatedTime:"± 20 Menit",xpReward:150,tagLabel:"BAB 07",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-kerangka-navigasi",title:"1. Kerangka Semantik & Baris Navigasi",shortLabel:"Kerangka & Nav",explanation:`
        <p>Mulai proyek mini dengan menyusun kerangka semantik lengkap: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, dan <code>&lt;footer&gt;</code>.</p>
        <p class="mt-2">Atur baris navigasinya pakai <code>display: flex;</code>, <code>gap</code>, serta warna dengan selektor <code>class</code> atau <code>id</code>.</p>
      `,task:"Lengkapi kerangka <header>, <nav>, <main>, <footer> serta aturan CSS untuk .nav-kedai dengan display: flex, gap, dan color/background.",hint:"Tambahkan display: flex; gap: 12px; background: #3A6B5C; color: #FAF7F2; pada .nav-kedai, lalu isi <footer>.",quickTags:["display: flex;","gap: 12px;","<footer></footer>"],starterCode:`<style>
  .nav-kedai {
    padding: 10px 14px;
    /* Tambahkan display: flex, gap, color, dan background */
    
  }
</style>

<header>
  <h1>Kedai Nyantui</h1>
  <nav class="nav-kedai">
    <a href="#menu">Menu</a>
    <a href="#pesan">Pesan</a>
  </nav>
</header>
<main>
  <p>Selamat datang di kedai sore.</p>
</main>
<!-- Tambahkan <footer> di bawah sini -->
`,validate(a,t){const e=t.querySelector("header"),n=t.querySelector("nav"),i=t.querySelector("main"),s=t.querySelector("footer");if(!e||!n||!i||!s||!s.textContent.replace(/\s+/g," ").trim())return{ok:!1,message:"Pastikan <header>, <nav>, <main>, dan <footer> semuanya ada dan terisi."};const r=G(t);return!/[.#][a-z0-9_-]+/i.test(r)||!/(color|background)\s*:/.test(r)?{ok:!1,message:"Atur warna/latar pada selektor .nav-kedai di dalam <style>."}:!/display\s*:\s*flex\b/.test(r)||!/gap\s*:/.test(r)?{ok:!1,message:"Tambahkan display: flex; dan gap: ...; pada .nav-kedai."}:{ok:!0,message:"Mantap! Kerangka semantik dan navigasi kedai sudah berdiri rapi."}}},{id:"tahap-2-rak-grid-tabel",title:"2. Rak Menu Grid & Tabel Harga",shortLabel:"Grid & Tabel",explanation:`
        <p>Sekarang tampilkan minimal 2 kartu menu bergambar (<code>&lt;img alt="..."&gt;</code>) di dalam wadah <code>display: grid</code>, lengkap dengan tabel harga (<code>&lt;table&gt;</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>) dan token <code>var(--...)</code>.</p>
      `,task:"Lengkapi .rak-menu dengan display: grid, grid-template-columns, gap, dan var(--...), serta pastikan ada minimal 2 <img> dengan alt terisi dan <table> berisi <thead> + <tbody>.",hint:'Tambahkan display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--jarak); pada .rak-menu dan isi alt="..." pada kedua <img>.',quickTags:["display: grid;","grid-template-columns: repeat(2, 1fr);","gap: var(--jarak);",'alt="Menu kedai"'],starterCode:`<style>
  :root {
    --jarak: 12px;
    --kertas: #F3EFE6;
  }
  .rak-menu {
    background: var(--kertas);
    padding: 12px;
    /* Tambahkan display: grid, grid-template-columns, dan gap pakai var(--jarak) */
    
  }
  .kartu-menu {
    background: #FFFFFF;
    padding: 10px;
    border: 1.5px solid #1E1E1C;
  }
</style>

<section class="rak-menu">
  <article class="kartu-menu">
    <img src="${Y}" />
    <h4>Kopi Susu</h4>
  </article>
  <article class="kartu-menu">
    <img src="${Y}" />
    <h4>Matcha Hangat</h4>
  </article>
</section>

<table>
  <thead>
    <tr><th>Menu</th><th>Harga</th></tr>
  </thead>
  <tbody>
    <tr><td>Kopi Susu</td><td>Rp 15.000</td></tr>
  </tbody>
</table>`,validate(a,t){if(Array.from(t.querySelectorAll("img")).filter(s=>(s.getAttribute("alt")||"").replace(/\s+/g," ").trim().length>=3).length<2)return{ok:!1,message:'Pastikan minimal 2 gambar <img> memiliki atribut alt="..." yang bermakna.'};const n=t.querySelector("table");if(!n||!n.querySelector("thead")||!n.querySelector("tbody"))return{ok:!1,message:"Pastikan <table> memiliki <thead> dan <tbody>."};const i=G(t);return!/display\s*:\s*grid\b/.test(i)||!/grid-template-columns\s*:/.test(i)||!/gap\s*:/.test(i)?{ok:!1,message:"Lengkapi .rak-menu dengan display: grid, grid-template-columns, dan gap."}:/var\(\s*--[a-z0-9_-]+/.test(i)?{ok:!0,message:"Sip! Rak menu Grid, gambar ber-alt, dan tabel harga sudah lengkap."}:{ok:!1,message:"Gunakan minimal satu token var(--...) di dalam CSS."}}},{id:"tahap-3-form-responsif",title:"3. Formulir Pesanan & Responsivitas",shortLabel:"Form Responsif",explanation:`
        <p>Terakhir, buat formulir pesanan yang nyaman dipakai: pasangkan <code>&lt;label for="..."&gt;</code> dengan <code>&lt;input id="..."&gt;</code>/<code>&lt;textarea&gt;</code> dan tombol kirim.</p>
        <p class="mt-2">Bungkus dengan <code>padding</code>, <code>margin</code>, <code>border-radius</code>, serta <code>gap</code> + <code>flex-wrap: wrap</code> (atau <code>repeat(..., minmax(...))</code>).</p>
      `,task:'Lengkapi .form-kedai dengan padding, margin, border-radius, gap, dan flex-wrap: wrap (atau repeat(..., minmax(...))), serta pastikan <label for="pemesan"> terhubung ke <input id="pemesan"> + <button>.',hint:"Tambahkan flex-wrap: wrap; gap: 10px; padding: 14px; margin-top: 8px; border-radius: 10px; pada .form-kedai.",quickTags:["flex-wrap: wrap;","gap: 10px;","padding: 14px;","border-radius: 10px;"],starterCode:`<style>
  .form-kedai {
    display: flex;
    border: 1.5px solid #1E1E1C;
    background: #FAF7F2;
    /* Tambahkan padding, margin, border-radius, gap, dan flex-wrap: wrap */
    
  }
</style>

<form class="form-kedai">
  <label for="pemesan">Nama</label>
  <input id="pemesan" type="text" placeholder="Raka" />
  <button type="submit">Kirim</button>
</form>`,validate(a,t){const e=t.querySelector("form"),n=e==null?void 0:e.querySelector("label[for]"),i=((n==null?void 0:n.getAttribute("for"))||"").trim(),s=i?e==null?void 0:e.querySelector(`#${CSS.escape(i)}`):null,r=e==null?void 0:e.querySelector("button");if(!e||!n||!s||!r)return{ok:!1,message:'Pastikan <form> memiliki <label for="..."> yang cocok dengan id input/textarea serta <button>.'};const o=G(t);return/padding\s*:/.test(o)&&/margin(?:-[a-z]+)?\s*:/.test(o)&&/border-radius\s*:/.test(o)?/gap\s*:/.test(o)&&(/flex-wrap\s*:\s*wrap\b/.test(o)||/repeat\s*\([^)]*minmax\s*\(/.test(o))?{ok:!0,message:"Selamat! Proyek Mini Bab 07 tuntas dan seluruh kurikulum dasar HTML & CSS selesai."}:{ok:!1,message:"Tambahkan gap serta flex-wrap: wrap (atau repeat(..., minmax(...))) agar responsif."}:{ok:!1,message:"Lengkapi CSS dengan padding, margin, dan border-radius."}}}]},Ra=Object.freeze(Object.defineProperty({__proto__:null,default:Da},Symbol.toStringTag,{value:"Module"}));function N(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function M(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const Ha={id:"js-dasar",order:8,track:"js",trackOrder:1,trackLabel:"JS 1",title:"JavaScript Dasar: Logika Kedai",subtitle:"Bikin halaman kedai mini jadi hidup: simpan data menu di variabel, hitung subtotal, dan tentukan status pesanan.",badge:"Logika JS",estimatedTime:"± 15 Menit",xpReward:130,tagLabel:"BAB 01",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-variabel-kedai",title:"1. Variabel & Tipe Data Kedai",shortLabel:"Variabel",explanation:'\n        <p>Di JavaScript, kita menyimpan data pakai <code>const</code> (nilai tetap) atau <code>let</code> (nilai bisa berubah).</p>\n        <p class="mt-2">Gabungkan <em>string</em>, <em>number</em>, <em>boolean</em>, dan <em>template literal</em> (<code>`... ${variabel}`</code>) untuk membuat info kedai.</p>\n      ',task:"Buat const namaKedai (string), let hargaSatuan (number > 0), const tersedia (boolean), dan const infoMenu menggunakan template literal (`...${...}`).",hint:"Contoh: const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;",quickTags:['const namaKedai = "Kedai Nyantui";',"let hargaSatuan = 15000;","const tersedia = true;","const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;"],starterCode:`const namaKedai = "Kedai Nyantui";
let hargaSatuan = 15000;
const tersedia = true;
// Buat const infoMenu memakai template literal (\`...\${...}\`)
`,validate(a){const t=N(a);if(!/\bconst\b/.test(t)||!/\blet\b/.test(t))return{ok:!1,message:"Gunakan const dan let untuk mendeklarasikan variabel kedai."};if(!/`[^`]*\$\{[^}]+\}[^`]*`/.test(t))return{ok:!1,message:"Buat infoMenu menggunakan template literal (`...${...}`)."};try{const e=M(t,'{ namaKedai: typeof namaKedai === "string" ? namaKedai : "", hargaSatuan, tersedia, infoMenu }');return!e.namaKedai.trim()||typeof e.hargaSatuan!="number"||e.hargaSatuan<=0||typeof e.tersedia!="boolean"?{ok:!1,message:"Pastikan namaKedai (string), hargaSatuan (number > 0), dan tersedia (boolean) terisi benar."}:typeof e.infoMenu!="string"||!e.infoMenu.includes(e.namaKedai)?{ok:!1,message:"Pastikan infoMenu berisi teks gabungan yang memuat namaKedai."}:{ok:!0,message:`Mantap! Output: "${e.infoMenu}"`}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}},{id:"tahap-2-operator-subtotal",title:"2. Operator & Hitung Subtotal",shortLabel:"Subtotal",explanation:`
        <p>Gunakan operator aritmetika (<code>*</code>, <code>-</code>, <code>+</code>), perbandingan (<code>>=</code>), serta <em>fallback</em> nilai (<code>||</code> atau <code>??</code>) untuk menghitung total pesanan.</p>
      `,task:"Buat fungsi hitungTotal(jumlah, harga, diskon) yang memakai fallback (jumlah || 1), menghitung subtotal = jumlah * harga, dan mengurangi diskon jika subtotal >= 30000.",hint:"Contoh: const jml = jumlah || 1; const subtotal = jml * harga; return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;",quickTags:["function hitungTotal(jumlah, harga, diskon) {","const subtotal = (jumlah || 1) * harga;","return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;"],starterCode:`function hitungTotal(jumlah, harga, diskon) {
  // Gunakan fallback jumlah || 1, hitung subtotal, lalu cek diskon jika >= 30000
  
}`,validate(a){const t=N(a);if(!/(\|\||\?\?)/.test(t))return{ok:!1,message:"Gunakan operator fallback (|| atau ??) untuk nilai default."};if(!/>=|<=|>|</.test(t))return{ok:!1,message:"Gunakan operator perbandingan (misal >= 30000) untuk syarat diskon."};try{const e=M(t,"hitungTotal(2, 15000, 5000)"),n=M(t,"hitungTotal(1, 15000, 5000)"),i=M(t,"hitungTotal(0, 15000, 0)");return e!==25e3?{ok:!1,message:`Untuk hitungTotal(2, 15000, 5000), hasilnya harus 25000 (saat ini: ${e}).`}:n!==15e3?{ok:!1,message:`Untuk hitungTotal(1, 15000, 5000), subtotal < 30000 sehingga harus 15000 (saat ini: ${n}).`}:i!==15e3?{ok:!1,message:`Untuk jumlah 0, fallback harus menjadikannya 1 * 15000 = 15000 (saat ini: ${i}).`}:{ok:!0,message:"Tepat! Perhitungan subtotal, diskon, dan fallback nilainya sudah akurat."}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}},{id:"tahap-3-percabangan-status",title:"3. Percabangan Status Pesanan",shortLabel:"If / Else",explanation:`
        <p>Dengan <code>if / else</code> dan operator logika (<code>&&</code> / <code>||</code>), kita bisa mengecek input kosong (<em>guard</em>) sebelum mengonfirmasi pesanan.</p>
      `,task:'Buat fungsi cekStatus(nama, jumlah) yang mengembalikan "Data tidak lengkap" jika nama kosong atau jumlah <= 0, dan mengembalikan "Pesanan diterima" jika valid.',hint:'if (!nama || jumlah <= 0) { return "Data tidak lengkap"; } else { return "Pesanan diterima"; }',quickTags:["if (!nama || jumlah <= 0) {",'return "Data tidak lengkap";',"} else {",'return "Pesanan diterima";'],starterCode:`function cekStatus(nama, jumlah) {
  // Tambahkan guard if / else untuk mengecek nama dan jumlah
  
}`,validate(a){const t=N(a);if(!/\bif\b/.test(t)||!/\belse\b/.test(t))return{ok:!1,message:"Gunakan percabangan if dan else di dalam fungsi cekStatus."};if(!/(&&|\|\|)/.test(t))return{ok:!1,message:"Gunakan operator logika && atau || untuk mengecek kondisi gabungan."};try{const e=M(t,'cekStatus("", 2)'),n=M(t,'cekStatus("Raka", 0)'),i=M(t,'cekStatus("Raka", 2)');return e!=="Data tidak lengkap"||n!=="Data tidak lengkap"?{ok:!1,message:'Guard gagal: jika nama kosong atau jumlah <= 0, harus mengembalikan "Data tidak lengkap".'}:i!=="Pesanan diterima"?{ok:!1,message:'Jika nama terisi dan jumlah > 0, harus mengembalikan "Pesanan diterima".'}:{ok:!0,message:"Beres! Logika guard dan status pesanan kedai sudah berjalan mulus. Bab 08 tamat!"}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}}]},Oa=Object.freeze(Object.defineProperty({__proto__:null,default:Ha},Symbol.toStringTag,{value:"Module"}));function Q(a){return Array.from(a.querySelectorAll("style")).map(t=>t.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Ia={id:"css-3",order:9,track:"css",trackOrder:3,trackLabel:"CSS 3",title:"Custom Properties & Token Warna",subtitle:"Simpan warna permukaan, tinta, dan garis tepi ke dalam variabel CSS yang terkurung rapi di kontainer.",badge:"Token Gaya",estimatedTime:"± 12 Menit",xpReward:100,tagLabel:"CSS 3",accentColor:"#3A6B5C",lessons:[{id:"css3-tahap-1-token-lokal",title:"1. Token --surface, --ink, dan --border",shortLabel:"Token Lokal",explanation:`
        <p>Kita bisa mendefinisikan variabel CSS langsung di kelas kontainer (misal <code>.kotak-token</code>) agar tidak bocor ke luar.</p>
      `,task:"Definisikan --surface, --ink, dan --border di dalam .kotak-token lalu pakai dengan var(--...).",hint:"Contoh: .kotak-token { --surface: #FAF7F2; --ink: #1E1E1C; --border: #3A6B5C; background: var(--surface); color: var(--ink); border: 1.5px solid var(--border); }",quickTags:["--surface: #FAF7F2;","--ink: #1E1E1C;","--border: #3A6B5C;","var(--surface)"],starterCode:`<style>
  .kotak-token {
    padding: 14px;
    /* Definisikan --surface, --ink, --border dan gunakan var(...) */
    
  }
</style>

<div class="kotak-token">
  <strong>Token Lokal</strong>
  <p>Warna terkontrol di dalam wadah.</p>
</div>`,validate(a,t){const e=Q(t);return/--surface\s*:/.test(e)&&/--ink\s*:/.test(e)&&/--border\s*:/.test(e)?!/var\(\s*--surface/.test(e)||!/var\(\s*--ink/.test(e)?{ok:!1,message:"Gunakan var(--surface) dan var(--ink) pada properti CSS."}:{ok:!0,message:"Rapi! Token warna lokalmu sudah terpasang dan CSS 3 tahap 1 selesai."}:{ok:!1,message:"Definisikan ketiga token: --surface, --ink, dan --border."}}},{id:"css3-tahap-2-override-token",title:"2. Override Token untuk Varian Kartu",shortLabel:"Varian Token",explanation:`
        <p>Keunggulan token adalah kita cukup menimpa nilai variabelnya di kelas varian (misal <code>.kotak-token.hangat</code>) tanpa menulis ulang semua properti.</p>
      `,task:"Tambahkan aturan .kotak-token.hangat yang menimpa nilai --surface dan --border.",hint:".kotak-token.hangat { --surface: #FDF5D7; --border: #D96B43; }",quickTags:[".kotak-token.hangat {","--surface: #FDF5D7;","--border: #D96B43;"],starterCode:`<style>
  .kotak-token {
    --surface: #FAF7F2;
    --border: #1E1E1C;
    padding: 14px;
    background: var(--surface);
    border: 2px solid var(--border);
  }
  /* Tambahkan .kotak-token.hangat untuk menimpa --surface dan --border */
  
</style>

<div class="kotak-token hangat">Catatan varian hangat</div>`,validate(a,t){const e=Q(t);return/\.kotak-token\.hangat/.test(e)?(e.match(/--surface\s*:/g)||[]).length<2?{ok:!1,message:"Timpa nilai --surface di dalam .kotak-token.hangat."}:{ok:!0,message:"Sip! Varian token berhasil dibuat dan CSS 3 tamat."}:{ok:!1,message:"Buat selektor .kotak-token.hangat di dalam <style>."}}}]},Ga=Object.freeze(Object.defineProperty({__proto__:null,default:Ia},Symbol.toStringTag,{value:"Module"}));function Z(a){return Array.from(a.querySelectorAll("style")).map(t=>t.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Na={id:"css-4",order:10,track:"css",trackOrder:4,trackLabel:"CSS 4",title:"Flexbox untuk Baris & Kartu",subtitle:"Atur toolbar, badge, dan baris kartu pakai gap, flex-wrap, serta perataan sumbu yang rapi.",badge:"Flexbox",estimatedTime:"± 12 Menit",xpReward:110,tagLabel:"CSS 4",accentColor:"#D96B43",lessons:[{id:"css4-tahap-1-toolbar-flex",title:"1. Alignment Toolbar & Badge",shortLabel:"Toolbar Flex",explanation:`
        <p>Pada <em>toolbar</em>, kita sering menaruh judul di kiri dan badge di kanan menggunakan <code>justify-content: space-between;</code> serta <code>align-items: center;</code>.</p>
      `,task:"Lengkapi .toolbar-kedai dengan display: flex, justify-content: space-between, align-items: center, dan gap.",hint:".toolbar-kedai { display: flex; justify-content: space-between; align-items: center; gap: 10px; }",quickTags:["display: flex;","justify-content: space-between;","align-items: center;","gap: 10px;"],starterCode:`<style>
  .toolbar-kedai {
    padding: 10px 14px;
    background: #F3EFE6;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan display: flex, justify-content, align-items, gap */
    
  }
  .badge {
    padding: 3px 8px;
    background: #F2C94C;
    border: 1.5px solid #1E1E1C;
    font-size: 12px;
  }
</style>

<div class="toolbar-kedai">
  <strong>Menu Sore</strong>
  <span class="badge">Buka</span>
</div>`,validate(a,t){const e=Z(t);return!/display\s*:\s*flex\b/.test(e)||!/justify-content\s*:\s*space-between\b/.test(e)||!/align-items\s*:\s*center\b/.test(e)||!/gap\s*:/.test(e)?{ok:!1,message:"Lengkapi .toolbar-kedai dengan display: flex, justify-content: space-between, align-items: center, dan gap."}:{ok:!0,message:"Pas! Toolbar dan badge-nya sejajar rapi."}}},{id:"css4-tahap-2-baris-kartu-wrap",title:"2. Baris Kartu dengan flex-wrap",shortLabel:"Flex Wrap",explanation:`
        <p>Tambahkan <code>flex-wrap: wrap;</code> agar kartu otomatis turun ke baris baru saat ruang menyempit.</p>
      `,task:"Lengkapi .daftar-kartu dengan display: flex, flex-wrap: wrap, dan gap.",hint:".daftar-kartu { display: flex; flex-wrap: wrap; gap: 10px; }",quickTags:["display: flex;","flex-wrap: wrap;","gap: 10px;"],starterCode:`<style>
  .daftar-kartu {
    /* Tambahkan display: flex, flex-wrap: wrap, dan gap */
    
  }
  .kartu-kecil {
    padding: 10px 14px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
</style>

<div class="daftar-kartu">
  <div class="kartu-kecil">Kopi</div>
  <div class="kartu-kecil">Matcha</div>
  <div class="kartu-kecil">Roti</div>
</div>`,validate(a,t){const e=Z(t);return!/display\s*:\s*flex\b/.test(e)||!/flex-wrap\s*:\s*wrap\b/.test(e)||!/gap\s*:/.test(e)?{ok:!1,message:"Tambahkan display: flex, flex-wrap: wrap, dan gap pada .daftar-kartu."}:{ok:!0,message:"Mantap! Baris kartumu sudah fleksibel dan CSS 4 tamat."}}}]},za=Object.freeze(Object.defineProperty({__proto__:null,default:Na},Symbol.toStringTag,{value:"Module"}));function aa(a){return Array.from(a.querySelectorAll("style")).map(t=>t.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Ja={id:"css-5",order:11,track:"css",trackOrder:5,trackLabel:"CSS 5",title:"CSS Grid & Bento Dasar",subtitle:"Susun grid adaptif pakai minmax() dan buat kartu asimetris sederhana dengan grid-column span.",badge:"Grid & Bento",estimatedTime:"± 15 Menit",xpReward:120,tagLabel:"CSS 5",accentColor:"#3A6B5C",lessons:[{id:"css5-tahap-1-grid-minmax",title:"1. Grid Adaptif dengan minmax()",shortLabel:"Grid Minmax",explanation:`
        <p>Pola <code>repeat(auto-fit, minmax(130px, 1fr))</code> membuat kolom Grid otomatis menyesuaikan lebar layar tanpa perlu banyak media query.</p>
      `,task:"Lengkapi .bento-grid dengan display: grid, grid-template-columns menggunakan repeat(..., minmax(...)), dan gap.",hint:".bento-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }",quickTags:["display: grid;","grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));","gap: 10px;"],starterCode:`<style>
  .bento-grid {
    /* Tambahkan display: grid, grid-template-columns dengan minmax(), dan gap */
    
  }
  .bento-box {
    padding: 12px;
    background: #F3EFE6;
    border: 1.5px solid #1E1E1C;
  }
</style>

<section class="bento-grid">
  <div class="bento-box">Kotak A</div>
  <div class="bento-box">Kotak B</div>
  <div class="bento-box">Kotak C</div>
</section>`,validate(a,t){const e=aa(t);return!/display\s*:\s*grid\b/.test(e)||!/repeat\s*\([^)]*minmax\s*\(/.test(e)||!/gap\s*:/.test(e)?{ok:!1,message:"Lengkapi .bento-grid dengan display: grid, repeat(..., minmax(...)), dan gap."}:{ok:!0,message:"Sip! Grid adaptif dengan minmax() sudah jalan."}}},{id:"css5-tahap-2-span-asimetris",title:"2. Span Kartu Asimetris (grid-column)",shortLabel:"Span Bento",explanation:`
        <p>Agar tampil seperti Bento Grid yang dinamis, buat satu kartu melebar 2 kolom memakai <code>grid-column: span 2;</code>.</p>
      `,task:"Tambahkan aturan .bento-lebar dengan grid-column: span 2;.",hint:".bento-lebar { grid-column: span 2; }",quickTags:["grid-column: span 2;"],starterCode:`<style>
  .bento-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .bento-box {
    padding: 12px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
  }
  .bento-lebar {
    background: #FDF5D7;
    /* Tambahkan grid-column: span 2 */
    
  }
</style>

<section class="bento-grid">
  <div class="bento-box bento-lebar">Menu Utama (Lebar)</div>
  <div class="bento-box">Kopi</div>
  <div class="bento-box">Roti</div>
</section>`,validate(a,t){const e=aa(t);return/grid-column\s*:\s*span\s+2\b/.test(e)?{ok:!0,message:"Cakep! Bento Grid asimetris selesai dan CSS 5 tamat."}:{ok:!1,message:"Tambahkan grid-column: span 2; pada .bento-lebar."}}}]},Ua=Object.freeze(Object.defineProperty({__proto__:null,default:Ja},Symbol.toStringTag,{value:"Module"}));function ea(a){return Array.from(a.querySelectorAll("style")).map(t=>t.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Va={id:"css-6",order:12,track:"css",trackOrder:6,trackLabel:"CSS 6",title:"Posisi, Layering & Overflow",subtitle:"Pasang header sticky, badge pojok dengan position: absolute, dan jaga overflow-x tetap aman.",badge:"Posisi & Layer",estimatedTime:"± 12 Menit",xpReward:110,tagLabel:"CSS 6",accentColor:"#D96B43",lessons:[{id:"css6-tahap-1-sticky-overflow",title:"1. Header Sticky & Overflow Aman",shortLabel:"Sticky & Overflow",explanation:`
        <p><code>position: sticky; top: 0;</code> membuat header menempel saat di-scroll, sedangkan <code>overflow-x: auto;</code> mencegah tabel lebar merusak tata letak.</p>
      `,task:"Tambahkan position: sticky; top: 0; pada .kepala-sticky dan overflow-x: auto; pada .wadah-tabel.",hint:".kepala-sticky { position: sticky; top: 0; } .wadah-tabel { overflow-x: auto; }",quickTags:["position: sticky;","top: 0;","overflow-x: auto;"],starterCode:`<style>
  .kepala-sticky {
    background: #F3EFE6;
    padding: 8px 12px;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: sticky dan top: 0 */
    
  }
  .wadah-tabel {
    margin-top: 8px;
    /* Tambahkan overflow-x: auto */
    
  }
</style>

<div class="kepala-sticky">Header Menempel</div>
<div class="wadah-tabel">Konten lebar aman di-scroll</div>`,validate(a,t){const e=ea(t);return!/position\s*:\s*sticky\b/.test(e)||!/top\s*:\s*0/.test(e)?{ok:!1,message:"Tambahkan position: sticky; dan top: 0; pada .kepala-sticky."}:/overflow-x\s*:\s*auto\b/.test(e)?{ok:!0,message:"Mantap! Header sticky dan overflow-x sudah aman."}:{ok:!1,message:"Tambahkan overflow-x: auto; pada .wadah-tabel."}}},{id:"css6-tahap-2-badge-pojok",title:"2. Badge Pojok (relative + absolute)",shortLabel:"Badge Pojok",explanation:`
        <p>Untuk menempelkan badge di pojok kartu, beri <code>position: relative;</code> pada kartu induk dan <code>position: absolute;</code> pada badge.</p>
      `,task:"Lengkapi .kartu-induk dengan position: relative; dan .badge-pojok dengan position: absolute;.",hint:".kartu-induk { position: relative; } .badge-pojok { position: absolute; top: 8px; right: 8px; }",quickTags:["position: relative;","position: absolute;","top: 8px;","right: 8px;"],starterCode:`<style>
  .kartu-induk {
    padding: 18px;
    background: #FFFFFF;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: relative */
    
  }
  .badge-pojok {
    background: #F2C94C;
    padding: 2px 8px;
    font-size: 11px;
    border: 1.5px solid #1E1E1C;
    /* Tambahkan position: absolute, top, right */
    
  }
</style>

<div class="kartu-induk">
  <span class="badge-pojok">Baru</span>
  <p>Kopi Aren</p>
</div>`,validate(a,t){const e=ea(t);return!/position\s*:\s*relative\b/.test(e)||!/position\s*:\s*absolute\b/.test(e)?{ok:!1,message:"Pastikan .kartu-induk memakai position: relative dan .badge-pojok memakai position: absolute."}:{ok:!0,message:"Sip! Badge pojok menempel pas dan CSS 6 tamat."}}}]},Wa=Object.freeze(Object.defineProperty({__proto__:null,default:Va},Symbol.toStringTag,{value:"Module"}));function ta(a){return Array.from(a.querySelectorAll("style")).map(t=>t.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const Xa={id:"css-7",order:13,track:"css",trackOrder:7,trackLabel:"CSS 7",title:"Responsif, Focus & Reduced Motion",subtitle:"Lengkapi halaman dengan media query layar kecil, fokus keyboard :focus-visible, dan prefers-reduced-motion.",badge:"Aksesibilitas",estimatedTime:"± 15 Menit",xpReward:130,tagLabel:"CSS 7",accentColor:"#3A6B5C",lessons:[{id:"css7-tahap-1-media-focus",title:"1. Media Query & :focus-visible",shortLabel:"Media & Focus",explanation:`
        <p>Gunakan <code>@media (max-width: 600px)</code> untuk menyesuaikan tata letak di HP, dan <code>:focus-visible</code> agar pengguna keyboard melihat garis fokus yang jelas.</p>
      `,task:"Tambahkan @media (max-width: 600px) dan aturan .tombol-aksi:focus-visible dengan outline.",hint:"@media (max-width: 600px) { .tombol-aksi { width: 100%; } } .tombol-aksi:focus-visible { outline: 2px solid #D96B43; }",quickTags:["@media (max-width: 600px) {",":focus-visible {","outline: 2px solid #D96B43;"],starterCode:`<style>
  .tombol-aksi {
    padding: 8px 14px;
    background: #3A6B5C;
    color: #FAF7F2;
    border: 1.5px solid #1E1E1C;
  }
  /* Tambahkan :focus-visible dan @media (max-width: 600px) */
  
</style>

<button class="tombol-aksi">Pesan Sekarang</button>`,validate(a,t){const e=ta(t);return/@media\s*\([^)]*max-width/.test(e)?!/:focus-visible/.test(e)||!/outline\s*:/.test(e)?{ok:!1,message:"Tambahkan aturan :focus-visible dengan properti outline."}:{ok:!0,message:"Mantap! Tombol sudah responsif dan ramah navigasi keyboard."}:{ok:!1,message:"Tambahkan @media (max-width: ...) untuk layar kecil."}}},{id:"css7-tahap-2-reduced-motion",title:"2. Menghormati prefers-reduced-motion",shortLabel:"Reduced Motion",explanation:`
        <p>Sebagian pengguna tidak nyaman dengan animasi bergerak. Gunakan <code>@media (prefers-reduced-motion: reduce)</code> untuk mematikan transisi/animasi.</p>
      `,task:"Tambahkan blok @media (prefers-reduced-motion: reduce) yang menonaktifkan transition atau animation pada .kartu-gerak.",hint:"@media (prefers-reduced-motion: reduce) { .kartu-gerak { transition: none; animation: none; } }",quickTags:["@media (prefers-reduced-motion: reduce) {","transition: none;","animation: none;"],starterCode:`<style>
  .kartu-gerak {
    padding: 12px;
    background: #FAF7F2;
    border: 1.5px solid #1E1E1C;
    transition: transform 0.2s ease;
  }
  /* Tambahkan @media (prefers-reduced-motion: reduce) di bawah */
  
</style>

<div class="kartu-gerak">Kartu Ramah Gerak</div>`,validate(a,t){const e=ta(t);return/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/.test(e)?/(transition|animation)\s*:\s*none\b/.test(e)?{ok:!0,message:"Selamat! Seluruh jalur CSS (CSS 1–CSS 7) resmi tamat!"}:{ok:!1,message:"Di dalam @media tersebut, set transition: none; atau animation: none;."}:{ok:!1,message:"Tambahkan @media (prefers-reduced-motion: reduce)."}}}]},Ya=Object.freeze(Object.defineProperty({__proto__:null,default:Xa},Symbol.toStringTag,{value:"Module"}));function na(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function $(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const Qa={id:"js-2",order:14,track:"js",trackOrder:2,trackLabel:"JS 2",title:"Kondisional, Guard & Fungsi Kecil",subtitle:"Tulis fungsi murni dengan early return agar kode tetap rapi dan aman dari input kosong.",badge:"Fungsi & Guard",estimatedTime:"± 12 Menit",xpReward:120,tagLabel:"JS 2",accentColor:"#3A6B5C",lessons:[{id:"js2-tahap-1-early-return",title:"1. Fungsi Murni dengan Early Return",shortLabel:"Early Return",explanation:`
        <p>Daripada menumpuk <code>if / else</code> bersarang, gunakan <em>early return</em> untuk langsung keluar dari fungsi saat input tidak valid.</p>
      `,task:'Buat fungsi formatHarga(angka) yang langsung mengembalikan "Gratis" jika angka <= 0, dan mengembalikan "Rp " + angka jika angka > 0.',hint:'function formatHarga(angka) { if (angka <= 0) return "Gratis"; return "Rp " + angka; }',quickTags:['if (angka <= 0) return "Gratis";','return "Rp " + angka;'],starterCode:`function formatHarga(angka) {
  // Tambahkan early return jika angka <= 0
  
}`,validate(a){const t=na(a);if(!/\bif\b/.test(t)||!/\breturn\b/.test(t))return{ok:!1,message:"Gunakan if dan return untuk early return."};try{const e=$(t,"formatHarga(0)"),n=$(t,"formatHarga(15000)");return e!=="Gratis"||n!=="Rp 15000"?{ok:!1,message:`Hasil belum pas: formatHarga(0)="${e}", formatHarga(15000)="${n}".`}:{ok:!0,message:"Rapi! Early return bikin fungsi jauh lebih mudah dibaca."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}},{id:"js2-tahap-2-validasi-input",title:"2. Validasi Input Tanpa Efek Samping",shortLabel:"Validasi Input",explanation:`
        <p>Fungsi murni tidak mengubah variabel di luar dirinya dan selalu mengembalikan hasil yang konsisten untuk input yang sama.</p>
      `,task:'Buat fungsi validasiNama(nama) yang mengembalikan true jika typeof nama === "string" dan nama.trim().length >= 3, selain itu false.',hint:'function validasiNama(nama) { if (typeof nama !== "string") return false; return nama.trim().length >= 3; }',quickTags:['if (typeof nama !== "string") return false;',"return nama.trim().length >= 3;"],starterCode:`function validasiNama(nama) {
  // Cek tipe string dan panjang minimal 3 huruf setelah trim()
  
}`,validate(a){const t=na(a);try{const e=$(t,'validasiNama("  ")'),n=$(t,"validasiNama(123)"),i=$(t,'validasiNama("Kopi")');return e!==!1||n!==!1||i!==!0?{ok:!1,message:'Pastikan string kosong/spasi dan non-string mengembalikan false, sedangkan "Kopi" mengembalikan true.'}:{ok:!0,message:"Mantap! Fungsi validasi murnimu sudah aman dan JS 2 tamat."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}}]},Za=Object.freeze(Object.defineProperty({__proto__:null,default:Qa},Symbol.toStringTag,{value:"Module"}));function ia(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function sa(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const ae={id:"js-3",order:15,track:"js",trackOrder:3,trackLabel:"JS 3",title:"Array, Map & Transformasi Data",subtitle:"Olah daftar menu kedai memakai map(), filter(), dan reduce() tanpa mengubah array aslinya.",badge:"Array & Data",estimatedTime:"± 15 Menit",xpReward:130,tagLabel:"JS 3",accentColor:"#D96B43",lessons:[{id:"js3-tahap-1-map-filter",title:"1. Saring & Ubah Daftar dengan filter() + map()",shortLabel:"Filter & Map",explanation:`
        <p><code>filter()</code> menyaring item yang memenuhi syarat, sedangkan <code>map()</code> mengubah bentuk tiap item menjadi array baru.</p>
      `,task:"Buat fungsi ambilMenuTersedia(daftar) yang menyaring item dengan item.tersedia === true lalu mengambil item.nama memakai .filter() dan .map().",hint:"return daftar.filter((item) => item.tersedia).map((item) => item.nama);",quickTags:[".filter((item) => item.tersedia)",".map((item) => item.nama)"],starterCode:`function ambilMenuTersedia(daftar) {
  // Saring yang tersedia, lalu ambil properti nama-nya
  
}`,validate(a){const t=ia(a);if(!/\.filter\s*\(/.test(t)||!/\.map\s*\(/.test(t))return{ok:!1,message:"Gunakan metode .filter() dan .map() pada array daftar."};try{const e=sa(t,'ambilMenuTersedia([{ nama: "Kopi", tersedia: true }, { nama: "Teh", tersedia: false }, { nama: "Roti", tersedia: true }])');return!Array.isArray(e)||e.length!==2||e[0]!=="Kopi"||e[1]!=="Roti"?{ok:!1,message:'Hasil harus berupa ["Kopi", "Roti"].'}:{ok:!0,message:"Sip! Daftar menu tersedia berhasil disaring dan diubah."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}},{id:"js3-tahap-2-reduce-total",title:"2. Hitung Total Keranjang dengan reduce()",shortLabel:"Reduce Total",explanation:`
        <p><code>reduce((total, item) => ..., 0)</code> menggabungkan seluruh isi array menjadi satu nilai akhir, misalnya total harga.</p>
      `,task:"Buat fungsi hitungKeranjang(daftar) yang menjumlahkan item.harga * item.qty menggunakan .reduce().",hint:"return daftar.reduce((total, item) => total + item.harga * item.qty, 0);",quickTags:[".reduce((total, item) => total + item.harga * item.qty, 0)"],starterCode:`function hitungKeranjang(daftar) {
  // Jumlahkan item.harga * item.qty memakai reduce()
  
}`,validate(a){const t=ia(a);if(!/\.reduce\s*\(/.test(t))return{ok:!1,message:"Gunakan metode .reduce() pada array daftar."};try{const e=sa(t,"hitungKeranjang([{ harga: 15000, qty: 2 }, { harga: 10000, qty: 1 }])");return e!==4e4?{ok:!1,message:`Total harus 40000 (saat ini: ${e}).`}:{ok:!0,message:"Mantap! Perhitungan keranjang pakai reduce() berhasil dan JS 3 tamat."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}}]},ee=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));function ra(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function z(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const te={id:"js-4",order:16,track:"js",trackOrder:4,trackLabel:"JS 4",title:"Object & Skema Data Non-Mutatif",subtitle:"Salin dan perbarui object pesanan memakai spread ({ ... }) tanpa merusak data aslinya.",badge:"Object Aman",estimatedTime:"± 12 Menit",xpReward:120,tagLabel:"JS 4",accentColor:"#3A6B5C",lessons:[{id:"js4-tahap-1-spread-update",title:"1. Salin & Ubah Properti dengan Spread",shortLabel:"Spread Object",explanation:`
        <p>Mengubah properti object langsung (<code>pesanan.status = "selesai"</code>) bisa menimbulkan bug. Gunakan <code>{ ...pesanan, status: "selesai" }</code> untuk membuat salinan baru.</p>
      `,task:'Buat fungsi selesaikanPesanan(pesanan) yang mengembalikan object baru dengan status: "selesai" tanpa memutasi object pesanan asli.',hint:'return { ...pesanan, status: "selesai" };',quickTags:['return { ...pesanan, status: "selesai" };'],starterCode:`function selesaikanPesanan(pesanan) {
  // Kembalikan object baru dengan status: "selesai" tanpa mengubah pesanan asli
  
}`,validate(a){const t=ra(a);if(!/\.\.\./.test(t))return{ok:!1,message:"Gunakan spread operator (...) untuk menyalin object."};try{const e=z(t,'(() => { const asli = { id: 1, status: "proses" }; const baru = selesaikanPesanan(asli); return { asliStatus: asli.status, baruStatus: baru.status, bedaRef: asli !== baru }; })()');return e.asliStatus!=="proses"||e.baruStatus!=="selesai"||!e.bedaRef?{ok:!1,message:'Pastikan object asli tetap "proses" dan object baru bernilai "selesai".'}:{ok:!0,message:"Sip! Object asli tetap aman dan salinan barunya sudah diperbarui."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}},{id:"js4-tahap-2-destructuring",title:"2. Destructuring & Default Properti",shortLabel:"Destructuring",explanation:`
        <p>Dengan <em>destructuring</em> <code>const { nama, catatan = "-" } = pesanan</code>, kita bisa mengambil properti sekaligus memberi nilai default.</p>
      `,task:'Buat fungsi ringkasPesanan(pesanan) yang mengambil nama dan catatan (default "-") lalu mengembalikan "${nama}: ${catatan}".',hint:'const { nama, catatan = "-" } = pesanan; return `${nama}: ${catatan}`;',quickTags:['const { nama, catatan = "-" } = pesanan;',"return `${nama}: ${catatan}`;"],starterCode:`function ringkasPesanan(pesanan) {
  // Gunakan destructuring dengan default catatan = "-"
  
}`,validate(a){const t=ra(a);try{const e=z(t,'ringkasPesanan({ nama: "Raka" })'),n=z(t,'ringkasPesanan({ nama: "Kemed", catatan: "Less sugar" })');return e!=="Raka: -"||n!=="Kemed: Less sugar"?{ok:!1,message:`Hasil belum sesuai: "${e}" dan "${n}".`}:{ok:!0,message:"Mantap! Destructuring dan default properti berhasil dan JS 4 tamat."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}}]},ne=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));function oa(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function la(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const ie={id:"js-5",order:17,track:"js",trackOrder:5,trackLabel:"JS 5",title:"DOM Query, Event & Delegasi",subtitle:"Tangkap klik tombol di dalam kontainer memakai event delegation dan atribut data-* tanpa listener berlebihan.",badge:"DOM & Event",estimatedTime:"± 15 Menit",xpReward:130,tagLabel:"JS 5",accentColor:"#D96B43",lessons:[{id:"js5-tahap-1-delegasi-data",title:"1. Event Delegation dengan closest() & data-*",shortLabel:"Event Delegasi",explanation:`
        <p>Daripada memasang <code>addEventListener</code> di setiap tombol, pasang satu listener di kontainer lalu cari tombolnya pakai <code>event.target.closest("[data-menu]")</code>.</p>
      `,task:'Buat fungsi tanganiKlik(event, onPilih) yang mencari target = event.target.closest("[data-menu]"), dan jika ada, memanggil onPilih(target.dataset.menu).',hint:'const btn = event.target.closest("[data-menu]"); if (btn) onPilih(btn.dataset.menu);',quickTags:['const btn = event.target.closest("[data-menu]");',"if (btn) onPilih(btn.dataset.menu);"],starterCode:`function tanganiKlik(event, onPilih) {
  // Cari tombol terdekat dengan [data-menu] lalu panggil onPilih(btn.dataset.menu)
  
}`,validate(a){const t=oa(a);if(!/closest\s*\(/.test(t)||!/dataset\.menu/.test(t))return{ok:!1,message:'Gunakan event.target.closest("[data-menu]") dan btn.dataset.menu.'};try{return la(t,'(() => { let hasil = null; const mockEvent = { target: { closest: (sel) => sel === "[data-menu]" ? { dataset: { menu: "kopi-aren" } } : null } }; tanganiKlik(mockEvent, (val) => { hasil = val; }); return hasil; })()')!=="kopi-aren"?{ok:!1,message:"Pastikan onPilih dipanggil dengan nilai dataset.menu."}:{ok:!0,message:"Sip! Event delegation dengan closest() dan data-* berjalan rapi."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}},{id:"js5-tahap-2-toggle-kelas",title:"2. Toggle Kelas Aktif pada Kontainer",shortLabel:"Toggle Class",explanation:`
        <p>Gunakan <code>element.classList.toggle("aktif", kondisi)</code> dan <code>setAttribute("aria-pressed", String(kondisi))</code> agar tampilan dan aksesibilitas selalu sinkron.</p>
      `,task:'Buat fungsi setTombolAktif(btn, aktif) yang memanggil btn.classList.toggle("aktif", aktif) dan btn.setAttribute("aria-pressed", String(aktif)).',hint:'btn.classList.toggle("aktif", aktif); btn.setAttribute("aria-pressed", String(aktif));',quickTags:['btn.classList.toggle("aktif", aktif);','btn.setAttribute("aria-pressed", String(aktif));'],starterCode:`function setTombolAktif(btn, aktif) {
  // Sinkronkan classList.toggle dan aria-pressed
  
}`,validate(a){const t=oa(a);try{const e=la(t,"(() => { const log = {}; const btn = { classList: { toggle: (c, v) => { log.cls = [c, v]; } }, setAttribute: (k, v) => { log.attr = [k, v]; } }; setTombolAktif(btn, true); return log; })()");return!e.cls||e.cls[0]!=="aktif"||e.cls[1]!==!0||!e.attr||e.attr[0]!=="aria-pressed"||e.attr[1]!=="true"?{ok:!1,message:'Pastikan classList.toggle("aktif", aktif) dan setAttribute("aria-pressed", String(aktif)) dipanggil.'}:{ok:!0,message:"Mantap! Tombol aktif dan aria-pressed sudah sinkron. JS 5 tamat!"}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}}]},se=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));function da(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function ua(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const re={id:"js-6",order:18,track:"js",trackOrder:6,trackLabel:"JS 6",title:"State Lokal, Timer & Cleanup (Escape)",subtitle:"Kelola toggle state, bersihkan timer, dan lepas listener Escape saat komponen ditutup agar tidak bocor.",badge:"State & Cleanup",estimatedTime:"± 15 Menit",xpReward:140,tagLabel:"JS 6",accentColor:"#3A6B5C",lessons:[{id:"js6-tahap-1-toggle-state",title:"1. State Lokal Toggle",shortLabel:"Toggle State",explanation:`
        <p>Menyimpan state lokal di dalam fungsi penutup (<em>closure</em>) membuat komponen tetap terisolasi tanpa mencemari variabel global.</p>
      `,task:"Buat fungsi buatToggle(awal = false) yang mengembalikan fungsi; setiap kali dipanggil, nilainya berbalik (!state) dan mengembalikan nilai terbaru.",hint:"function buatToggle(awal = false) { let aktif = awal; return () => { aktif = !aktif; return aktif; }; }",quickTags:["let aktif = awal;","return () => { aktif = !aktif; return aktif; };"],starterCode:`function buatToggle(awal = false) {
  // Simpan state lokal lalu kembalikan fungsi toggle
  
}`,validate(a){const t=da(a);try{const e=ua(t,"(() => { const t = buatToggle(false); return [t(), t(), t()]; })()");return!Array.isArray(e)||e[0]!==!0||e[1]!==!1||e[2]!==!0?{ok:!1,message:"Setiap pemanggilan harus membalik nilai boolean sebelumnya."}:{ok:!0,message:"Sip! State lokal toggle berfungsi bersih tanpa variabel global."}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}},{id:"js6-tahap-2-cleanup-escape",title:"2. Cleanup Timer & Listener Escape",shortLabel:"Cleanup Escape",explanation:`
        <p>Setiap kali memasang <code>setTimeout</code> dan <code>addEventListener("keydown", ...)</code>, selalu sediakan fungsi <em>cleanup</em> yang memanggil <code>clearTimeout</code> dan <code>removeEventListener</code>.</p>
      `,task:'Lengkapi fungsi pasangEscape(doc, timerId, onTutup) agar mengembalikan fungsi cleanup yang memanggil clearTimeout(timerId) dan doc.removeEventListener("keydown", handler).',hint:'Pastikan clearTimeout(timerId) dan doc.removeEventListener("keydown", onKey) dipanggil di dalam fungsi yang dikembalikan.',quickTags:["clearTimeout(timerId);",'doc.removeEventListener("keydown", onKey);'],starterCode:`function pasangEscape(doc, timerId, onTutup) {
  function onKey(e) {
    if (e.key === "Escape") onTutup();
  }
  doc.addEventListener("keydown", onKey);
  return function cleanup() {
    // Bersihkan timerId dan lepas listener onKey dari doc
    
  };
}`,validate(a){const t=da(a);if(!/clearTimeout\s*\(/.test(t)||!/removeEventListener\s*\(/.test(t))return{ok:!1,message:'Panggil clearTimeout(timerId) dan doc.removeEventListener("keydown", onKey) di dalam cleanup().'};try{const e=ua(t,'(() => { let removed = false; let closed = false; const mockDoc = { addEventListener: (ev, fn) => { mockDoc.fn = fn; }, removeEventListener: (ev, fn) => { if (ev === "keydown" && fn === mockDoc.fn) removed = true; } }; const stop = pasangEscape(mockDoc, 123, () => { closed = true; }); mockDoc.fn({ key: "Escape" }); stop(); return { closed, removed }; })()');return!e.closed||!e.removed?{ok:!1,message:"Pastikan Escape memicu onTutup() dan cleanup() melepas listener."}:{ok:!0,message:"Selamat! Seluruh jalur JS (JS 1–JS 6) resmi tamat!"}}catch(e){return{ok:!1,message:`Kesalahan sintaks: ${e.message}`}}}}]},oe=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"})),le=Object.assign({"./materi/01-html-dasar.js":Ta,"./materi/02-html-gambar-list.js":Ma,"./materi/03-html-tabel-form.js":Ba,"./materi/04-html-struktur-semantik.js":$a,"./materi/05-css-dasar.js":Pa,"./materi/06-css-layout-dasar.js":Ka,"./materi/07-proyek-mini-html-css.js":Ra,"./materi/08-js-dasar.js":Oa,"./materi/09-css-variabel-token.js":Ga,"./materi/10-css-flexbox-kartu.js":za,"./materi/11-css-grid-bento.js":Ua,"./materi/12-css-posisi-overflow.js":Wa,"./materi/13-css-responsif-aksesibilitas.js":Ya,"./materi/14-js-fungsi-guard.js":Za,"./materi/15-js-array-map.js":ee,"./materi/16-js-object-nonmutatif.js":ne,"./materi/17-js-dom-delegasi.js":se,"./materi/18-js-state-cleanup.js":oe}),ha=Object.entries(le).map(([a,t])=>{const e=t==null?void 0:t.default;if(!e||!e.id||!Array.isArray(e.lessons))return console.warn(`[BSN Registry] File materi tidak valid atau belum lengkap: ${a}`),null;const n=String(e.id).toLowerCase(),i=a.toLowerCase();let s="html";n.includes("html")&&n.includes("css")||i.includes("html")&&i.includes("css")?s="html-css":n.startsWith("js")||i.includes("js")?s="js":(n.startsWith("css")||i.includes("css"))&&(s="css");const r=typeof e.order=="number"?e.order:999,o=e.track||s;return{...e,order:r,track:o,trackOrder:typeof e.trackOrder=="number"?e.trackOrder:r,trackLabel:e.trackLabel||e.tagLabel||`${o.toUpperCase()} ${r}`,_sourceFile:a}}).filter(Boolean).sort((a,t)=>a.order-t.order);function de(){return ha}function ue(a){return ha.find(t=>t.id===a)||null}const V="bsn_nyantui_progress_v1",ce={"html-dasar":"html-1","html-gambar-list":"html-2","html-tabel-form":"html-3","html-struktur-semantik":"html-4","css-dasar":"css-1","css-layout-dasar":"css-2","proyek-mini-html-css":"html-css-1","js-dasar":"js-1"};function q(a){return ce[a]||a}const A=()=>({schemaVersion:2,xp:0,streak:0,lastActiveDate:null,completedLessons:{},completedMateri:[]});function pe(a){if(!a||typeof a!="object")return A();if((a.schemaVersion||1)>=2)return a;const t={},e=a.completedLessons&&typeof a.completedLessons=="object"?a.completedLessons:{};for(const[s,r]of Object.entries(e)){if(!Array.isArray(r))continue;const o=q(s),l=new Set([...t[o]||[],...r]);t[o]=Array.from(l)}const n=Array.isArray(a.completedMateri)?a.completedMateri:[],i=Array.from(new Set(n.map(s=>q(s))));return{...A(),...a,schemaVersion:2,completedLessons:t,completedMateri:i}}function B(){try{const a=localStorage.getItem(V);if(!a)return A();const t=JSON.parse(a);if(!t||typeof t!="object")return A();if((t.schemaVersion||1)<2){const e=pe(t);return xa(e),e}return{...A(),...t,completedLessons:t.completedLessons||{},completedMateri:Array.isArray(t.completedMateri)?t.completedMateri:[]}}catch{return A()}}function xa(a){try{localStorage.setItem(V,JSON.stringify(a))}catch(t){console.warn("[BSN State] Gagal menyimpan ke localStorage:",t)}}function me(){try{localStorage.removeItem(V)}catch(a){console.warn("[BSN State] Gagal menghapus localStorage:",a)}return A()}function ge(a,t=B()){const e=a.lessons.length,n=q(a.id),s=(t.completedLessons[n]||[]).length;return s===0?{status:"not-started",completedCount:0,totalCount:e}:s>=e?{status:"completed",completedCount:e,totalCount:e}:{status:"in-progress",completedCount:s,totalCount:e}}function ca(a,t,e=B()){const n=q(a);return(e.completedLessons[n]||[]).includes(t)}function ke(a,t){const e=B(),n=q(a.id),i=e.completedLessons[n]||[];let s=0,r=!1;if(!i.includes(t)){const o=Array.from(new Set([...i,t]));e.completedLessons[n]=o;const l=a.lessons.length,c=Math.floor(a.xpReward/l),m=a.xpReward-c*l,p=o.length>=l;s=p?c+m:c,e.xp+=s,p&&!e.completedMateri.includes(n)&&(e.completedMateri.push(n),r=!0);const d=new Date().toISOString().slice(0,10);if(!e.lastActiveDate)e.streak=1,e.lastActiveDate=d;else if(e.lastActiveDate!==d){const g=new Date(e.lastActiveDate),k=new Date(d),f=Math.round((k-g)/(1e3*60*60*24));e.streak=f===1?e.streak+1:1,e.lastActiveDate=d}xa(e)}return{state:e,earnedXp:s,materiJustCompleted:r}}const pa=[{id:"class-selector",category:"Selektor & Atribut",selectorBadge:".wisdom-text",title:"Class Selector (.nama)",summary:'Atribut class="..." bisa dipasang di banyak elemen sekaligus agar semuanya berbagi satu aturan gaya yang sama.',whenToUse:"Pakai untuk komponen berulang seperti kartu, tombol, atau teks kutipan.",whenToAvoid:"Hindari memberi nama class yang terlalu spesifik ke warna kalau isinya bisa berubah.",htmlExample:'<p class="wisdom-text">Pelan-pelan yang penting nyantol.</p>',cssExample:`.wisdom-text {
  font-family: "Fraunces", serif;
  font-size: 1.125rem;
  font-weight: 500;
}`,previewConfig:{sampleText:"Pelan-pelan yang penting nyantol.",baseStyle:"padding: 12px 14px; border-radius: 12px; background: #FAF7F2; color: #1E1E1C;"},controls:[{label:"Serif (Fraunces)",style:'font-family: "Fraunces", Georgia, serif; font-size: 1.125rem; font-weight: 500;',cssExample:`.wisdom-text {
  font-family: "Fraunces", serif;
  font-size: 1.125rem;
  font-weight: 500;
}`},{label:"Monospace",style:'font-family: "JetBrains Mono", monospace; font-size: 0.875rem; font-weight: 600;',cssExample:`.wisdom-text {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.875rem;
  font-weight: 600;
}`}]},{id:"inline-style",category:"Selektor & Atribut",selectorBadge:'style="..."',title:"Inline Style Langsung di Tag",summary:'Menulis gaya langsung di dalam atribut style="..." pada tag HTML tanpa membuat aturan di file CSS terpisah.',whenToUse:"Cocok untuk eksperimen kilat 1 elemen atau nilai dinamis dari JS.",whenToAvoid:"Hindari untuk banyak elemen karena sulit dirawat dan menimpa CSS eksternal.",htmlExample:'<p style="color: #D96B43;">Ngopi dulu sebelum lanjut.</p>',cssExample:"/* Tidak perlu selector CSS terpisah — gaya menempel langsung di tag HTML */",previewConfig:{sampleText:"Ngopi dulu sebelum lanjut.",baseStyle:"padding: 12px 14px; border-radius: 12px; background: #FAF7F2; font-weight: 700;"},controls:[{label:"Terakota (#D96B43)",style:"color: #D96B43;",htmlExample:'<p style="color: #D96B43;">Ngopi dulu sebelum lanjut.</p>',cssExample:"/* Tidak perlu selector CSS terpisah — gaya menempel langsung di tag HTML */"},{label:"Sage + Latar",style:"color: #FAF7F2; background: #4E5D52;",htmlExample:'<p style="color: #FAF7F2; background: #4E5D52;">Ngopi dulu sebelum lanjut.</p>',cssExample:"/* Gaya langsung di tag: color + background */"}]},{id:"id-selector",category:"Selektor & Atribut",selectorBadge:"#pojok-kopi",title:"ID Selector (#nama)",summary:'Atribut id="..." menandai satu elemen unik di halaman—sering dipakai untuk target link lompat (#pojok-kopi) atau selector #pojok-kopi.',whenToUse:"Pakai untuk jangkar navigasi halaman atau elemen tunggal yang benar-benar unik.",whenToAvoid:"Hindari memakai id untuk styling massal karena tidak bisa dipakai ulang dan spesifisitasnya terlalu tinggi.",htmlExample:'<section id="pojok-kopi">Meja sudut dekat jendela.</section>',cssExample:`#pojok-kopi {
  padding: 12px 16px;
  background: #E8E2D5;
  border-radius: 12px;
}`,previewConfig:{sampleText:"Meja sudut dekat jendela.",baseStyle:"border-radius: 12px; color: #1E1E1C; font-size: 13px; font-weight: 600;"},controls:[{label:"Krem Kalem",style:"padding: 12px 16px; background: #E8E2D5;",cssExample:`#pojok-kopi {
  padding: 12px 16px;
  background: #E8E2D5;
  border-radius: 12px;
}`},{label:"Stabilo Sorot",style:"padding: 14px 18px; background: #F3ECD4;",cssExample:`#pojok-kopi {
  padding: 14px 18px;
  background: #F3ECD4;
  border-radius: 12px;
}`}]},{id:"attribute-selector",category:"Selektor & Atribut",selectorBadge:'[type="email"]',title:"Attribute Selector ([...])",summary:'Selector [atribut="nilai"] menargetkan elemen berdasarkan atribut HTML-nya, tanpa perlu menambah class baru.',whenToUse:'Cocok untuk membedakan tipe input ([type="email"]) atau link eksternal ([target="_blank"]).',whenToAvoid:"Hindari mencocokkan atribut yang nilainya sering berubah-ubah atau terlalu panjang.",htmlExample:'<input type="email" placeholder="nama@email.com" />',cssExample:`input[type="email"] {
  padding: 8px 12px;
  background: #E3E8E2;
  border-radius: 10px;
}`,previewConfig:{sampleText:'nama@email.com (Contoh tampilan input[type="email"])',baseStyle:'border-radius: 10px; color: #1E1E1C; font-size: 13px; font-family: "JetBrains Mono", monospace;'},controls:[{label:'[type="email"]',style:"padding: 8px 12px; background: #E3E8E2;",htmlExample:'<input type="email" placeholder="nama@email.com" />',cssExample:`input[type="email"] {
  padding: 8px 12px;
  background: #E3E8E2;
  border-radius: 10px;
}`},{label:'[target="_blank"]',style:"padding: 8px 12px; background: #EBE3DC;",htmlExample:'<a href="https://contoh.com" target="_blank">Buka Tab Baru ↗</a>',cssExample:`a[target="_blank"] {
  padding: 8px 12px;
  background: #EBE3DC;
  border-radius: 10px;
}`}]},{id:"css-variables",category:"Warna & Variabel",selectorBadge:"var(--kertas-bsn)",title:"CSS Variables (--*)",summary:"Variabel CSS (--nama-token) menyimpan nilai warna atau jarak di satu tempat agar konsisten dan mudah diganti serentak.",whenToUse:"Pakai untuk palet warna utama, jarak standar, dan tema yang dipakai di banyak komponen.",whenToAvoid:"Hindari membuat variabel untuk angka sekali pakai yang tidak pernah diulang.",htmlExample:'<div class="kartu-catatan">Catatan bertoken warna.</div>',cssExample:`:root {
  --kertas-bsn: #F3EFE6;
  --aksen-terakota: #7D6252;
}
.kartu-catatan {
  background: var(--kertas-bsn);
  color: var(--aksen-terakota);
}`,previewConfig:{sampleText:"Catatan bertoken warna.",baseStyle:"padding: 12px 16px; border-radius: 12px; font-size: 13px; font-weight: 700;"},controls:[{label:"--kertas-bsn",style:"background: #F3EFE6; color: #7D6252;",cssExample:`:root {
  --kertas-bsn: #F3EFE6;
  --aksen-terakota: #7D6252;
}
.kartu-catatan {
  background: var(--kertas-bsn);
  color: var(--aksen-terakota);
}`},{label:"--aksen-sage",style:"background: #E3E8E2; color: #4E5D52;",cssExample:`:root {
  --aksen-sage: #4E5D52;
}
.kartu-catatan {
  background: #E3E8E2;
  color: var(--aksen-sage);
}`}]},{id:"pseudo-dan-posisi",category:"Tipografi & Posisi",selectorBadge:":hover / ::first-letter",title:"Pseudo-class, Pseudo-element & Posisi Teks",summary:"Pseudo-class (:hover, :focus-visible) bereaksi pada interaksi, pseudo-element (::first-letter) menata huruf awal, dan text-align mengatur perataan.",whenToUse:"Pakai :hover/:focus-visible untuk umpan balik tombol, dan text-align untuk merapikan paragraf.",whenToAvoid:"Hindari menaruh efek :hover yang menggeser layout terlalu jauh hingga bikin teks meloncat.",htmlExample:'<button class="tombol-sapa">Sapa Barista</button>',cssExample:`.tombol-sapa:hover {
  background: #4E5D52;
  color: #F3EFE6;
}`,previewConfig:{sampleText:"Sapa Barista — Catatan sore di meja belajar.",baseStyle:"padding: 10px 16px; border-radius: 12px; font-weight: 600; font-size: 13px;"},controls:[{label:":hover",style:"background: #4E5D52; color: #F3EFE6; text-align: left;",htmlExample:'<button class="tombol-sapa">Sapa Barista</button>',cssExample:`.tombol-sapa:hover {
  background: #4E5D52;
  color: #F3EFE6;
}`},{label:"text-align: center",style:"background: #E8E2D5; color: #1E1E1C; text-align: center;",htmlExample:'<p class="kutipan-tengah">Catatan sore di meja belajar.</p>',cssExample:`.kutipan-tengah {
  text-align: center;
  line-height: 1.6;
}`},{label:"::first-letter",style:'background: #FAF7F2; color: #1E1E1C; font-family: "Fraunces", serif;',htmlExample:'<p class="catatan-awal">Seduh pelan tiap sore.</p>',cssExample:`.catatan-awal::first-letter {
  font-size: 1.5rem;
  color: #7D6252;
}`}]}],ma=[{id:"tactile-indie",name:"Tactile Indie / Editorial",analogy:"Seperti buku catatan fisik di meja kerja yang diberi garis tinta dan bayangan tegas.",traits:["Border solid 1.5px","Hard offset shadow","Warna kertas hangat"],sampleTitle:"Catatan Kopi Sore",sampleText:"Nyaman dibaca, terasa seperti kertas cetak.",codeSnippet:`.kartu-tactile {
  background: #FAF7F2;
  border: 1.5px solid #1E1E1C;
  border-radius: 8px;
  box-shadow: 4px 4px 0px #1E1E1C;
}`},{id:"claymorphism",name:"Claymorphism",analogy:"Seperti mainan tanah liat empuk yang membulat dan punya pantulan cahaya lembut.",traits:["Sudut membulat besar","Inner + outer shadow","Permukaan empuk"],sampleTitle:"Kartu Tanah Liat",sampleText:"Terasa timbul dan ramah disentuh.",codeSnippet:`.kartu-clay {
  background: #F3EFE6;
  border-radius: 22px;
  box-shadow: 8px 8px 18px rgba(78, 70, 60, 0.16),
    inset 4px 4px 10px rgba(255, 255, 255, 0.85);
}`},{id:"flat-minimal",name:"Flat / Minimal",analogy:"Seperti poster papan pengumuman yang bersih tanpa bayangan atau hiasan berlebih.",traits:["Tanpa bayangan","Garis tipis atau polos","Fokus pada tipografi"],sampleTitle:"Papan Ringkas",sampleText:"Cepat dipindai mata dan ringan.",codeSnippet:`.kartu-flat {
  background: #FFFFFF;
  border: 1px solid #D6D2C8;
  border-radius: 6px;
  box-shadow: none;
}`},{id:"glassmorphism",name:"Glassmorphism",analogy:"Seperti kaca buram (frosted glass) yang diletakkan di atas latar berwarna.",traits:["Transparansi lembut","Efek blur latar","Garis tepi tipis terang"],sampleTitle:"Panel Kaca Buram",sampleText:"Memberi kesan berlapis dan modern.",codeSnippet:`.kartu-glass {
  background: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(10px);
  border: 1.5px solid rgba(255, 255, 255, 0.8);
  border-radius: 16px;
}`},{id:"neubrutalism",name:"Neubrutalism",analogy:"Seperti stiker tebal dengan warna mencolok dan garis hitam pekat tanpa kompromi.",traits:["Border tebal 2.5px","Shadow blok padat","Kontras tinggi"],sampleTitle:"Stiker Berani",sampleText:"Langsung mencuri perhatian.",codeSnippet:`.kartu-neubrutal {
  background: #FDF5D7;
  border: 2.5px solid #1E1E1C;
  border-radius: 0px;
  box-shadow: 6px 6px 0px #1E1E1C;
}`},{id:"bento-grid",name:"Bento Grid",analogy:"Seperti kotak bekal Jepang yang membagi ruang rapi menjadi beberapa sekat fungsional.",traits:["Sekat kotak teratur","Sudut seragam","Hierarki ukuran jelas"],sampleTitle:"Kotak Terstruktur",sampleText:"Banyak info tetap terasa rapi.",codeSnippet:`.kartu-bento {
  background: #F3EFE6;
  border: 1.5px solid #1E1E1C;
  border-radius: 18px;
  box-shadow: 0 2px 0 #1E1E1C;
}`}],be="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20shape-rendering='crispEdges'%3e%3c!--%20Background%20badge%20--%3e%3crect%20x='0'%20y='0'%20width='24'%20height='24'%20rx='4'%20fill='%23FAF7F2'/%3e%3c!--%20Rambut%20kibo%20(afro)%20outline%20%231E1E1C%20--%3e%3crect%20x='6'%20y='2'%20width='12'%20height='2'%20fill='%231E1E1C'/%3e%3crect%20x='4'%20y='3'%20width='16'%20height='3'%20fill='%231E1E1C'/%3e%3crect%20x='3'%20y='5'%20width='18'%20height='6'%20fill='%231E1E1C'/%3e%3crect%20x='4'%20y='10'%20width='16'%20height='3'%20fill='%231E1E1C'/%3e%3c!--%20Highlight%20rambut%20kibo%20tipis%20--%3e%3crect%20x='7'%20y='4'%20width='2'%20height='1'%20fill='%235C5B57'/%3e%3crect%20x='11'%20y='3'%20width='3'%20height='1'%20fill='%235C5B57'/%3e%3crect%20x='15'%20y='5'%20width='2'%20height='1'%20fill='%235C5B57'/%3e%3crect%20x='5'%20y='7'%20width='1'%20height='2'%20fill='%235C5B57'/%3e%3c!--%20Wajah%20agak%20chubby%20--%3e%3crect%20x='6'%20y='8'%20width='12'%20height='9'%20fill='%23F2C6A0'/%3e%3crect%20x='5'%20y='10'%20width='14'%20height='6'%20fill='%23F2C6A0'/%3e%3c!--%20Pipi%20chubby%20hangat%20--%3e%3crect%20x='6'%20y='13'%20width='2'%20height='2'%20fill='%23E39B7D'/%3e%3crect%20x='16'%20y='13'%20width='2'%20height='2'%20fill='%23E39B7D'/%3e%3c!--%20Mata%20--%3e%3crect%20x='8'%20y='11'%20width='2'%20height='2'%20fill='%231E1E1C'/%3e%3crect%20x='14'%20y='11'%20width='2'%20height='2'%20fill='%231E1E1C'/%3e%3c!--%20Bibir%20jebit%20dikit%20(cemberut%20lucu)%20--%3e%3crect%20x='10'%20y='14'%20width='4'%20height='1'%20fill='%231E1E1C'/%3e%3crect%20x='11'%20y='15'%20width='2'%20height='1'%20fill='%23D96B43'/%3e%3c!--%20Outline%20dagu%20--%3e%3crect%20x='6'%20y='17'%20width='12'%20height='1'%20fill='%231E1E1C'/%3e%3c!--%20Bahu%20chubby%20+%20baju%20sage%20--%3e%3crect%20x='4'%20y='18'%20width='16'%20height='5'%20fill='%231E1E1C'/%3e%3crect%20x='5'%20y='19'%20width='14'%20height='4'%20fill='%233A6B5C'/%3e%3crect%20x='10'%20y='19'%20width='4'%20height='1'%20fill='%23FAF7F2'/%3e%3c/svg%3e";function fe(a,t="landing"){return`
    <header class="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          data-action="go-home"
          class="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          title="Balik ke Beranda"
        >
          <span class="tactile-btn flex h-9 w-9 items-center justify-center overflow-hidden rounded-md bg-paper">
            <img
              src="${be}"
              alt="Maskot BSN"
              width="32"
              height="32"
              class="bsn-mascot-pixel h-8 w-8"
            />
          </span>
          <div>
            <span class="block font-display text-lg font-bold tracking-tight text-ink leading-none">
              BSN
            </span>
            <span class="block text-[11px] font-medium text-ink-muted mt-0.5">
              Belajar Sambil Nyantuii
            </span>
          </div>
        </button>

        <nav class="relative flex items-center gap-3 sm:gap-5" aria-label="Navigasi utama">
          <button
            type="button"
            data-nav-view="landing"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${t==="landing"?"text-terracotta":"text-ink hover:text-terracotta"}"
          >
            Rak Belajar
          </button>
          <button
            type="button"
            data-nav-view="pengenalan"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${t==="pengenalan"?"text-terracotta":"text-ink hover:text-terracotta"}"
          >
            Pengenalan Kode
          </button>
          <button
            type="button"
            data-nav-view="ui-styles"
            class="py-1 text-xs font-bold transition-colors duration-200 cursor-pointer ${t==="ui-styles"?"text-terracotta":"text-ink hover:text-terracotta"}"
          >
            UI Style
          </button>
          <span
            id="nav-sliding-underline"
            aria-hidden="true"
            class="pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full bg-terracotta transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style="width: 0px; transform: translateX(0px); opacity: 0;"
          ></span>
        </nav>

        <div class="flex items-center gap-2.5">
          <div
            class="flex items-center gap-2 rounded-md border-[1.5px] border-ink bg-highlighter-soft px-3 py-1.5 text-xs font-bold text-ink"
            title="Total Poin XP yang sudah terkumpul"
          >
            <span class="inline-block h-2 w-2 rounded-full bg-terracotta"></span>
            <span id="nav-xp-text">Poin XP: ${a.xp}</span>
          </div>

          <button
            type="button"
            data-action="request-reset"
            class="rounded-md border-[1.5px] border-ink bg-paper-warm px-2.5 py-1.5 text-xs font-semibold text-ink-muted transition hover:bg-terracotta-soft hover:text-ink cursor-pointer"
            title="Hapus progres belajar dari browser"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  `}function ga(a,t,e="landing"){const n=a.querySelector("#nav-xp-text");n&&(n.textContent=`Poin XP: ${t.xp}`);const i=a.querySelectorAll("[data-nav-view]");let s=null;i.forEach(o=>{const l=o.dataset.navView===e;o.classList.toggle("text-terracotta",l),o.classList.toggle("text-ink",!l),l&&(s=o)});const r=a.querySelector("#nav-sliding-underline");r&&(s?(r.style.opacity="1",r.style.width=`${s.offsetWidth}px`,r.style.transform=`translateX(${s.offsetLeft}px)`):r.style.opacity="0")}function he(a,{onGoHome:t,onOpenPengenalan:e,onOpenUiStyles:n,onResetProgress:i}){var r,o,l;a.querySelectorAll('[data-action="go-home"]').forEach(c=>{c.addEventListener("click",()=>t())}),(r=a.querySelector('[data-nav-view="landing"]'))==null||r.addEventListener("click",()=>{t()}),(o=a.querySelector('[data-nav-view="pengenalan"]'))==null||o.addEventListener("click",()=>{e==null||e()}),(l=a.querySelector('[data-nav-view="ui-styles"]'))==null||l.addEventListener("click",()=>{n==null||n()});const s=a.querySelector('[data-action="request-reset"]');s&&s.addEventListener("click",()=>{i()})}const xe=`<h2>Halo, aku Kemed</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`;function j(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ye(a){return`<!DOCTYPE html>
<html lang="id">
  <head>
    <style>
      body {
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
        color: #1E1E1C;
        background: #FAF7F2;
        margin: 0;
        padding: 16px;
        line-height: 1.5;
      }
      h1, h2, h3 {
        font-family: "Fraunces", Georgia, serif;
        margin: 0 0 6px 0;
        font-size: 20px;
      }
      p {
        margin: 0;
        font-size: 13px;
        color: #5C5B57;
      }
    </style>
  </head>
  <body>${a}</body>
</html>`}function ve(a,t,e){const{status:n,completedCount:i,totalCount:s}=ge(a,t),r=s>0?Math.round(i/s*100):0,o=e%2===0?"md:col-span-7":"md:col-span-5";let l='<span class="inline-block rounded border-[1.5px] border-ink bg-paper-warm px-2.5 py-0.5 text-[11px] font-bold text-ink-muted">Belum Dibuka</span>',c="Buka Catatan →";n==="in-progress"?(l=`<span class="inline-block rounded border-[1.5px] border-ink bg-highlighter-soft px-2.5 py-0.5 text-[11px] font-bold text-ink">Sedang Jalan (${i}/${s})</span>`,c="Lanjut Belajar →"):n==="completed"&&(l=`<span class="inline-block rounded border-[1.5px] border-ink bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">Tamat +${a.xpReward} XP</span>`,c="Baca Ulang →");const m=j(a.trackLabel||a.tagLabel||`BAB 0${a.order}`),p=a.accentColor||"#3A6B5C";return`
    <article
      data-materi-id="${j(a.id)}"
      data-track="${j(a.track||"html")}"
      data-track-order="${Number(a.trackOrder??a.order??999)}"
      role="button"
      tabindex="0"
      style="--stagger-index: ${e};"
      class="${o} stagger-item tactile-card tactile-card-interactive flex flex-col justify-between rounded-lg bg-white overflow-hidden cursor-pointer focus:outline-none"
    >
      <!-- Strip atas ala index card / tiket belajar -->
      <div>
        <div
          class="flex items-center justify-between border-b-[1.5px] border-ink px-5 py-2.5"
          style="background-color: ${p}18;"
        >
          <span class="font-mono text-xs font-bold tracking-wider text-ink">
            ${m}
          </span>
          ${l}
        </div>

        <div class="p-6">
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
            <span class="rounded bg-paper-warm px-2 py-0.5 border border-ink/20 text-ink">${j(a.badge||"Pemula")}</span>
            <span>•</span>
            <span>${j(a.estimatedTime||"± 10 Menit")}</span>
            <span>•</span>
            <span class="font-semibold text-sage">+${a.xpReward} XP</span>
          </div>

          <h3 class="mt-3 font-display text-2xl font-bold text-ink leading-snug">
            ${j(a.title)}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted">
            ${j(a.subtitle)}
          </p>
        </div>
      </div>

      <div class="border-t-[1.5px] border-dashed border-ink/25 bg-paper/60 px-6 py-4">
        <div class="flex items-center justify-between text-xs font-medium text-ink-muted mb-2">
          <span>Progres: ${i} dari ${s} tahap</span>
          <span class="font-mono font-bold text-ink">${r}%</span>
        </div>
        <div class="h-2.5 w-full overflow-hidden rounded-sm border-[1.5px] border-ink bg-white">
          <div
            class="h-full bg-sage transition-all duration-300"
            style="width: ${r}%"
          ></div>
        </div>
        <div class="mt-4 flex items-center justify-end text-sm font-bold text-terracotta">
          ${c}
        </div>
      </div>
    </article>
  `}function we(a,t){var n;const e=((n=a[0])==null?void 0:n.id)||"";return`
    <main>
      <!-- Hero Section: Split Layout Asimetris -->
      <section class="border-b-[1.5px] border-ink bg-paper">
        <div class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <!-- Sisi Kiri -->
          <div class="lg:col-span-6">
            <div class="inline-block -rotate-1 rounded border-[1.5px] border-ink bg-highlighter px-3 py-1 font-mono text-xs font-semibold text-ink shadow-[2px_2px_0px_#1E1E1C]">
              Catatan Belajar Mandiri
            </div>

            <h1 class="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              Ngoding nggak harus sambil pusing. Belajar pelan-pelan, yang penting <span class="stabilo-underline">paham</span>.
            </h1>

            <p class="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              Nggak perlu hafalin istilah ribet di awal. Di BSN kamu baca penjelasan sepotong kecil, langsung ketik kodenya di tempat, dan lihat hasilnya detik itu juga.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-action="start-bab-1"
                data-first-id="${j(e)}"
                class="tactile-btn rounded-md bg-sage px-6 py-3 text-sm font-bold text-paper cursor-pointer"
              >
                Mulai dari Bab 1 →
              </button>
              <a
                href="#rak-belajar"
                class="text-sm font-bold text-ink underline decoration-[1.5px] underline-offset-4 hover:text-terracotta"
              >
                Lihat rak belajar ↓
              </a>
            </div>
          </div>

          <!-- Sisi Kanan: Mini-Sandbox Interaktif langsung di Hero -->
          <div class="lg:col-span-6">
            <div class="tactile-card rounded-lg bg-white p-5">
              <div class="flex items-center justify-between border-b-[1.5px] border-dashed border-ink/25 pb-3">
                <div>
                  <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
                    Coba Ketik Di Sini
                  </span>
                  <p class="text-xs text-ink-muted mt-0.5">
                    Edit 2 baris HTML di kiri, lihat kartu di kanan langsung berubah.
                  </p>
                </div>
                <span class="rounded border border-ink bg-paper-warm px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
                  live.html
                </span>
              </div>

              <div class="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label for="hero-code-input" class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
                    Kode HTML:
                  </label>
                  <textarea
                    id="hero-code-input"
                    rows="4"
                    spellcheck="false"
                    class="w-full resize-none rounded-md border-[1.5px] border-ink bg-[#1E1E1C] p-3 font-mono text-xs leading-relaxed text-[#FAF7F2] focus:outline-none focus:ring-2 focus:ring-highlighter"
                  >${j(xe)}</textarea>
                </div>

                <div>
                  <span class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
                    Pratinjau Kartu:
                  </span>
                  <iframe
                    id="hero-live-preview"
                    title="Pratinjau mini HTML"
                    sandbox=""
                    class="h-[106px] w-full rounded-md border-[1.5px] border-ink bg-paper"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Rak Belajar / Daftar Materi (Auto-Generated) -->
      <section id="rak-belajar" class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
              Rak Belajar
            </span>
            <h2 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Pilih Bab yang Mau Dibuka
            </h2>
          </div>
          <p class="text-xs font-medium text-ink-muted">
            Otomatis terisi dari file di <code class="rounded border border-ink/20 bg-white px-1.5 py-0.5 font-mono text-ink">/src/materi/</code>
          </p>
        </div>

        <!-- Tombol Pemilih Jalur (HTML / CSS) -->
        <div class="mt-6 flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter jalur belajar">
          <button
            type="button"
            data-track-filter="html"
            aria-pressed="true"
            class="tactile-btn rounded-md bg-ink px-4 py-1.5 font-mono text-xs font-bold text-paper cursor-pointer"
          >
            HTML
          </button>
          <button
            type="button"
            data-track-filter="css"
            aria-pressed="false"
            class="tactile-btn rounded-md bg-white px-4 py-1.5 font-mono text-xs font-bold text-ink hover:bg-paper-warm cursor-pointer"
          >
            CSS
          </button>
          <button
            type="button"
            data-track-filter="js"
            aria-pressed="false"
            class="tactile-btn rounded-md bg-white px-4 py-1.5 font-mono text-xs font-bold text-ink hover:bg-paper-warm cursor-pointer"
          >
            JS
          </button>
        </div>

        <div id="rak-belajar-grid" class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          ${a.map((i,s)=>ve(i,t,s)).join("")}

          <!-- Kartu Kosong Modular -->
          <div
            id="rak-placeholder-card"
            style="--stagger-index: ${a.length};"
            class="${a.length%2===0?"md:col-span-12":"md:col-span-5"} stagger-item flex flex-col items-start justify-center rounded-lg border-2 border-dashed border-ink/40 bg-paper-warm/70 p-6"
          >
            <span class="rounded border border-ink/30 bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">
              MODULAR REGISTRY
            </span>
            <h3 class="mt-3 font-display text-xl font-bold text-ink">
              Bab Berikutnya Menyusul
            </h3>
            <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
              Tinggal tambah 1 file <code class="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-ink/20">.js</code> di <code class="rounded bg-white px-1.5 py-0.5 font-mono text-xs border border-ink/20">/src/materi/</code> — kartu bab barunya otomatis muncul di rak ini tanpa ubah kode lain.
            </p>
          </div>
        </div>
      </section>

      <!-- Bagian Penjelasan Santai: Layout Editorial 2 Kolom -->
      <section class="border-t-[1.5px] border-ink bg-paper-warm">
        <div class="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 sm:py-18">
          <div class="md:col-span-5">
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Filosofi Catatan
            </span>
            <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl leading-snug">
              Kenapa Formatnya Begini?
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-ink-muted">
              Banyak orang berhenti belajar coding di minggu pertama karena materinya langsung terasa seperti buku kuliah yang tebal. Di sini kita balik polanya.
            </p>
          </div>

          <div class="md:col-span-7 divide-y divide-dashed divide-ink/25 border-t border-b border-dashed border-ink/25">
            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">01</span>
              <div>
                <h3 class="font-bold text-ink">Belajar sepotong demi sepotong</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Satu tahap cuma membahas satu atau dua tag saja. Nggak ada timer, nggak ada poin minus kalau salah ketik.
                </p>
              </div>
            </div>

            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">02</span>
              <div>
                <h3 class="font-bold text-ink">Langsung ketik dan lihat hasilnya</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Setiap penjelasan langsung bersebelahan dengan editor kode dan layar pratinjau. Kalau bingung ngetik kurung siku, tinggal klik tombol bantu sisip tag.
                </p>
              </div>
            </div>

            <div class="flex gap-5 py-5">
              <span class="font-mono text-sm font-bold text-terracotta pt-0.5">03</span>
              <div>
                <h3 class="font-bold text-ink">Progres tersimpan otomatis di browser</h3>
                <p class="mt-1 text-sm leading-relaxed text-ink-muted">
                  Nggak perlu bikin akun atau ingat password. Poin XP dan bab yang sudah tamat disimpan rapi di <code class="font-mono text-xs bg-white px-1 rounded border border-ink/20">localStorage</code> browser kamu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Ajakan Ringan ke Pengenalan Kode -->
      <section class="border-t-[1.5px] border-ink bg-paper">
        <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div style="--stagger-index: 0;" class="stagger-item tactile-card flex flex-col items-start justify-between gap-4 rounded-lg bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
                Kamus Visual
              </span>
              <h3 class="mt-1 font-display text-xl font-bold text-ink">
                Masih bingung bedanya <code class="font-mono text-base">class</code>, <code class="font-mono text-base">id</code>, atau <code class="font-mono text-base">style</code>?
              </h3>
              <p class="mt-1 text-sm text-ink-muted">
                Mampir sebentar ke ruang <strong>Pengenalan Kode</strong> buat lihat contoh langsungnya sebelum lanjut ke bab berikutnya.
              </p>
            </div>
            <button
              type="button"
              data-action="open-pengenalan"
              class="tactile-btn shrink-0 rounded-md bg-highlighter px-5 py-2.5 text-sm font-bold text-ink cursor-pointer"
            >
              Buka Pengenalan Kode →
            </button>
          </div>
        </div>
      </section>

      <!-- Footer Minimalis -->
      <footer class="border-t-[1.5px] border-ink bg-paper">
        <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-7 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6">
          <div>
            <div class="font-display font-bold text-sm text-ink">
              BSN — Belajar Sambil Nyantuii
            </div>
            <p class="mt-1.5 max-w-xl leading-relaxed text-ink">
              "ni aku buat buat wahab tp kalo kepake sama orang lain ya alhamdulillah, kalo ada kritik saran ngomong ae langsung lewat ig <span class="font-mono font-bold text-terracotta">@mihhunnn</span>"
              <span class="ml-1 font-bold text-sage">— Dev Ganteng</span>
            </p>
          </div>
          <div class="shrink-0">
            Dibuat dengan sepenuh cinta dan setetes muawani :&gt;
          </div>
        </div>
      </footer>
    </main>
  `}function Se(a,{onSelectMateri:t,onOpenPengenalan:e}){var p;const n=a.querySelector("#hero-code-input"),i=a.querySelector("#hero-live-preview"),s=()=>{i&&n&&(i.srcdoc=ye(n.value))};if(n&&i){s();const d=["Kemed","Misbah","Wahab","Leysat","Panjul","Amba","Fuad","Rosdin"];let g=0,k=d[0].length,f=!0,b=!1,h=null;const y=()=>{if(b||!document.body.contains(n))return;const L=d[g];if(f)k--,k<=0&&(k=0,f=!1,g=(g+1)%d.length);else if(k++,k>=L.length){k=L.length,f=!0,n.value=`<h2>Halo, aku ${L.slice(0,k)}</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`,s(),h=setTimeout(y,1500);return}const F=d[g].slice(0,k);n.value=`<h2>Halo, aku ${F}</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`,s(),h=setTimeout(y,f?75:115)};h=setTimeout(y,1500),n.addEventListener("input",()=>{b=!0,h&&clearTimeout(h),s()})}const r=a.querySelector('[data-action="start-bab-1"]');r&&r.addEventListener("click",()=>{const d=r.dataset.firstId;d&&t(d)}),(p=a.querySelector('[data-action="open-pengenalan"]'))==null||p.addEventListener("click",()=>{e==null||e()});const o=a.querySelectorAll("[data-track-filter]"),l=a.querySelectorAll("[data-materi-id]"),c=a.querySelector("#rak-placeholder-card"),m=(d,g=!0)=>{o.forEach(b=>{const h=b.dataset.trackFilter===d;b.setAttribute("aria-pressed",String(h)),b.classList.toggle("bg-ink",h),b.classList.toggle("text-paper",h),b.classList.toggle("bg-white",!h),b.classList.toggle("text-ink",!h)});const k=[];l.forEach(b=>{const h=b.dataset.track||"html",y=h===d||h==="html-css";b.classList.toggle("hidden",!y),y&&k.push(b)}),k.sort((b,h)=>Number(b.dataset.trackOrder||999)-Number(h.dataset.trackOrder||999));let f=0;k.forEach(b=>{b.style.order=String(f),b.classList.remove("md:col-span-7","md:col-span-5"),b.classList.add(f%2===0?"md:col-span-7":"md:col-span-5"),b.style.setProperty("--stagger-index",String(f++)),g&&(b.classList.remove("stagger-item"),b.offsetWidth,b.classList.add("stagger-item"))}),c&&(c.style.order=String(f),c.classList.remove("md:col-span-12","md:col-span-5"),c.classList.add(f%2===0?"md:col-span-12":"md:col-span-5"),c.style.setProperty("--stagger-index",String(f)),g&&(c.classList.remove("stagger-item"),c.offsetWidth,c.classList.add("stagger-item")))};m("html",!1),o.forEach(d=>{d.addEventListener("click",()=>{m(d.dataset.trackFilter,!0)})}),a.querySelectorAll("[data-materi-id]").forEach(d=>{const g=()=>t(d.dataset.materiId);d.addEventListener("click",g),d.addEventListener("keydown",k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),g())})})}function Ce(){const a=document.createElement("canvas");a.style.position="fixed",a.style.inset="0",a.style.width="100vw",a.style.height="100vh",a.style.pointerEvents="none",a.style.zIndex="9999",document.body.appendChild(a);const t=a.getContext("2d"),e=window.devicePixelRatio||1;a.width=window.innerWidth*e,a.height=window.innerHeight*e,t.scale(e,e);const n=["#4B7F62","#D97736","#F59E0B","#6FA888","#E09F67","#3B664E"],i=Array.from({length:65},()=>({x:window.innerWidth*(.3+Math.random()*.4),y:window.innerHeight*.55,vx:(Math.random()-.5)*14,vy:-Math.random()*14-5,size:Math.random()*6+4,color:n[Math.floor(Math.random()*n.length)],rotation:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*.25,life:1}));let s;function r(){t.clearRect(0,0,window.innerWidth,window.innerHeight);let o=!1;for(const l of i)l.life<=0||(o=!0,l.x+=l.vx,l.y+=l.vy,l.vy+=.42,l.vx*=.99,l.rotation+=l.vRot,l.life-=.015,t.save(),t.globalAlpha=Math.max(0,l.life),t.translate(l.x,l.y),t.rotate(l.rotation),t.fillStyle=l.color,t.fillRect(-l.size/2,-l.size/2,l.size,l.size*.65),t.restore());o?s=requestAnimationFrame(r):(cancelAnimationFrame(s),a.remove())}s=requestAnimationFrame(r)}function T(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Ee(a,t="html"){return t==="js"?`<!DOCTYPE html>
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
</html>`:`<!DOCTYPE html>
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
  <body>${a}</body>
</html>`}function Te(a,t){const e=a.selectionStart??a.value.length,n=a.selectionEnd??a.value.length,i=a.value.slice(e,n);let s=t,r=t.length;const o=t.indexOf("></");if(o!==-1){const l=t.slice(0,o+1),c=t.slice(o+1);s=`${l}${i}${c}`,r=l.length+i.length}a.value=a.value.slice(0,e)+s+a.value.slice(n),a.focus(),a.setSelectionRange(e+r,e+r),a.dispatchEvent(new Event("input"))}function je(a,t){const e=B(),n=a.lessons[t],i=t===a.lessons.length-1,s=ca(a.id,n.id,e);return`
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
              ${T(a.tagLabel||`BAB 0${a.order}`)}
            </span>
            <h1 class="font-display text-lg font-bold text-ink leading-tight">
              ${T(a.title)}
            </h1>
          </div>
        </div>

        <!-- Stepper Tahapan -->
        <div class="flex flex-wrap items-center gap-2">
          ${a.lessons.map((r,o)=>{const l=ca(a.id,r.id,e),c=o===t;let m="bg-paper text-ink-muted hover:bg-paper-warm";return c?m="bg-sage text-paper shadow-[2px_2px_0px_#1E1E1C]":l&&(m="bg-sage-soft text-sage"),`
                <button
                  type="button"
                  data-lesson-step="${o}"
                  class="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink px-3 py-1.5 text-xs font-bold transition cursor-pointer ${m}"
                >
                  <span class="font-mono">${l&&!c?"✓":o+1}</span>
                  <span class="hidden md:inline">${T(r.shortLabel||`Tahap ${o+1}`)}</span>
                </button>
              `}).join("")}
        </div>
      </div>

      <!-- 3-Pane Ruang Belajar -->
      <div class="mt-6 grid gap-5 lg:grid-cols-12">
        <!-- Panel Kiri: Instruksi ala Teman Sebangku -->
        <section style="--stagger-index: 0;" class="stagger-item tactile-card flex flex-col justify-between rounded-lg bg-white p-5 lg:col-span-4">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="rounded border-[1.5px] border-ink bg-highlighter-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-ink">
                TAHAP ${t+1} / ${a.lessons.length}
              </span>
              ${s?'<span class="rounded border-[1.5px] border-ink bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">Sudah Lewat</span>':""}
            </div>

            <h2 class="mt-3 font-display text-xl font-bold text-ink leading-snug">
              ${T(n.title)}
            </h2>

            <div class="mt-3 text-sm leading-relaxed text-ink-muted [&_code]:rounded [&_code]:border [&_code]:border-ink/20 [&_code]:bg-paper-warm [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-ink [&_strong]:text-ink">
              ${n.explanation}
            </div>

            <div class="mt-5 rounded-md border-[1.5px] border-ink bg-paper p-4">
              <div class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Yang Perlu Kamu Coba:
              </div>
              <p class="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                ${T(n.task)}
              </p>
            </div>
          </div>

          ${n.hint?`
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
                ${T(n.hint)}
              </p>
            </div>
          `:""}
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
              ${(n.quickTags||[]).map(r=>`
                <button
                  type="button"
                  data-insert-tag="${T(r)}"
                  class="rounded border border-paper/30 bg-[#2C2C29] px-2.5 py-1 font-mono text-xs text-highlighter transition hover:border-highlighter hover:bg-[#383834] cursor-pointer"
                >
                  ${T(r)}
                </button>
              `).join("")}
            </div>
          </div>

          <textarea
            id="playground-editor"
            spellcheck="false"
            aria-label="Editor kode HTML"
            class="mt-3 min-h-[260px] flex-1 w-full resize-y rounded-md border border-white/15 bg-[#272724] p-3.5 font-mono text-[13px] leading-relaxed text-paper focus:outline-none focus:ring-2 focus:ring-highlighter"
          >${T(n.starterCode)}</textarea>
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
              class="${s?"":"hidden "}tactile-btn rounded-md bg-highlighter px-4 py-2.5 text-sm font-bold text-ink cursor-pointer"
            >
              ${i?"Selesai & Beranda →":"Tahap Berikutnya →"}
            </button>
          </div>
        </section>
      </div>
    </main>
  `}function Le(a,t,e,{onBackHome:n,onSelectLesson:i,onProgressUpdated:s}){var f,b,h;const r=t.lessons[e],o=e===t.lessons.length-1,l=a.querySelector("#playground-editor"),c=a.querySelector("#playground-preview"),m=a.querySelector("#playground-feedback"),p=a.querySelector("#btn-next-lesson"),d=()=>{c&&l&&(c.srcdoc=Ee(l.value,t.track))};d(),l==null||l.addEventListener("input",d),(f=a.querySelector('[data-action="back-home"]'))==null||f.addEventListener("click",()=>{n()}),a.querySelectorAll("[data-lesson-step]").forEach(y=>{y.addEventListener("click",()=>{const L=Number(y.dataset.lessonStep);i(L)})});const g=a.querySelector('[data-action="toggle-hint"]'),k=a.querySelector("#playground-hint");g&&k&&g.addEventListener("click",()=>{k.classList.toggle("hidden")}),(b=a.querySelector('[data-action="reset-code"]'))==null||b.addEventListener("click",()=>{l&&(l.value=r.starterCode,d(),m&&m.classList.add("hidden"))}),a.querySelectorAll("[data-insert-tag]").forEach(y=>{y.addEventListener("click",()=>{l&&Te(l,y.dataset.insertTag)})}),(h=a.querySelector('[data-action="check-answer"]'))==null||h.addEventListener("click",()=>{if(!l||!m)return;const y=l.value,L=t.track==="js"?null:new DOMParser().parseFromString(y,"text/html"),F=r.validate(y,L);if(m.classList.remove("hidden","bg-sage-soft","text-sage","bg-terracotta-soft","text-ink"),F.ok){const{earnedXp:H,materiJustCompleted:X}=ke(t,r.id);Ce();const Sa=H>0?` (+${H} XP)`:" (Sudah selesai sebelumnya)",Ca=X?" Bab ini selesai!":"";m.classList.add("bg-sage-soft","text-sage"),m.textContent=`✓ ${F.message}${Sa}${Ca}`,p&&p.classList.remove("hidden"),s({materiJustCompleted:X,materi:t})}else m.classList.add("bg-terracotta-soft","text-ink"),m.textContent=`Belum pas: ${F.message}`}),p==null||p.addEventListener("click",()=>{o?n():i(e+1)})}function x(a){return String(a??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Me(a,t){const e=t%2===0?"md:col-span-7":"md:col-span-5",n=a.controls[0],i=`${a.previewConfig.baseStyle} ${(n==null?void 0:n.style)||""}`,s=(n==null?void 0:n.htmlExample)||a.htmlExample,r=(n==null?void 0:n.cssExample)||a.cssExample;return`
    <article
      data-pengenalan-card="${x(a.id)}"
      data-category="${x(a.category)}"
      style="--stagger-index: ${t};"
      class="${e} stagger-item tactile-card flex flex-col justify-between bg-paper overflow-hidden"
    >
      <div>
        <div class="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper-warm/70 px-5 py-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold tracking-wider text-terracotta">
              ${x(a.category)}
            </span>
            <span class="rounded-lg bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink shadow-2xs">
              ${x(a.selectorBadge||"")}
            </span>
          </div>
          <button
            type="button"
            data-copy-snippet="${x(a.id)}"
            class="tactile-btn shrink-0 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-ink cursor-pointer"
          >
            Salin Cuplikan
          </button>
        </div>

        <div class="p-5">
          <h3 class="font-display text-xl font-bold text-ink leading-snug">
            ${x(a.title)}
          </h3>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            ${x(a.summary)}
          </p>

          <!-- Kapan dipakai & kapan dihindari -->
          <div class="mt-3 rounded-md border border-dashed border-ink/30 bg-paper p-3 text-xs leading-relaxed text-ink-muted space-y-1">
            <p><strong class="text-sage">Kapan dipakai:</strong> ${x(a.whenToUse)}</p>
            <p><strong class="text-terracotta">Kapan dihindari:</strong> ${x(a.whenToAvoid)}</p>
          </div>

          <!-- Kontrol Coba Cepat -->
          <div class="mt-4">
            <span class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
              Coba klik opsi:
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${a.controls.map((o,l)=>`
                <button
                  type="button"
                  data-ctrl-card="${x(a.id)}"
                  data-ctrl-index="${l}"
                  class="rounded border-[1.5px] border-ink px-2.5 py-1 text-xs font-bold transition cursor-pointer ${l===0?"bg-sage text-paper":"bg-paper text-ink hover:bg-paper-warm"}"
                >
                  ${x(o.label)}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- Pratinjau Mini -->
          <div class="mt-4 rounded-md border-[1.5px] border-dashed border-ink/35 bg-paper p-3">
            <div
              data-preview-box="${x(a.id)}"
              style="${x(i)}"
              class="transition-all duration-150"
            >
              ${x(a.previewConfig.sampleText)}
            </div>
          </div>
        </div>
      </div>

      <!-- Pasangan Kode HTML + CSS -->
      <div class="border-t-[1.5px] border-ink bg-[#1E1E1C] px-5 py-3.5 space-y-2.5">
        <div>
          <span class="block font-mono text-[10px] uppercase tracking-wider text-highlighter mb-1">
            HTML
          </span>
          <pre
            data-html-box="${x(a.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper"
          >${x(s)}</pre>
        </div>
        <div class="border-t border-white/15 pt-2.5">
          <span class="block font-mono text-[10px] uppercase tracking-wider text-highlighter mb-1">
            CSS
          </span>
          <pre
            data-css-box="${x(a.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper/90"
          >${x(r)}</pre>
        </div>
      </div>
    </article>
  `}function Ae(a){return`
    <main id="pengenalan-kode" class="bg-paper min-h-[calc(100vh-65px)] rounded-t-3xl border-t-[1.5px] border-white/70 shadow-[0_-8px_24px_rgba(78,70,60,0.12)]">
      <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div class="mb-6">
          <button
            type="button"
            data-action="back-home"
            class="tactile-btn rounded-md bg-paper-warm px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            ← Balik ke Beranda
          </button>
        </div>

        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Kamus Visual
            </span>
            <h2 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Pengenalan Kode
            </h2>
          </div>
          <p class="max-w-md text-xs font-medium leading-relaxed text-ink-muted">
            Kenali cara menata tampilan lewat <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">style</code>, <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">class</code>, <code class="rounded border border-ink/20 bg-paper-warm px-1 font-mono text-ink">id</code>, selector atribut, pseudo, hingga variabel CSS.
          </p>
        </div>

        <!-- Filter Kategori Ringan -->
        <div class="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori Pengenalan Kode">
          ${["Semua",...new Set(a.map(e=>e.category))].map((e,n)=>`
            <button
              type="button"
              data-filter-category="${x(e)}"
              class="rounded-md border-[1.5px] border-ink px-3 py-1 font-mono text-xs font-bold transition cursor-pointer ${n===0?"bg-ink text-paper":"bg-white text-ink hover:bg-paper-warm"}"
            >
              ${x(e)}
            </button>
          `).join("")}
        </div>

        <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          ${a.map((e,n)=>Me(e,n)).join("")}
        </div>
      </div>
    </main>
  `}function Be(a,t,{onBackHome:e}={}){var l;const n=new Map(t.map(c=>[c.id,c])),i=a.querySelector("#pengenalan-kode"),s=c=>{if(!i||!document.body.contains(i)){document.removeEventListener("keydown",s);return}c.key==="Escape"&&(document.removeEventListener("keydown",s),e==null||e())};document.addEventListener("keydown",s),(l=a.querySelector('[data-action="back-home"]'))==null||l.addEventListener("click",()=>{document.removeEventListener("keydown",s),e==null||e()});const r=a.querySelectorAll("[data-filter-category]"),o=a.querySelectorAll("[data-pengenalan-card]");r.forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.filterCategory;r.forEach(d=>{d.classList.remove("bg-ink","text-paper"),d.classList.add("bg-white","text-ink")}),c.classList.remove("bg-white","text-ink"),c.classList.add("bg-ink","text-paper");let p=0;o.forEach(d=>{const g=m==="Semua"||d.dataset.category===m;d.classList.toggle("hidden",!g),g&&(d.style.setProperty("--stagger-index",String(p++)),d.classList.remove("stagger-item"),d.offsetWidth,d.classList.add("stagger-item"))})})}),a.querySelectorAll("[data-ctrl-card]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.ctrlCard,p=Number(c.dataset.ctrlIndex),d=n.get(m),g=d==null?void 0:d.controls[p];if(!d||!g)return;const k=a.querySelector(`[data-preview-box="${m}"]`),f=a.querySelector(`[data-html-box="${m}"]`),b=a.querySelector(`[data-css-box="${m}"]`);k&&k.setAttribute("style",`${d.previewConfig.baseStyle} ${g.style}`),f&&(f.textContent=g.htmlExample||d.htmlExample),b&&(b.textContent=g.cssExample||d.cssExample),a.querySelectorAll(`[data-ctrl-card="${m}"]`).forEach(h=>{h.classList.remove("bg-sage","text-paper"),h.classList.add("bg-paper","text-ink")}),c.classList.remove("bg-paper","text-ink"),c.classList.add("bg-sage","text-paper")})}),a.querySelectorAll("[data-copy-snippet]").forEach(c=>{c.addEventListener("click",async()=>{var k,f;const m=c.dataset.copySnippet,p=((k=a.querySelector(`[data-html-box="${m}"]`))==null?void 0:k.textContent)||"",d=((f=a.querySelector(`[data-css-box="${m}"]`))==null?void 0:f.textContent)||"",g=`<!-- HTML -->
${p}

/* CSS */
${d}`;if(!(!p&&!d))try{await navigator.clipboard.writeText(g);const b=c.textContent;c.textContent="Tersalin!",c.classList.add("bg-sage-soft"),setTimeout(()=>{c.textContent=b,c.classList.remove("bg-sage-soft")},1400)}catch{c.textContent="Gagal salin",setTimeout(()=>{c.textContent="Salin Cuplikan"},1400)}})})}function v(a){return String(a??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Fe(a,t="default"){const e=a.find(i=>i.id===t),n=e?e.name:"Default (Tactile Indie)";return`
    <main id="ui-styles-view" data-ui-style="${v(t)}" class="min-h-[calc(100vh-65px)] transition-colors duration-200">
      <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            data-action="back-home"
            class="tactile-btn rounded-md bg-paper-warm px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            ← Balik ke Beranda
          </button>

          <button
            type="button"
            data-action="reset-ui-style"
            class="tactile-btn rounded-md bg-white px-3.5 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            Reset Semula
          </button>
        </div>

        <div class="flex flex-col gap-3 border-b-[1.5px] border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
              Eksplorasi Visual
            </span>
            <h1 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Macam-Macam UI Style
            </h1>
          </div>
          <p class="max-w-md text-xs font-medium leading-relaxed text-ink-muted">
            Kenali perbedaan gaya desain antarmuka. Klik <strong>Pakai di Halaman Ini</strong> pada kartu mana saja untuk mencoba suasananya langsung di halaman ini.
          </p>
        </div>

        <!-- Stage Preview -->
        <section class="ui-style-stage mt-6 rounded-lg border-[1.5px] border-ink bg-white p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Stage Preview Aktif
              </span>
              <h2 id="ui-style-active-name" class="mt-1 font-display text-xl font-bold text-ink">
                ${v(n)}
              </h2>
              <p id="ui-style-active-analogy" class="mt-1 text-sm text-ink-muted">
                ${v(e?e.analogy:"Pilih salah satu kartu di bawah untuk melihat perubahan gaya pada stage dan kartu di halaman ini.")}
              </p>
            </div>
            <span class="rounded border border-ink/30 bg-paper-warm px-2.5 py-1 font-mono text-xs font-bold text-ink">
              Scoped: #ui-styles-view
            </span>
          </div>
        </section>

        <!-- Daftar Kartu Gaya UI -->
        <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${a.map((i,s)=>`
            <article
              style="--stagger-index: ${s};"
              class="ui-style-card stagger-item flex flex-col justify-between rounded-lg border-[1.5px] border-ink bg-white p-5"
            >
              <div>
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <span class="font-mono text-[10px] font-bold text-ink-muted">
                      0${s+1}
                    </span>
                    <h3 class="font-display text-lg font-bold text-ink leading-snug">
                      ${v(i.name)}
                    </h3>
                  </div>
                  <button
                    type="button"
                    data-toggle-code="${v(i.id)}"
                    aria-pressed="false"
                    aria-label="Lihat contoh kode"
                    title="Lihat contoh kode"
                    class="ui-code-toggle shrink-0 flex items-center justify-center rounded-full border-[1.5px] border-ink bg-paper-warm font-mono text-[11px] font-bold text-ink cursor-pointer"
                  >
                    &lt;/&gt;
                  </button>
                </div>

                <!-- Sisi Pengertian -->
                <div data-card-front="${v(i.id)}">
                  <p class="mt-2 text-xs leading-relaxed text-ink-muted">
                    ${v(i.analogy)}
                  </p>

                  <ul class="mt-3 space-y-1 text-xs text-ink">
                    ${i.traits.map(r=>`<li class="flex items-center gap-1.5"><span class="text-sage font-bold">•</span> ${v(r)}</li>`).join("")}
                  </ul>

                  <!-- Mini-Card Contoh -->
                  <div class="ui-mini-sample mt-4 rounded-md border border-ink/25 bg-paper p-3">
                    <div class="text-xs font-bold text-ink">${v(i.sampleTitle)}</div>
                    <div class="mt-0.5 text-[11px] text-ink-muted">${v(i.sampleText)}</div>
                  </div>
                </div>

                <!-- Sisi Contoh Kode -->
                <div data-card-code="${v(i.id)}" class="ui-code-panel hidden mt-3">
                  <span class="block font-mono text-[10px] font-bold uppercase tracking-wider text-sage mb-1.5">
                    Contoh CSS
                  </span>
                  <pre class="overflow-x-auto rounded-md border-[1.5px] border-ink bg-[#1E1E1C] p-3 font-mono text-[11px] leading-relaxed text-paper"><code>${v(i.codeSnippet)}</code></pre>
                </div>
              </div>

              <div class="mt-5 flex items-center gap-2 pt-3 border-t border-dashed border-ink/20">
                <button
                  type="button"
                  data-apply-style="${v(i.id)}"
                  class="tactile-btn flex-1 rounded-md bg-sage px-3 py-2 text-xs font-bold text-paper cursor-pointer"
                >
                  Pakai di Halaman Ini
                </button>
                <button
                  type="button"
                  data-action="reset-ui-style"
                  class="rounded-md border-[1.5px] border-ink bg-paper-warm px-2.5 py-2 text-xs font-bold text-ink hover:bg-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </main>
  `}function $e(a,t,{onBackHome:e,onStyleChange:n}={}){var m;const i=a.querySelector("#ui-styles-view"),s=a.querySelector("#ui-style-active-name"),r=a.querySelector("#ui-style-active-analogy"),o=new Map(t.map(p=>[p.id,p])),l=p=>{if(!i)return;i.setAttribute("data-ui-style",p);const d=o.get(p);s&&(s.textContent=d?d.name:"Default (Tactile Indie)"),r&&(r.textContent=d?d.analogy:"Pilih salah satu kartu di bawah untuk melihat perubahan gaya pada stage dan kartu di halaman ini."),n==null||n(p)};(m=a.querySelector('[data-action="back-home"]'))==null||m.addEventListener("click",()=>{e==null||e()}),a.querySelectorAll('[data-action="reset-ui-style"]').forEach(p=>{p.addEventListener("click",()=>l("default"))}),a.querySelectorAll("[data-apply-style]").forEach(p=>{p.addEventListener("click",()=>l(p.dataset.applyStyle))});const c=new Map;a.querySelectorAll("[data-toggle-code]").forEach(p=>{p.addEventListener("click",()=>{const d=p.dataset.toggleCode,g=!c.get(d);c.set(d,g);const k=a.querySelector(`[data-card-front="${d}"]`),f=a.querySelector(`[data-card-code="${d}"]`);k==null||k.classList.toggle("hidden",g),f==null||f.classList.toggle("hidden",!g),p.setAttribute("aria-pressed",String(g)),p.setAttribute("aria-label",g?"Lihat pengertian":"Lihat contoh kode"),p.setAttribute("title",g?"Lihat pengertian":"Lihat contoh kode"),p.classList.toggle("bg-ink",g),p.classList.toggle("text-paper",g),p.classList.toggle("bg-paper-warm",!g),p.classList.toggle("text-ink",!g)})})}const ka={jebit:`
    <!-- Mata -->
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Bibir jebit dikit -->
    <rect x="10" y="14" width="4" height="1" fill="#1E1E1C"/>
    <rect x="11" y="15" width="2" height="1" fill="#D96B43"/>
  `,senyum:`
    <!-- Mata ramah -->
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Senyum hangat -->
    <rect x="9" y="14" width="1" height="1" fill="#1E1E1C"/>
    <rect x="10" y="15" width="4" height="1" fill="#1E1E1C"/>
    <rect x="14" y="14" width="1" height="1" fill="#1E1E1C"/>
  `,ketawa:`
    <!-- Mata merem ketawa (^^) -->
    <rect x="7" y="11" width="3" height="1" fill="#1E1E1C"/>
    <rect x="8" y="10" width="1" height="1" fill="#1E1E1C"/>
    <rect x="14" y="11" width="3" height="1" fill="#1E1E1C"/>
    <rect x="15" y="10" width="1" height="1" fill="#1E1E1C"/>
    <!-- Mulut ketawa -->
    <rect x="9" y="14" width="6" height="1" fill="#1E1E1C"/>
    <rect x="10" y="15" width="4" height="1" fill="#D96B43"/>
  `,penasaran:`
    <!-- Mata melotot dikit + alis naik -->
    <rect x="8" y="9" width="2" height="1" fill="#1E1E1C"/>
    <rect x="8" y="11" width="2" height="2" fill="#1E1E1C"/>
    <rect x="14" y="10" width="2" height="1" fill="#1E1E1C"/>
    <rect x="14" y="11" width="2" height="2" fill="#1E1E1C"/>
    <!-- Mulut 'o' kecil -->
    <rect x="11" y="14" width="2" height="2" fill="#1E1E1C"/>
    <rect x="11" y="15" width="2" height="1" fill="#D96B43"/>
  `};function ya(a="jebit",t="bsn-mascot-pixel h-10 w-10"){const e=ka[a]||ka.jebit;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" shape-rendering="crispEdges" class="${t}" aria-hidden="true">
    <rect x="0" y="0" width="24" height="24" rx="4" fill="#FAF7F2"/>
    <!-- Rambut kibo -->
    <rect x="6" y="2" width="12" height="2" fill="#1E1E1C"/>
    <rect x="4" y="3" width="16" height="3" fill="#1E1E1C"/>
    <rect x="3" y="5" width="18" height="6" fill="#1E1E1C"/>
    <rect x="4" y="10" width="16" height="3" fill="#1E1E1C"/>
    <!-- Highlight rambut -->
    <rect x="7" y="4" width="2" height="1" fill="#5C5B57"/>
    <rect x="11" y="3" width="3" height="1" fill="#5C5B57"/>
    <rect x="15" y="5" width="2" height="1" fill="#5C5B57"/>
    <rect x="5" y="7" width="1" height="2" fill="#5C5B57"/>
    <!-- Wajah chubby -->
    <rect x="6" y="8" width="12" height="9" fill="#F2C6A0"/>
    <rect x="5" y="10" width="14" height="6" fill="#F2C6A0"/>
    <!-- Pipi chubby -->
    <rect x="6" y="13" width="2" height="2" fill="#E39B7D"/>
    <rect x="16" y="13" width="2" height="2" fill="#E39B7D"/>
    ${e}
    <!-- Outline dagu & bahu -->
    <rect x="6" y="17" width="12" height="1" fill="#1E1E1C"/>
    <rect x="4" y="18" width="16" height="5" fill="#1E1E1C"/>
    <rect x="5" y="19" width="14" height="4" fill="#3A6B5C"/>
    <rect x="10" y="19" width="4" height="1" fill="#FAF7F2"/>
  </svg>`}let D=null;const _e={html:[{text:"Bab HTML kelar. Sudah paham atau sudah tau? Kerangkanya udah berdiri, tuh.",expression:"senyum"},{text:"Tag-nya udah rapi—sudah paham atau sudah tau? Jangan lupa tutup tag, ya.",expression:"penasaran"},{text:"Gambar sama link udah nyambung. Sudah paham atau sudah tau?",expression:"senyum"}],css:[{text:"Warna sama jarak udah kena. Sudah paham atau sudah tau? Jangan sampai kebablasan ngehias.",expression:"ketawa"},{text:"Kotaknya udah anteng di tempat. Sudah paham atau sudah tau?",expression:"senyum"}],"html-css":[{text:"Etalase udah jadi, tuh. Sudah paham atau sudah tau? Lanjut ke logika?",expression:"penasaran"}],js:[{text:"Logikanya jalan. Sudah paham atau sudah tau? Komputer mah nurut aja sama aturanmu.",expression:"ketawa"},{text:"Nilainya udah ketangkep. Sudah paham atau sudah tau? Cek lagi kalau ada edge case.",expression:"penasaran"},{text:"Halo lagi di jalur JS—sudah paham atau sudah tau? Pelan-pelan, nggak ngebut kok.",expression:"senyum"}]},Pe={text:"sudah paham atau sudah tau?",expression:"penasaran"},ba=[{text:"wih kamu lagi, keknya kamu betah sama web ini",expression:"senyum"},{text:"webnya serui ya? sampe kamu kesini lagi, wkwkwk",expression:"ketawa"},{text:"apaantuh? apantattt, wkwkwkwk, ga lucu ya? sorry",expression:"ketawa"},{text:"ciee balik lagi, mau nyantui apa mau seriusan ngoding nih?",expression:"penasaran"},{text:"kopinya udah siap belum? jangan ngoding sambil bengong ya",expression:"senyum"},{text:"wah pengunjung setia nih, bentar lagi jadi sepuh koding!",expression:"ketawa"},{text:"eh ketemu lagi, kemarin udah nyampe bab mana bro?",expression:"penasaran"}];function J(a){return String(a??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function _(){D&&(D(),D=null)}function va({tagLabel:a="",title:t="",track:e="",message:n="",label:i="",expression:s="",duration:r=5500}={}){var f;_();const o=_e[e],l=Array.isArray(o)&&o.length>0?o[Math.floor(Math.random()*o.length)]:Pe,c=n||`"${l.text}"`,m=s||l.expression,p=document.createElement("aside");p.id="bsn-npc-toast",p.setAttribute("role","status"),p.setAttribute("aria-live","polite");const d=i||(a?`Kibo • ${J(a)} selesai${t?` — ${J(t)}`:""}`:"Kibo • Catatan Meja");p.innerHTML=`
    <div class="tactile-card flex items-start gap-4 rounded-xl bg-white p-5 w-[calc(100vw-2rem)] max-w-md">
      <div class="shrink-0 rounded-lg border-[1.5px] border-ink bg-paper p-1.5">
        ${ya(m,"bsn-mascot-pixel h-16 w-16")}
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-xs font-bold uppercase tracking-wider text-sage">
            ${d}
          </span>
          <button
            type="button"
            data-action="close-npc-toast"
            aria-label="Tutup dialog Kibo"
            class="rounded px-2 py-0.5 font-mono text-sm font-bold text-ink-muted hover:bg-paper-warm hover:text-ink cursor-pointer"
          >
            ×
          </button>
        </div>
        <p class="mt-1.5 font-display text-base sm:text-lg font-bold text-ink leading-snug">
          ${J(c)}
        </p>
      </div>
    </div>
  `,document.body.appendChild(p);const g=setTimeout(()=>{_()},r),k=b=>{b.key==="Escape"&&_()};document.addEventListener("keydown",k),(f=p.querySelector('[data-action="close-npc-toast"]'))==null||f.addEventListener("click",()=>{_()}),D=()=>{clearTimeout(g),document.removeEventListener("keydown",k),p.remove()}}function w(){const a=ba[Math.floor(Math.random()*ba.length)];va({label:"Kibo • Halo Lagi!",message:`"${a.text}"`,expression:a.expression,duration:6e3})}const wa="bsn_visited_v1";let R=null;const K=[{selector:null,title:"Halo Bro!",text:"selamat datang bro, makasih ya udh mau klik linknya, skrg ayo belajar",expression:"senyum"},{selector:'[data-nav-view="landing"]',title:"1. Rak Belajar",text:"Di sini pusat semua bab belajar (HTML, CSS, dan JS). Kalau lagi nyasar, klik aja tombol ini buat balik ke beranda.",expression:"penasaran"},{selector:'[data-nav-view="pengenalan"]',title:"2. Pengenalan Kode",text:"Lupa bedanya class, id, atau style? Masuk ke sini buat lihat kamus visual cepat sebelum mulai ngoding.",expression:"penasaran"},{selector:'[data-nav-view="ui-styles"]',title:"3. Macam-Macam UI Style",text:"Penasaran sama gaya desain web seperti Claymorphism atau Neubrutalism? Coba langsung di halaman ini.",expression:"ketawa"},{selector:"#nav-xp-text",title:"4. Poin XP & Progres",text:"Tiap kamu menyelesaikan tahap atau bab, Poin XP-mu nambah otomatis dan tersimpan di browser.",expression:"senyum"},{selector:"#hero-code-input",title:"5. Mini-Sandbox Hero",text:"Mau pemanasan dulu? Langsung edit kode HTML di kotak hitam ini, hasilnya langsung muncul di sebelahnya.",expression:"penasaran"},{selector:"#rak-belajar",title:"6. Pilih Jalur & Mulai!",text:"Pilih jalur HTML, CSS, atau JS di Rak Belajar, lalu klik kartu Bab 01 buat mulai nyantui. Gas!",expression:"senyum"}];function S(){try{return localStorage.getItem(wa)==="1"}catch{return!0}}function qe(){try{localStorage.setItem(wa,"1")}catch{}}function U(){R&&(R(),R=null)}function C(){U();const a=document.createElement("div");a.id="bsn-tutorial-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Tutorial Pengenalan BSN"),a.innerHTML=`
    <div id="bsn-tutorial-dim" class="fixed inset-0 z-[70] bg-ink/65 transition-opacity duration-200"></div>
    <div id="bsn-tutorial-spotlight" class="pointer-events-none fixed z-[71] hidden rounded-lg border-2 border-highlighter transition-all duration-200"></div>
    <div id="bsn-tutorial-card" class="fixed z-[72] w-[calc(100vw-2rem)] max-w-sm"></div>
  `,document.body.appendChild(a);const t=a.querySelector("#bsn-tutorial-dim"),e=a.querySelector("#bsn-tutorial-spotlight"),n=a.querySelector("#bsn-tutorial-card");let i=0;const s=()=>{qe(),U()},r=()=>{const m=K[i],p=m.selector?document.querySelector(m.selector):null;if(p){p.scrollIntoView({behavior:"smooth",block:"center"});const d=p.getBoundingClientRect(),g=6;t.classList.add("hidden"),e.classList.remove("hidden"),e.style.top=`${Math.max(4,d.top-g)}px`,e.style.left=`${Math.max(4,d.left-g)}px`,e.style.width=`${d.width+g*2}px`,e.style.height=`${d.height+g*2}px`,window.innerHeight-d.bottom>210?(n.style.top=`${Math.min(window.innerHeight-210,d.bottom+14)}px`,n.style.bottom="auto"):(n.style.top="auto",n.style.bottom=`${Math.min(window.innerHeight-210,window.innerHeight-d.top+14)}px`),n.style.left=`${Math.max(16,Math.min(window.innerWidth-390,d.left))}px`,n.style.transform="none"}else t.classList.remove("hidden"),e.classList.add("hidden"),n.style.top="50%",n.style.left="50%",n.style.bottom="auto",n.style.transform="translate(-50%, -50%)"},o=()=>{var d,g;const m=K[i],p=i===K.length-1;n.innerHTML=`
      <div class="tactile-card rounded-lg bg-white p-4">
        <div class="flex items-start gap-3">
          <div class="shrink-0 rounded-md border-[1.5px] border-ink bg-paper p-1">
            ${ya(m.expression,"bsn-mascot-pixel h-11 w-11")}
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-[10px] font-bold uppercase tracking-wider text-terracotta">
                Kibo • ${i+1}/${K.length}
              </span>
              <button
                type="button"
                data-tour-skip
                class="font-mono text-[11px] font-bold text-ink-muted hover:text-ink cursor-pointer"
              >
                Lewati
              </button>
            </div>
            <h3 class="mt-0.5 font-display text-base font-bold text-ink">
              ${m.title}
            </h3>
            <p class="mt-1 text-xs leading-relaxed text-ink-muted">
              ${m.text}
            </p>
          </div>
        </div>
        <div class="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            data-tour-next
            class="tactile-btn rounded-md bg-sage px-4 py-1.5 text-xs font-bold text-paper cursor-pointer"
          >
            ${p?"Siap Belajar! →":"Lanjut →"}
          </button>
        </div>
      </div>
    `,(d=n.querySelector("[data-tour-skip]"))==null||d.addEventListener("click",s),(g=n.querySelector("[data-tour-next]"))==null||g.addEventListener("click",()=>{p?s():(i+=1,o(),r())})},l=m=>{m.key==="Escape"&&s()},c=()=>r();document.addEventListener("keydown",l),window.addEventListener("resize",c),o(),r(),R=()=>{document.removeEventListener("keydown",l),window.removeEventListener("resize",c),a.remove()}}const P=document.querySelector("#app"),u={view:"landing",previousView:"landing",activeMateriId:null,activeLessonIndex:0,activeUiStyle:"default",showResetConfirm:!1};function Ke(){return u.showResetConfirm?`
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4">
      <div class="tactile-card w-full max-w-sm rounded-lg bg-white p-6">
        <span class="font-mono text-xs font-bold uppercase tracking-wider text-terracotta">
          Konfirmasi
        </span>
        <h3 class="mt-1 font-display text-xl font-bold text-ink">
          Reset semua progres?
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-ink-muted">
          Semua Poin XP dan catatan bab yang sudah selesai bakal dihapus dari browser ini.
        </p>
        <div class="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            data-action="cancel-reset"
            class="tactile-btn rounded-md bg-paper-warm px-4 py-2 text-xs font-bold text-ink cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            data-action="confirm-reset"
            class="tactile-btn rounded-md bg-terracotta px-4 py-2 text-xs font-bold text-paper cursor-pointer"
          >
            Ya, Reset
          </button>
        </div>
      </div>
    </div>
  `:""}function fa(){const a=P.querySelector("#bsn-navbar-slot");if(!a)return;const t=B();if(a.querySelector("#nav-sliding-underline")){ga(a,t,u.view);return}a.innerHTML=fe(t,u.view),he(a,{onGoHome:()=>{u.activeUiStyle="default",u.view="landing",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onOpenPengenalan:()=>{u.activeUiStyle="default",u.view="pengenalan",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onOpenUiStyles:()=>{u.activeUiStyle="default",u.view="ui-styles",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onResetProgress:()=>{u.showResetConfirm=!0,W()}}),ga(a,t,u.view)}function W(){var t,e;const a=P.querySelector("#bsn-modal-slot");a&&(a.innerHTML=Ke(),(t=a.querySelector('[data-action="cancel-reset"]'))==null||t.addEventListener("click",()=>{u.showResetConfirm=!1,W()}),(e=a.querySelector('[data-action="confirm-reset"]'))==null||e.addEventListener("click",()=>{me(),u.showResetConfirm=!1,u.view="landing",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C())}))}function E(){_(),U();const a=u.previousView;u.previousView=u.view,document.body.classList.toggle("theme-clay",u.view==="pengenalan");const t=B(),e=de();let n="",i=null;u.view==="playground"&&u.activeMateriId?(i=ue(u.activeMateriId),i?n=je(i,u.activeLessonIndex):u.view="landing"):u.view==="pengenalan"?n=Ae(pa):u.view==="ui-styles"&&(n=Fe(ma,u.activeUiStyle)),u.view==="landing"&&(n=we(e,t));let s="";a!==u.view&&(u.view==="pengenalan"?s="animate-sheet-up":a==="pengenalan"&&u.view==="landing"&&(s="animate-sheet-down")),P.querySelector("#bsn-navbar-slot")||(P.innerHTML=`
      <div id="bsn-navbar-slot"></div>
      <div id="bsn-main-slot"></div>
      <div id="bsn-modal-slot"></div>
    `);const r=P.querySelector("#bsn-main-slot");r.className=s,r.innerHTML=n,fa(),W(),u.view==="landing"?Se(r,{onSelectMateri:o=>{u.view="playground",u.activeMateriId=o,u.activeLessonIndex=0,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onOpenPengenalan:()=>{u.view="pengenalan",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})}}):u.view==="pengenalan"?Be(r,pa,{onBackHome:()=>{u.view="landing",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})}}):u.view==="ui-styles"?$e(r,ma,{onBackHome:()=>{u.activeUiStyle="default",u.view="landing",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onStyleChange:o=>{u.activeUiStyle=o}}):u.view==="playground"&&i&&Le(r,i,u.activeLessonIndex,{onBackHome:()=>{u.view="landing",u.activeMateriId=null,E(),u.view==="landing"&&(S()?w():C()),window.scrollTo({top:0,behavior:"smooth"})},onSelectLesson:o=>{u.activeLessonIndex=o,E(),u.view==="landing"&&(S()?w():C())},onProgressUpdated:o=>{fa(),o!=null&&o.materiJustCompleted&&(o!=null&&o.materi)&&va({tagLabel:o.materi.trackLabel||o.materi.tagLabel,title:o.materi.title,track:o.materi.track})}})}E();u.view==="landing"&&(S()?w():C());
