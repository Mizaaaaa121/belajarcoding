(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const O={id:"html-dasar",order:1,track:"html",title:"HTML Dasar (Bener-bener Dasar)",subtitle:"Bikin halaman web pertama dari nol. Pelan-pelan aja, mulai dari judul, paragraf, sampai kartu nama mini.",badge:"Nol Pengalaman",estimatedTime:"± 10 Menit",xpReward:100,tagLabel:"BAB 01",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-warung-kopi",title:"1. Kenalan sama Tag (<h1> & <p>)",shortLabel:"Judul & Paragraf",explanation:`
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
  
</div>`,validate(a,t){const e=t.querySelector(".kartu")||t.body,n=e.querySelector("h2"),i=e.querySelector("p"),s=e.querySelector("strong, em"),r=e.querySelector("button");return!n||!n.textContent.trim()?{ok:!1,message:"Tulis namamu pakai tag <h2>...</h2> di dalam kotak kartu ya."}:!i||!i.textContent.trim()?{ok:!1,message:"Tambahkan perkenalan singkat pakai <p>...</p> di bawah namamu."}:!s||!s.textContent.trim()?{ok:!1,message:"Selipkan <strong> atau <em> di dalam paragraf <p> biar ada kata yang menonjol."}:!r||!r.textContent.trim()?{ok:!1,message:"Terakhir, tambahkan tombol sapaan pakai <button>...</button> di dalam kartu."}:{ok:!0,message:"Beres! Kartu nama digital pertamamu sudah jadi dan Bab 01 resmi tamat."}}}]},J=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),U="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90' viewBox='0 0 120 90'%3E%3Crect width='120' height='90' rx='8' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M36 38h34v22a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14V38z' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M70 43h8a7 7 0 0 1 0 14h-8' fill='none' stroke='%231E1E1C' stroke-width='3'/%3E%3Cpath d='M46 26c0-5 5-5 5-10M57 26c0-5 5-5 5-10' fill='none' stroke='%23D96B43' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E",W={id:"html-gambar-list",order:2,track:"html",title:"HTML Gambar & Daftar",subtitle:"Bikin daftar belanja, langkah seduh kopi yang urut, sampai pasang gambar menu yang ramah pembaca.",badge:"Pemula Santai",estimatedTime:"± 10 Menit",xpReward:90,tagLabel:"BAB 02",accentColor:"#D96B43",lessons:[{id:"tahap-1-daftar-belanja",title:"1. Daftar Belanja Warung (<ul> & <li>)",shortLabel:"Daftar Acak",explanation:`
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
<img src="${U}" />
<p>Kopi Tubruk Hangat</p>`,validate(a,t){const e=t.querySelector("img");return e?(e.getAttribute("src")||"").trim()?(e.getAttribute("alt")||"").replace(/\s+/g," ").trim().length<4?{ok:!1,message:'Tambahkan atribut alt="..." yang menjelaskan gambarnya (minimal 4 huruf).'}:{ok:!0,message:"Pas! Gambar menu tampil jelas dan ramah aksesibilitas. Bab 02 tamat!"}:{ok:!1,message:'Atribut src="..." pada <img> masih kosong.'}:{ok:!1,message:"Tag <img>-nya terhapus nih. Kembalikan tag <img> atau klik Reset Kode."}}}]},V=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"})),X={id:"html-tabel-form",order:3,track:"html",title:"HTML Tabel & Form Santai",subtitle:"Susun daftar harga menu pakai tabel rapi, lalu bikin kotak pesan sederhana buat pengunjung warung.",badge:"Pemula Santai",estimatedTime:"± 12 Menit",xpReward:90,tagLabel:"BAB 03",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-tabel-menu",title:"1. Daftar Harga Menu (<table>, <thead>, <tbody>)",shortLabel:"Tabel Menu",explanation:`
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
</table>`,validate(a,t){const e=t.querySelector("table");if(!e)return{ok:!1,message:"Tag <table> belum ketemu nih."};const n=e.querySelector("thead");if((n?Array.from(n.querySelectorAll("th")).filter(o=>o.textContent.replace(/\s+/g," ").trim()):[]).length<2)return{ok:!1,message:"Pastikan <thead> punya minimal 2 judul kolom <th> yang ada isinya."};const s=e.querySelector("tbody"),u=(s?Array.from(s.querySelectorAll("tr")):[]).filter(o=>Array.from(o.querySelectorAll("td")).filter(c=>c.textContent.replace(/\s+/g," ").trim()).length>=2);return u.length<2?{ok:!1,message:`Baru ada ${u.length} baris menu di dalam <tbody>. Tambahkan minimal 2 baris <tr> dengan masing-masing 2 <td>.`}:{ok:!0,message:"Rapi! Papan daftar harga warungnya sudah enak dilihat."}}},{id:"tahap-2-form-input",title:"2. Kotak Pesan Kilat (<form>, <label>, <input>)",shortLabel:"Form & Input",explanation:`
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
  
</form>`,validate(a,t){const e=t.querySelector("form");if(!e)return{ok:!1,message:"Tag <form> belum ketemu."};if(!e.querySelector("textarea"))return{ok:!1,message:"Tambahkan <textarea></textarea> di dalam <form> untuk catatan pesanan."};const i=e.querySelector('button[type="submit"]');return!i||!i.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:'Tambahkan <button type="submit">...</button> dengan tulisan tombol di dalam <form>.'}:{ok:!0,message:"Beres! Form pesan kilat warung kopimu sudah lengkap dan Bab 03 tamat."}}}]},Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"})),Q={id:"html-struktur-semantik",order:4,track:"html",title:"HTML Struktur & Semantik",subtitle:"Merapikan kerangka halaman warung kopi biar nggak cuma tumpukan <div>, tapi punya bagian yang jelas.",badge:"Penutup Dasar",estimatedTime:"± 12 Menit",xpReward:100,tagLabel:"BAB 04",accentColor:"#D96B43",lessons:[{id:"tahap-1-header-main-footer",title:"1. Kepala & Tubuh Halaman (<header>, <main>, <footer>)",shortLabel:"Kerangka Utama",explanation:`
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
`,validate(a,t){const e=t.querySelector("header"),n=e?e.querySelector("h1"):null,i=t.querySelector("main"),s=t.querySelector("footer");return!e||!n||!n.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Pastikan <header> memiliki judul <h1> yang ada isinya."}:i?i.querySelector("ul, ol, table")?i.querySelector("button, form")?!s||!s.textContent.replace(/\s+/g," ").trim()?{ok:!1,message:"Lengkapi bagian bawah dengan <footer>...</footer>."}:{ok:!0,message:"Selamat! Kamu sudah menuntaskan seluruh dasar HTML di BSN dengan santai."}:{ok:!1,message:"Di dalam <main>, tambahkan <button> atau <form> untuk aksi pengunjung."}:{ok:!1,message:"Di dalam <main>, tambahkan daftar (<ul>/<ol>) atau tabel (<table>)."}:{ok:!1,message:"Tag <main> belum ketemu."}}}]},Z=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));function A(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\s+/g," ").trim().toLowerCase()}const aa={id:"css-dasar",order:5,track:"css",title:"CSS Dasar & Penghubung Selektor",subtitle:"Sambungkan HTML ke aturan CSS: atur warna, tipografi, posisi teks, hingga kartu catatan bertoken variabel.",badge:"Fondasi Gaya",estimatedTime:"± 15 Menit",xpReward:110,tagLabel:"BAB 05",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-selektor-warna",title:"1. Selektor (class / id) & Warna",shortLabel:"Selektor & Warna",explanation:`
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

<p class="sapaan">Ngopi sore sambil belajar CSS.</p>`,validate(a,t){const e=A(t);return t.querySelector("[class], [id]")?/[.#][a-z0-9_-]+/i.test(e)?/color\s*:/.test(e)?/(background|background-color)\s*:/.test(e)?{ok:!0,message:"Sip! Selektor berhasil terhubung dan warna teks serta latarnya sudah berubah."}:{ok:!1,message:"Tambahkan properti background: ...; atau background-color: ...; ya."}:{ok:!1,message:"Tambahkan properti color: ...; di dalam aturan CSS-mu."}:{ok:!1,message:"Tambahkan selektor class (.nama) atau id (#nama) di dalam <style>."}:{ok:!1,message:"Pastikan elemen HTML memiliki atribut class atau id."}}},{id:"tahap-2-tipografi-posisi",title:"2. Tipografi & Posisi Teks",shortLabel:"Tipografi & Posisi",explanation:`
        <p>Supaya tulisan enak dibaca, kita bisa mengatur jenis huruf (<code>font-family</code>), ukuran (<code>font-size</code>), jarak antar-baris (<code>line-height</code>), dan perataan teks (<code>text-align</code>).</p>
      `,task:"Lengkapi aturan .kutipan di dalam <style> dengan font-family, font-size, line-height, dan text-align.",hint:"Contoh: .kutipan { font-family: Georgia, serif; font-size: 18px; line-height: 1.6; text-align: center; }",quickTags:["font-family: Georgia, serif;","font-size: 18px;","line-height: 1.6;","text-align: center;"],starterCode:`<style>
  .kutipan {
    /* Tambahkan font-family, font-size, line-height, dan text-align */
    
  }
</style>

<p class="kutipan">Pelan-pelan yang penting nyantol di kepala.</p>`,validate(a,t){const e=A(t),i=["font-family","font-size","line-height","text-align"].filter(s=>!new RegExp(`${s}\\s*:`).test(e));return i.length>0?{ok:!1,message:`Masih ada properti yang belum ditulis: ${i.join(", ")}.`}:{ok:!0,message:"Cakep! Tipografi dan posisi teksnya sudah tertata rapi."}}},{id:"tahap-3-kartu-variabel",title:"3. Kartu Catatan dengan Token CSS Variable",shortLabel:"Kartu & Variabel",explanation:`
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
</article>`,validate(a,t){if(!t.querySelector("div, section, article"))return{ok:!1,message:"Pastikan ada elemen <div>, <section>, atau <article> untuk kartu catatan."};const n=A(t),s=[{name:"padding",regex:/padding\s*:/},{name:"margin",regex:/margin(?:-[a-z]+)?\s*:/},{name:"border",regex:/border\s*:/},{name:"border-radius",regex:/border-radius\s*:/},{name:"var(--...)",regex:/var\(\s*--[a-z0-9_-]+/}].filter(r=>!r.regex.test(n)).map(r=>r.name);return s.length>0?{ok:!1,message:`Lengkapi dulu bagian berikut di CSS: ${s.join(", ")}.`}:{ok:!0,message:"Beres! Kartu catatan bertoken variabelmu sudah jadi dan Bab 05 tamat."}}}]},ea=Object.freeze(Object.defineProperty({__proto__:null,default:aa},Symbol.toStringTag,{value:"Module"}));function P(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const ta={id:"css-layout-dasar",order:6,track:"css",title:"CSS Layout Dasar: Flexbox & Grid",subtitle:"Susun baris menu pakai Flexbox dan rak kartu pakai CSS Grid biar tata letak halaman rapi di berbagai layar.",badge:"Tata Letak",estimatedTime:"± 15 Menit",xpReward:120,tagLabel:"BAB 06",accentColor:"#D96B43",lessons:[{id:"tahap-1-flexbox-menu",title:"1. Baris Menu dengan Flexbox",shortLabel:"Flexbox",explanation:`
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
</nav>`,validate(a,t){if(!t.querySelector("[class], [id]"))return{ok:!1,message:"Pastikan wadah menu memiliki class atau id."};const n=P(t);return/display\s*:\s*flex\b/.test(n)?/gap\s*:/.test(n)?/(justify-content|align-items)\s*:/.test(n)?{ok:!0,message:"Rapi! Item menu sekarang berjajar sejajar dengan jarak yang pas."}:{ok:!1,message:"Tambahkan justify-content: ...; atau align-items: ...; untuk perataan sumbu."}:{ok:!1,message:"Tambahkan properti gap: ...; untuk memberi jarak antar-item."}:{ok:!1,message:"Tambahkan display: flex; pada wadah .baris-menu."}}},{id:"tahap-2-css-grid",title:"2. Rak Kartu dengan CSS Grid",shortLabel:"CSS Grid",explanation:`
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
</section>`,validate(a,t){const e=t.querySelector(".rak-kartu, [class], [id]");if((e?Array.from(e.children):[]).length<2)return{ok:!1,message:"Pastikan wadah grid berisi minimal 2 kartu anak."};const i=P(t);return/display\s*:\s*grid\b/.test(i)?/grid-template-columns\s*:[^;]*(fr|repeat\s*\()/.test(i)?/gap\s*:/.test(i)?{ok:!0,message:"Mantap! Rak kartumu sudah tersusun rapi dalam kolom Grid."}:{ok:!1,message:"Tambahkan properti gap: ...; di antara kartu."}:{ok:!1,message:"Tambahkan grid-template-columns dengan satuan fr atau repeat(...)."}:{ok:!1,message:"Tambahkan display: grid; pada wadah .rak-kartu."}}},{id:"tahap-3-responsif-token",title:"3. Tata Letak Responsif & Token Variabel",shortLabel:"Responsif & Token",explanation:`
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
</div>`,validate(a,t){const e=P(t);return/gap\s*:/.test(e)?/flex-wrap\s*:\s*wrap\b/.test(e)||/repeat\s*\([^)]*minmax\s*\(/.test(e)?/var\(\s*--[a-z0-9_-]+/.test(e)?{ok:!0,message:"Beres! Tata letak responsif bertoken variabelmu sudah siap dan Bab 06 tamat."}:{ok:!1,message:"Gunakan minimal satu token variabel CSS var(--...) di dalam CSS."}:{ok:!1,message:"Tambahkan flex-wrap: wrap; atau repeat(..., minmax(...)) agar responsif."}:{ok:!1,message:"Pastikan properti gap: ...; sudah ditulis."}}}]},na=Object.freeze(Object.defineProperty({__proto__:null,default:ta},Symbol.toStringTag,{value:"Module"})),K="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='60' viewBox='0 0 80 60'%3E%3Crect width='80' height='60' rx='6' fill='%23F3EFE6' stroke='%231E1E1C' stroke-width='2'/%3E%3Crect x='22' y='20' width='28' height='22' rx='4' fill='%233A6B5C' stroke='%231E1E1C' stroke-width='2'/%3E%3C/svg%3E";function F(a){return Array.from(a.querySelectorAll("style")).map(e=>e.textContent||"").join(" ").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim().toLowerCase()}const ia={id:"proyek-mini-html-css",order:7,track:"html-css",title:"Proyek Mini: Katalog & Catatan Kedai",subtitle:"Gabungkan semua fondasi HTML & CSS dari Bab 01–06 menjadi satu halaman kedai mini yang utuh.",badge:"Proyek Mini",estimatedTime:"± 20 Menit",xpReward:150,tagLabel:"BAB 07",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-kerangka-navigasi",title:"1. Kerangka Semantik & Baris Navigasi",shortLabel:"Kerangka & Nav",explanation:`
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
`,validate(a,t){const e=t.querySelector("header"),n=t.querySelector("nav"),i=t.querySelector("main"),s=t.querySelector("footer");if(!e||!n||!i||!s||!s.textContent.replace(/\s+/g," ").trim())return{ok:!1,message:"Pastikan <header>, <nav>, <main>, dan <footer> semuanya ada dan terisi."};const r=F(t);return!/[.#][a-z0-9_-]+/i.test(r)||!/(color|background)\s*:/.test(r)?{ok:!1,message:"Atur warna/latar pada selektor .nav-kedai di dalam <style>."}:!/display\s*:\s*flex\b/.test(r)||!/gap\s*:/.test(r)?{ok:!1,message:"Tambahkan display: flex; dan gap: ...; pada .nav-kedai."}:{ok:!0,message:"Mantap! Kerangka semantik dan navigasi kedai sudah berdiri rapi."}}},{id:"tahap-2-rak-grid-tabel",title:"2. Rak Menu Grid & Tabel Harga",shortLabel:"Grid & Tabel",explanation:`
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
    <img src="${K}" />
    <h4>Kopi Susu</h4>
  </article>
  <article class="kartu-menu">
    <img src="${K}" />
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
</table>`,validate(a,t){if(Array.from(t.querySelectorAll("img")).filter(s=>(s.getAttribute("alt")||"").replace(/\s+/g," ").trim().length>=3).length<2)return{ok:!1,message:'Pastikan minimal 2 gambar <img> memiliki atribut alt="..." yang bermakna.'};const n=t.querySelector("table");if(!n||!n.querySelector("thead")||!n.querySelector("tbody"))return{ok:!1,message:"Pastikan <table> memiliki <thead> dan <tbody>."};const i=F(t);return!/display\s*:\s*grid\b/.test(i)||!/grid-template-columns\s*:/.test(i)||!/gap\s*:/.test(i)?{ok:!1,message:"Lengkapi .rak-menu dengan display: grid, grid-template-columns, dan gap."}:/var\(\s*--[a-z0-9_-]+/.test(i)?{ok:!0,message:"Sip! Rak menu Grid, gambar ber-alt, dan tabel harga sudah lengkap."}:{ok:!1,message:"Gunakan minimal satu token var(--...) di dalam CSS."}}},{id:"tahap-3-form-responsif",title:"3. Formulir Pesanan & Responsivitas",shortLabel:"Form Responsif",explanation:`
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
</form>`,validate(a,t){const e=t.querySelector("form"),n=e==null?void 0:e.querySelector("label[for]"),i=((n==null?void 0:n.getAttribute("for"))||"").trim(),s=i?e==null?void 0:e.querySelector(`#${CSS.escape(i)}`):null,r=e==null?void 0:e.querySelector("button");if(!e||!n||!s||!r)return{ok:!1,message:'Pastikan <form> memiliki <label for="..."> yang cocok dengan id input/textarea serta <button>.'};const u=F(t);return/padding\s*:/.test(u)&&/margin(?:-[a-z]+)?\s*:/.test(u)&&/border-radius\s*:/.test(u)?/gap\s*:/.test(u)&&(/flex-wrap\s*:\s*wrap\b/.test(u)||/repeat\s*\([^)]*minmax\s*\(/.test(u))?{ok:!0,message:"Selamat! Proyek Mini Bab 07 tuntas dan seluruh kurikulum dasar HTML & CSS selesai."}:{ok:!1,message:"Tambahkan gap serta flex-wrap: wrap (atau repeat(..., minmax(...))) agar responsif."}:{ok:!1,message:"Lengkapi CSS dengan padding, margin, dan border-radius."}}}]},sa=Object.freeze(Object.defineProperty({__proto__:null,default:ia},Symbol.toStringTag,{value:"Module"}));function $(a){return String(a||"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"").trim()}function T(a,t){return new Function("window","document","localStorage","sessionStorage","fetch","globalThis",`"use strict";
${a}
return (${t});`)(void 0,void 0,void 0,void 0,void 0,void 0)}const ra={id:"js-dasar",order:8,track:"js",title:"JavaScript Dasar: Logika Kedai",subtitle:"Bikin halaman kedai mini jadi hidup: simpan data menu di variabel, hitung subtotal, dan tentukan status pesanan.",badge:"Logika JS",estimatedTime:"± 15 Menit",xpReward:130,tagLabel:"BAB 08",accentColor:"#3A6B5C",lessons:[{id:"tahap-1-variabel-kedai",title:"1. Variabel & Tipe Data Kedai",shortLabel:"Variabel",explanation:'\n        <p>Di JavaScript, kita menyimpan data pakai <code>const</code> (nilai tetap) atau <code>let</code> (nilai bisa berubah).</p>\n        <p class="mt-2">Gabungkan <em>string</em>, <em>number</em>, <em>boolean</em>, dan <em>template literal</em> (<code>`... ${variabel}`</code>) untuk membuat info kedai.</p>\n      ',task:"Buat const namaKedai (string), let hargaSatuan (number > 0), const tersedia (boolean), dan const infoMenu menggunakan template literal (`...${...}`).",hint:"Contoh: const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;",quickTags:['const namaKedai = "Kedai Nyantui";',"let hargaSatuan = 15000;","const tersedia = true;","const infoMenu = `${namaKedai} - Rp ${hargaSatuan}`;"],starterCode:`const namaKedai = "Kedai Nyantui";
let hargaSatuan = 15000;
const tersedia = true;
// Buat const infoMenu memakai template literal (\`...\${...}\`)
`,validate(a){const t=$(a);if(!/\bconst\b/.test(t)||!/\blet\b/.test(t))return{ok:!1,message:"Gunakan const dan let untuk mendeklarasikan variabel kedai."};if(!/`[^`]*\$\{[^}]+\}[^`]*`/.test(t))return{ok:!1,message:"Buat infoMenu menggunakan template literal (`...${...}`)."};try{const e=T(t,'{ namaKedai: typeof namaKedai === "string" ? namaKedai : "", hargaSatuan, tersedia, infoMenu }');return!e.namaKedai.trim()||typeof e.hargaSatuan!="number"||e.hargaSatuan<=0||typeof e.tersedia!="boolean"?{ok:!1,message:"Pastikan namaKedai (string), hargaSatuan (number > 0), dan tersedia (boolean) terisi benar."}:typeof e.infoMenu!="string"||!e.infoMenu.includes(e.namaKedai)?{ok:!1,message:"Pastikan infoMenu berisi teks gabungan yang memuat namaKedai."}:{ok:!0,message:`Mantap! Output: "${e.infoMenu}"`}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}},{id:"tahap-2-operator-subtotal",title:"2. Operator & Hitung Subtotal",shortLabel:"Subtotal",explanation:`
        <p>Gunakan operator aritmetika (<code>*</code>, <code>-</code>, <code>+</code>), perbandingan (<code>>=</code>), serta <em>fallback</em> nilai (<code>||</code> atau <code>??</code>) untuk menghitung total pesanan.</p>
      `,task:"Buat fungsi hitungTotal(jumlah, harga, diskon) yang memakai fallback (jumlah || 1), menghitung subtotal = jumlah * harga, dan mengurangi diskon jika subtotal >= 30000.",hint:"Contoh: const jml = jumlah || 1; const subtotal = jml * harga; return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;",quickTags:["function hitungTotal(jumlah, harga, diskon) {","const subtotal = (jumlah || 1) * harga;","return subtotal >= 30000 ? subtotal - (diskon || 0) : subtotal;"],starterCode:`function hitungTotal(jumlah, harga, diskon) {
  // Gunakan fallback jumlah || 1, hitung subtotal, lalu cek diskon jika >= 30000
  
}`,validate(a){const t=$(a);if(!/(\|\||\?\?)/.test(t))return{ok:!1,message:"Gunakan operator fallback (|| atau ??) untuk nilai default."};if(!/>=|<=|>|</.test(t))return{ok:!1,message:"Gunakan operator perbandingan (misal >= 30000) untuk syarat diskon."};try{const e=T(t,"hitungTotal(2, 15000, 5000)"),n=T(t,"hitungTotal(1, 15000, 5000)"),i=T(t,"hitungTotal(0, 15000, 0)");return e!==25e3?{ok:!1,message:`Untuk hitungTotal(2, 15000, 5000), hasilnya harus 25000 (saat ini: ${e}).`}:n!==15e3?{ok:!1,message:`Untuk hitungTotal(1, 15000, 5000), subtotal < 30000 sehingga harus 15000 (saat ini: ${n}).`}:i!==15e3?{ok:!1,message:`Untuk jumlah 0, fallback harus menjadikannya 1 * 15000 = 15000 (saat ini: ${i}).`}:{ok:!0,message:"Tepat! Perhitungan subtotal, diskon, dan fallback nilainya sudah akurat."}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}},{id:"tahap-3-percabangan-status",title:"3. Percabangan Status Pesanan",shortLabel:"If / Else",explanation:`
        <p>Dengan <code>if / else</code> dan operator logika (<code>&&</code> / <code>||</code>), kita bisa mengecek input kosong (<em>guard</em>) sebelum mengonfirmasi pesanan.</p>
      `,task:'Buat fungsi cekStatus(nama, jumlah) yang mengembalikan "Data tidak lengkap" jika nama kosong atau jumlah <= 0, dan mengembalikan "Pesanan diterima" jika valid.',hint:'if (!nama || jumlah <= 0) { return "Data tidak lengkap"; } else { return "Pesanan diterima"; }',quickTags:["if (!nama || jumlah <= 0) {",'return "Data tidak lengkap";',"} else {",'return "Pesanan diterima";'],starterCode:`function cekStatus(nama, jumlah) {
  // Tambahkan guard if / else untuk mengecek nama dan jumlah
  
}`,validate(a){const t=$(a);if(!/\bif\b/.test(t)||!/\belse\b/.test(t))return{ok:!1,message:"Gunakan percabangan if dan else di dalam fungsi cekStatus."};if(!/(&&|\|\|)/.test(t))return{ok:!1,message:"Gunakan operator logika && atau || untuk mengecek kondisi gabungan."};try{const e=T(t,'cekStatus("", 2)'),n=T(t,'cekStatus("Raka", 0)'),i=T(t,'cekStatus("Raka", 2)');return e!=="Data tidak lengkap"||n!=="Data tidak lengkap"?{ok:!1,message:'Guard gagal: jika nama kosong atau jumlah <= 0, harus mengembalikan "Data tidak lengkap".'}:i!=="Pesanan diterima"?{ok:!1,message:'Jika nama terisi dan jumlah > 0, harus mengembalikan "Pesanan diterima".'}:{ok:!0,message:"Beres! Logika guard dan status pesanan kedai sudah berjalan mulus. Bab 08 tamat!"}}catch(e){return{ok:!1,message:`Ada kesalahan sintaks JS: ${e.message}`}}}}]},oa=Object.freeze(Object.defineProperty({__proto__:null,default:ra},Symbol.toStringTag,{value:"Module"})),la=Object.assign({"./materi/01-html-dasar.js":J,"./materi/02-html-gambar-list.js":V,"./materi/03-html-tabel-form.js":Y,"./materi/04-html-struktur-semantik.js":Z,"./materi/05-css-dasar.js":ea,"./materi/06-css-layout-dasar.js":na,"./materi/07-proyek-mini-html-css.js":sa,"./materi/08-js-dasar.js":oa}),I=Object.entries(la).map(([a,t])=>{const e=t==null?void 0:t.default;if(!e||!e.id||!Array.isArray(e.lessons))return console.warn(`[BSN Registry] File materi tidak valid atau belum lengkap: ${a}`),null;const n=String(e.id).toLowerCase(),i=a.toLowerCase();let s="html";return n.includes("html")&&n.includes("css")||i.includes("html")&&i.includes("css")?s="html-css":n.startsWith("js")||i.includes("js")?s="js":(n.startsWith("css")||i.includes("css"))&&(s="css"),{...e,order:typeof e.order=="number"?e.order:999,track:e.track||s,_sourceFile:a}}).filter(Boolean).sort((a,t)=>a.order-t.order);function da(){return I}function ua(a){return I.find(t=>t.id===a)||null}const q="bsn_nyantui_progress_v1",L=()=>({xp:0,streak:0,lastActiveDate:null,completedLessons:{},completedMateri:[]});function E(){try{const a=localStorage.getItem(q);if(!a)return L();const t=JSON.parse(a);return{...L(),...t,completedLessons:t.completedLessons||{},completedMateri:Array.isArray(t.completedMateri)?t.completedMateri:[]}}catch{return L()}}function pa(a){try{localStorage.setItem(q,JSON.stringify(a))}catch(t){console.warn("[BSN State] Gagal menyimpan ke localStorage:",t)}}function ca(){try{localStorage.removeItem(q)}catch(a){console.warn("[BSN State] Gagal menghapus localStorage:",a)}return L()}function ma(a,t=E()){const e=a.lessons.length,i=(t.completedLessons[a.id]||[]).length;return i===0?{status:"not-started",completedCount:0,totalCount:e}:i>=e?{status:"completed",completedCount:e,totalCount:e}:{status:"in-progress",completedCount:i,totalCount:e}}function D(a,t,e=E()){return(e.completedLessons[a]||[]).includes(t)}function ga(a,t){const e=E(),n=e.completedLessons[a.id]||[];let i=0,s=!1;if(!n.includes(t)){const r=[...n,t];e.completedLessons[a.id]=r;const u=a.lessons.length,o=Math.floor(a.xpReward/u),l=a.xpReward-o*u,c=r.length>=u;i=c?o+l:o,e.xp+=i,c&&!e.completedMateri.includes(a.id)&&(e.completedMateri.push(a.id),s=!0);const k=new Date().toISOString().slice(0,10);if(!e.lastActiveDate)e.streak=1,e.lastActiveDate=k;else if(e.lastActiveDate!==k){const d=new Date(e.lastActiveDate),b=new Date(k),g=Math.round((b-d)/(1e3*60*60*24));e.streak=g===1?e.streak+1:1,e.lastActiveDate=k}pa(e)}return{state:e,earnedXp:i,materiJustCompleted:s}}const R=[{id:"class-selector",category:"Selektor & Atribut",selectorBadge:".wisdom-text",title:"Class Selector (.nama)",summary:'Atribut class="..." bisa dipasang di banyak elemen sekaligus agar semuanya berbagi satu aturan gaya yang sama.',whenToUse:"Pakai untuk komponen berulang seperti kartu, tombol, atau teks kutipan.",whenToAvoid:"Hindari memberi nama class yang terlalu spesifik ke warna kalau isinya bisa berubah.",htmlExample:'<p class="wisdom-text">Pelan-pelan yang penting nyantol.</p>',cssExample:`.wisdom-text {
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
}`}]}];function ba(a,t="landing"){return`
    <header class="sticky top-0 z-40 border-b-[1.5px] border-ink bg-paper">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          data-action="go-home"
          class="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
          title="Balik ke Beranda"
        >
          <span class="tactile-btn flex h-9 w-9 items-center justify-center rounded-md bg-sage font-display text-lg font-bold text-paper">
            B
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

        <nav class="flex items-center gap-3 sm:gap-5" aria-label="Navigasi utama">
          <button
            type="button"
            data-nav-view="landing"
            class="text-xs font-bold underline decoration-[1.5px] underline-offset-4 transition cursor-pointer ${t==="landing"?"text-terracotta decoration-terracotta":"text-ink decoration-transparent hover:decoration-ink"}"
          >
            Rak Belajar
          </button>
          <button
            type="button"
            data-nav-view="pengenalan"
            class="text-xs font-bold underline decoration-[1.5px] underline-offset-4 transition cursor-pointer ${t==="pengenalan"?"text-terracotta decoration-terracotta":"text-ink decoration-transparent hover:decoration-ink"}"
          >
            Pengenalan Kode
          </button>
        </nav>

        <div class="flex items-center gap-2.5">
          <div
            class="flex items-center gap-2 rounded-md border-[1.5px] border-ink bg-highlighter-soft px-3 py-1.5 text-xs font-bold text-ink"
            title="Total Poin XP yang sudah terkumpul"
          >
            <span class="inline-block h-2 w-2 rounded-full bg-terracotta"></span>
            <span>Poin XP: ${a.xp}</span>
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
  `}function ka(a,{onGoHome:t,onOpenPengenalan:e,onResetProgress:n}){var s,r;a.querySelectorAll('[data-action="go-home"]').forEach(u=>{u.addEventListener("click",()=>t())}),(s=a.querySelector('[data-nav-view="landing"]'))==null||s.addEventListener("click",()=>{t()}),(r=a.querySelector('[data-nav-view="pengenalan"]'))==null||r.addEventListener("click",()=>{e==null||e()});const i=a.querySelector('[data-action="request-reset"]');i&&i.addEventListener("click",()=>{n()})}const fa=`<h2>Halo, aku Kemed</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`;function w(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ha(a){return`<!DOCTYPE html>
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
</html>`}function xa(a,t,e){const{status:n,completedCount:i,totalCount:s}=ma(a,t),r=s>0?Math.round(i/s*100):0,u=e%2===0?"md:col-span-7":"md:col-span-5";let o='<span class="inline-block rounded border-[1.5px] border-ink bg-paper-warm px-2.5 py-0.5 text-[11px] font-bold text-ink-muted">Belum Dibuka</span>',l="Buka Catatan →";n==="in-progress"?(o=`<span class="inline-block rounded border-[1.5px] border-ink bg-highlighter-soft px-2.5 py-0.5 text-[11px] font-bold text-ink">Sedang Jalan (${i}/${s})</span>`,l="Lanjut Belajar →"):n==="completed"&&(o=`<span class="inline-block rounded border-[1.5px] border-ink bg-sage-soft px-2.5 py-0.5 text-[11px] font-bold text-sage">Tamat +${a.xpReward} XP</span>`,l="Baca Ulang →");const c=w(a.tagLabel||`BAB 0${a.order}`),k=a.accentColor||"#3A6B5C";return`
    <article
      data-materi-id="${w(a.id)}"
      data-track="${w(a.track||"html")}"
      role="button"
      tabindex="0"
      style="--stagger-index: ${e};"
      class="${u} stagger-item tactile-card tactile-card-interactive flex flex-col justify-between rounded-lg bg-white overflow-hidden cursor-pointer focus:outline-none"
    >
      <!-- Strip atas ala index card / tiket belajar -->
      <div>
        <div
          class="flex items-center justify-between border-b-[1.5px] border-ink px-5 py-2.5"
          style="background-color: ${k}18;"
        >
          <span class="font-mono text-xs font-bold tracking-wider text-ink">
            ${c}
          </span>
          ${o}
        </div>

        <div class="p-6">
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted">
            <span class="rounded bg-paper-warm px-2 py-0.5 border border-ink/20 text-ink">${w(a.badge||"Pemula")}</span>
            <span>•</span>
            <span>${w(a.estimatedTime||"± 10 Menit")}</span>
            <span>•</span>
            <span class="font-semibold text-sage">+${a.xpReward} XP</span>
          </div>

          <h3 class="mt-3 font-display text-2xl font-bold text-ink leading-snug">
            ${w(a.title)}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-muted">
            ${w(a.subtitle)}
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
          ${l}
        </div>
      </div>
    </article>
  `}function ya(a,t){var n;const e=((n=a[0])==null?void 0:n.id)||"";return`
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
                data-first-id="${w(e)}"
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
                  >${w(fa)}</textarea>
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
          ${a.map((i,s)=>xa(i,t,s)).join("")}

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
  `}function va(a,{onSelectMateri:t,onOpenPengenalan:e}){var k;const n=a.querySelector("#hero-code-input"),i=a.querySelector("#hero-live-preview"),s=()=>{i&&n&&(i.srcdoc=ha(n.value))};if(n&&i){s();const d=["Kemed","Misbah","Wahab","Leysat","Panjul","Amba","Fuad","Rosdin"];let b=0,g=d[0].length,m=!0,h=!1,x=null;const y=()=>{if(h||!document.body.contains(n))return;const C=d[b];if(m)g--,g<=0&&(g=0,m=!1,b=(b+1)%d.length);else if(g++,g>=C.length){g=C.length,m=!0,n.value=`<h2>Halo, aku ${C.slice(0,g)}</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`,s(),x=setTimeout(y,1500);return}const j=d[b].slice(0,g);n.value=`<h2>Halo, aku ${j}</h2>
<p>Status: Lagi nyantui sambil ngopi</p>`,s(),x=setTimeout(y,m?75:115)};x=setTimeout(y,1500),n.addEventListener("input",()=>{h=!0,x&&clearTimeout(x),s()})}const r=a.querySelector('[data-action="start-bab-1"]');r&&r.addEventListener("click",()=>{const d=r.dataset.firstId;d&&t(d)}),(k=a.querySelector('[data-action="open-pengenalan"]'))==null||k.addEventListener("click",()=>{e==null||e()});const u=a.querySelectorAll("[data-track-filter]"),o=a.querySelectorAll("[data-materi-id]"),l=a.querySelector("#rak-placeholder-card"),c=(d,b=!0)=>{u.forEach(m=>{const h=m.dataset.trackFilter===d;m.setAttribute("aria-pressed",String(h)),m.classList.toggle("bg-ink",h),m.classList.toggle("text-paper",h),m.classList.toggle("bg-white",!h),m.classList.toggle("text-ink",!h)});let g=0;o.forEach(m=>{const h=m.dataset.track||"html",x=h===d||h==="html-css";m.classList.toggle("hidden",!x),x&&(m.classList.remove("md:col-span-7","md:col-span-5"),m.classList.add(g%2===0?"md:col-span-7":"md:col-span-5"),m.style.setProperty("--stagger-index",String(g++)),b&&(m.classList.remove("stagger-item"),m.offsetWidth,m.classList.add("stagger-item")))}),l&&(l.classList.remove("md:col-span-12","md:col-span-5"),l.classList.add(g%2===0?"md:col-span-12":"md:col-span-5"),l.style.setProperty("--stagger-index",String(g)),b&&(l.classList.remove("stagger-item"),l.offsetWidth,l.classList.add("stagger-item")))};c("html",!1),u.forEach(d=>{d.addEventListener("click",()=>{c(d.dataset.trackFilter,!0)})}),a.querySelectorAll("[data-materi-id]").forEach(d=>{const b=()=>t(d.dataset.materiId);d.addEventListener("click",b),d.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),b())})})}function wa(){const a=document.createElement("canvas");a.style.position="fixed",a.style.inset="0",a.style.width="100vw",a.style.height="100vh",a.style.pointerEvents="none",a.style.zIndex="9999",document.body.appendChild(a);const t=a.getContext("2d"),e=window.devicePixelRatio||1;a.width=window.innerWidth*e,a.height=window.innerHeight*e,t.scale(e,e);const n=["#4B7F62","#D97736","#F59E0B","#6FA888","#E09F67","#3B664E"],i=Array.from({length:65},()=>({x:window.innerWidth*(.3+Math.random()*.4),y:window.innerHeight*.55,vx:(Math.random()-.5)*14,vy:-Math.random()*14-5,size:Math.random()*6+4,color:n[Math.floor(Math.random()*n.length)],rotation:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*.25,life:1}));let s;function r(){t.clearRect(0,0,window.innerWidth,window.innerHeight);let u=!1;for(const o of i)o.life<=0||(u=!0,o.x+=o.vx,o.y+=o.vy,o.vy+=.42,o.vx*=.99,o.rotation+=o.vRot,o.life-=.015,t.save(),t.globalAlpha=Math.max(0,o.life),t.translate(o.x,o.y),t.rotate(o.rotation),t.fillStyle=o.color,t.fillRect(-o.size/2,-o.size/2,o.size,o.size*.65),t.restore());u?s=requestAnimationFrame(r):(cancelAnimationFrame(s),a.remove())}s=requestAnimationFrame(r)}function v(a){return a.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function Sa(a,t="html"){return t==="js"?`<!DOCTYPE html>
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
</html>`}function Ca(a,t){const e=a.selectionStart??a.value.length,n=a.selectionEnd??a.value.length,i=a.value.slice(e,n);let s=t,r=t.length;const u=t.indexOf("></");if(u!==-1){const o=t.slice(0,u+1),l=t.slice(u+1);s=`${o}${i}${l}`,r=o.length+i.length}a.value=a.value.slice(0,e)+s+a.value.slice(n),a.focus(),a.setSelectionRange(e+r,e+r),a.dispatchEvent(new Event("input"))}function Ta(a,t){const e=E(),n=a.lessons[t],i=t===a.lessons.length-1,s=D(a.id,n.id,e);return`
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
              ${v(a.tagLabel||`BAB 0${a.order}`)}
            </span>
            <h1 class="font-display text-lg font-bold text-ink leading-tight">
              ${v(a.title)}
            </h1>
          </div>
        </div>

        <!-- Stepper Tahapan -->
        <div class="flex flex-wrap items-center gap-2">
          ${a.lessons.map((r,u)=>{const o=D(a.id,r.id,e),l=u===t;let c="bg-paper text-ink-muted hover:bg-paper-warm";return l?c="bg-sage text-paper shadow-[2px_2px_0px_#1E1E1C]":o&&(c="bg-sage-soft text-sage"),`
                <button
                  type="button"
                  data-lesson-step="${u}"
                  class="inline-flex items-center gap-1.5 rounded-md border-[1.5px] border-ink px-3 py-1.5 text-xs font-bold transition cursor-pointer ${c}"
                >
                  <span class="font-mono">${o&&!l?"✓":u+1}</span>
                  <span class="hidden md:inline">${v(r.shortLabel||`Tahap ${u+1}`)}</span>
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
              ${v(n.title)}
            </h2>

            <div class="mt-3 text-sm leading-relaxed text-ink-muted [&_code]:rounded [&_code]:border [&_code]:border-ink/20 [&_code]:bg-paper-warm [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-ink [&_strong]:text-ink">
              ${n.explanation}
            </div>

            <div class="mt-5 rounded-md border-[1.5px] border-ink bg-paper p-4">
              <div class="font-mono text-[11px] font-bold uppercase tracking-wider text-terracotta">
                Yang Perlu Kamu Coba:
              </div>
              <p class="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                ${v(n.task)}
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
                ${v(n.hint)}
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
                  data-insert-tag="${v(r)}"
                  class="rounded border border-paper/30 bg-[#2C2C29] px-2.5 py-1 font-mono text-xs text-highlighter transition hover:border-highlighter hover:bg-[#383834] cursor-pointer"
                >
                  ${v(r)}
                </button>
              `).join("")}
            </div>
          </div>

          <textarea
            id="playground-editor"
            spellcheck="false"
            aria-label="Editor kode HTML"
            class="mt-3 min-h-[260px] flex-1 w-full resize-y rounded-md border border-white/15 bg-[#272724] p-3.5 font-mono text-[13px] leading-relaxed text-paper focus:outline-none focus:ring-2 focus:ring-highlighter"
          >${v(n.starterCode)}</textarea>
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
  `}function Ea(a,t,e,{onBackHome:n,onSelectLesson:i,onProgressUpdated:s}){var m,h,x;const r=t.lessons[e],u=e===t.lessons.length-1,o=a.querySelector("#playground-editor"),l=a.querySelector("#playground-preview"),c=a.querySelector("#playground-feedback"),k=a.querySelector("#btn-next-lesson"),d=()=>{l&&o&&(l.srcdoc=Sa(o.value,t.track))};d(),o==null||o.addEventListener("input",d),(m=a.querySelector('[data-action="back-home"]'))==null||m.addEventListener("click",()=>{n()}),a.querySelectorAll("[data-lesson-step]").forEach(y=>{y.addEventListener("click",()=>{const C=Number(y.dataset.lessonStep);i(C)})});const b=a.querySelector('[data-action="toggle-hint"]'),g=a.querySelector("#playground-hint");b&&g&&b.addEventListener("click",()=>{g.classList.toggle("hidden")}),(h=a.querySelector('[data-action="reset-code"]'))==null||h.addEventListener("click",()=>{o&&(o.value=r.starterCode,d(),c&&c.classList.add("hidden"))}),a.querySelectorAll("[data-insert-tag]").forEach(y=>{y.addEventListener("click",()=>{o&&Ca(o,y.dataset.insertTag)})}),(x=a.querySelector('[data-action="check-answer"]'))==null||x.addEventListener("click",()=>{if(!o||!c)return;const y=o.value,C=t.track==="js"?null:new DOMParser().parseFromString(y,"text/html"),j=r.validate(y,C);if(c.classList.remove("hidden","bg-sage-soft","text-sage","bg-terracotta-soft","text-ink"),j.ok){const{earnedXp:M,materiJustCompleted:z}=ga(t,r.id);wa();const N=M>0?` (+${M} XP)`:" (Sudah selesai sebelumnya)",G=z?" Bab ini selesai!":"";c.classList.add("bg-sage-soft","text-sage"),c.textContent=`✓ ${j.message}${N}${G}`,k&&k.classList.remove("hidden"),s()}else c.classList.add("bg-terracotta-soft","text-ink"),c.textContent=`Belum pas: ${j.message}`}),k==null||k.addEventListener("click",()=>{u?n():i(e+1)})}function f(a){return String(a??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function ja(a,t){const e=t%2===0?"md:col-span-7":"md:col-span-5",n=a.controls[0],i=`${a.previewConfig.baseStyle} ${(n==null?void 0:n.style)||""}`,s=(n==null?void 0:n.htmlExample)||a.htmlExample,r=(n==null?void 0:n.cssExample)||a.cssExample;return`
    <article
      data-pengenalan-card="${f(a.id)}"
      data-category="${f(a.category)}"
      style="--stagger-index: ${t};"
      class="${e} stagger-item tactile-card flex flex-col justify-between bg-paper overflow-hidden"
    >
      <div>
        <div class="flex items-center justify-between gap-2 border-b border-ink/10 bg-paper-warm/70 px-5 py-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono text-xs font-bold tracking-wider text-terracotta">
              ${f(a.category)}
            </span>
            <span class="rounded-lg bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink shadow-2xs">
              ${f(a.selectorBadge||"")}
            </span>
          </div>
          <button
            type="button"
            data-copy-snippet="${f(a.id)}"
            class="tactile-btn shrink-0 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-ink cursor-pointer"
          >
            Salin Cuplikan
          </button>
        </div>

        <div class="p-5">
          <h3 class="font-display text-xl font-bold text-ink leading-snug">
            ${f(a.title)}
          </h3>
          <p class="mt-1.5 text-sm leading-relaxed text-ink-muted">
            ${f(a.summary)}
          </p>

          <!-- Kapan dipakai & kapan dihindari -->
          <div class="mt-3 rounded-md border border-dashed border-ink/30 bg-paper p-3 text-xs leading-relaxed text-ink-muted space-y-1">
            <p><strong class="text-sage">Kapan dipakai:</strong> ${f(a.whenToUse)}</p>
            <p><strong class="text-terracotta">Kapan dihindari:</strong> ${f(a.whenToAvoid)}</p>
          </div>

          <!-- Kontrol Coba Cepat -->
          <div class="mt-4">
            <span class="block font-mono text-[11px] font-semibold text-ink-muted mb-1.5">
              Coba klik opsi:
            </span>
            <div class="flex flex-wrap gap-1.5">
              ${a.controls.map((u,o)=>`
                <button
                  type="button"
                  data-ctrl-card="${f(a.id)}"
                  data-ctrl-index="${o}"
                  class="rounded border-[1.5px] border-ink px-2.5 py-1 text-xs font-bold transition cursor-pointer ${o===0?"bg-sage text-paper":"bg-paper text-ink hover:bg-paper-warm"}"
                >
                  ${f(u.label)}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- Pratinjau Mini -->
          <div class="mt-4 rounded-md border-[1.5px] border-dashed border-ink/35 bg-paper p-3">
            <div
              data-preview-box="${f(a.id)}"
              style="${f(i)}"
              class="transition-all duration-150"
            >
              ${f(a.previewConfig.sampleText)}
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
            data-html-box="${f(a.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper"
          >${f(s)}</pre>
        </div>
        <div class="border-t border-white/15 pt-2.5">
          <span class="block font-mono text-[10px] uppercase tracking-wider text-highlighter mb-1">
            CSS
          </span>
          <pre
            data-css-box="${f(a.id)}"
            class="overflow-x-auto font-mono text-xs leading-relaxed text-paper/90"
          >${f(r)}</pre>
        </div>
      </div>
    </article>
  `}function La(a){return`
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
              data-filter-category="${f(e)}"
              class="rounded-md border-[1.5px] border-ink px-3 py-1 font-mono text-xs font-bold transition cursor-pointer ${n===0?"bg-ink text-paper":"bg-white text-ink hover:bg-paper-warm"}"
            >
              ${f(e)}
            </button>
          `).join("")}
        </div>

        <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          ${a.map((e,n)=>ja(e,n)).join("")}
        </div>
      </div>
    </main>
  `}function Ba(a,t,{onBackHome:e}={}){var o;const n=new Map(t.map(l=>[l.id,l])),i=a.querySelector("#pengenalan-kode"),s=l=>{if(!i||!document.body.contains(i)){document.removeEventListener("keydown",s);return}l.key==="Escape"&&(document.removeEventListener("keydown",s),e==null||e())};document.addEventListener("keydown",s),(o=a.querySelector('[data-action="back-home"]'))==null||o.addEventListener("click",()=>{document.removeEventListener("keydown",s),e==null||e()});const r=a.querySelectorAll("[data-filter-category]"),u=a.querySelectorAll("[data-pengenalan-card]");r.forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.filterCategory;r.forEach(d=>{d.classList.remove("bg-ink","text-paper"),d.classList.add("bg-white","text-ink")}),l.classList.remove("bg-white","text-ink"),l.classList.add("bg-ink","text-paper");let k=0;u.forEach(d=>{const b=c==="Semua"||d.dataset.category===c;d.classList.toggle("hidden",!b),b&&(d.style.setProperty("--stagger-index",String(k++)),d.classList.remove("stagger-item"),d.offsetWidth,d.classList.add("stagger-item"))})})}),a.querySelectorAll("[data-ctrl-card]").forEach(l=>{l.addEventListener("click",()=>{const c=l.dataset.ctrlCard,k=Number(l.dataset.ctrlIndex),d=n.get(c),b=d==null?void 0:d.controls[k];if(!d||!b)return;const g=a.querySelector(`[data-preview-box="${c}"]`),m=a.querySelector(`[data-html-box="${c}"]`),h=a.querySelector(`[data-css-box="${c}"]`);g&&g.setAttribute("style",`${d.previewConfig.baseStyle} ${b.style}`),m&&(m.textContent=b.htmlExample||d.htmlExample),h&&(h.textContent=b.cssExample||d.cssExample),a.querySelectorAll(`[data-ctrl-card="${c}"]`).forEach(x=>{x.classList.remove("bg-sage","text-paper"),x.classList.add("bg-paper","text-ink")}),l.classList.remove("bg-paper","text-ink"),l.classList.add("bg-sage","text-paper")})}),a.querySelectorAll("[data-copy-snippet]").forEach(l=>{l.addEventListener("click",async()=>{var g,m;const c=l.dataset.copySnippet,k=((g=a.querySelector(`[data-html-box="${c}"]`))==null?void 0:g.textContent)||"",d=((m=a.querySelector(`[data-css-box="${c}"]`))==null?void 0:m.textContent)||"",b=`<!-- HTML -->
${k}

/* CSS */
${d}`;if(!(!k&&!d))try{await navigator.clipboard.writeText(b);const h=l.textContent;l.textContent="Tersalin!",l.classList.add("bg-sage-soft"),setTimeout(()=>{l.textContent=h,l.classList.remove("bg-sage-soft")},1400)}catch{l.textContent="Gagal salin",setTimeout(()=>{l.textContent="Salin Cuplikan"},1400)}})})}const B=document.querySelector("#app"),p={view:"landing",previousView:"landing",activeMateriId:null,activeLessonIndex:0,showResetConfirm:!1};function Ma(){return p.showResetConfirm?`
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
  `:""}function H(){const a=B.querySelector("#bsn-navbar-slot");if(!a)return;const t=E();a.innerHTML=ba(t,p.view),ka(a,{onGoHome:()=>{p.view="landing",p.activeMateriId=null,S(),window.scrollTo({top:0,behavior:"smooth"})},onOpenPengenalan:()=>{p.view="pengenalan",p.activeMateriId=null,S(),window.scrollTo({top:0,behavior:"smooth"})},onResetProgress:()=>{p.showResetConfirm=!0,_()}})}function _(){var t,e;const a=B.querySelector("#bsn-modal-slot");a&&(a.innerHTML=Ma(),(t=a.querySelector('[data-action="cancel-reset"]'))==null||t.addEventListener("click",()=>{p.showResetConfirm=!1,_()}),(e=a.querySelector('[data-action="confirm-reset"]'))==null||e.addEventListener("click",()=>{ca(),p.showResetConfirm=!1,p.view="landing",p.activeMateriId=null,S()}))}function S(){const a=p.previousView;p.previousView=p.view,document.body.classList.toggle("theme-clay",p.view==="pengenalan");const t=E(),e=da();let n="",i=null;p.view==="playground"&&p.activeMateriId?(i=ua(p.activeMateriId),i?n=Ta(i,p.activeLessonIndex):p.view="landing"):p.view==="pengenalan"&&(n=La(R)),p.view==="landing"&&(n=ya(e,t));let s="";a!==p.view&&(p.view==="pengenalan"?s="animate-sheet-up":a==="pengenalan"&&p.view==="landing"&&(s="animate-sheet-down")),B.innerHTML=`
    <div id="bsn-navbar-slot"></div>
    <div id="bsn-main-slot" class="${s}">${n}</div>
    <div id="bsn-modal-slot"></div>
  `,H(),_();const r=B.querySelector("#bsn-main-slot");p.view==="landing"?va(r,{onSelectMateri:u=>{p.view="playground",p.activeMateriId=u,p.activeLessonIndex=0,S(),window.scrollTo({top:0,behavior:"smooth"})},onOpenPengenalan:()=>{p.view="pengenalan",p.activeMateriId=null,S(),window.scrollTo({top:0,behavior:"smooth"})}}):p.view==="pengenalan"?Ba(r,R,{onBackHome:()=>{p.view="landing",p.activeMateriId=null,S(),window.scrollTo({top:0,behavior:"smooth"})}}):p.view==="playground"&&i&&Ea(r,i,p.activeLessonIndex,{onBackHome:()=>{p.view="landing",p.activeMateriId=null,S(),window.scrollTo({top:0,behavior:"smooth"})},onSelectLesson:u=>{p.activeLessonIndex=u,S()},onProgressUpdated:()=>{H()}})}S();
