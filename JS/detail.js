var urlParams = new URLSearchParams(window.location.search);
var judulBuku = urlParams.get('judul');

var dataBuku = [
  { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/img212.jpg", sinopsis: "Kisah inspiratif 10 anak miskin di Belitung yang berjuang untuk pendidikan.", rating: 4.8, tahun: 2005, penerbit: "Bentang Pustaka", halaman: 534 },
  { judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", tersedia: true, gambar: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1565658920i/1398034.jpg", sinopsis: "Novel berlatar zaman kolonial Belanda.", rating: 4.9, tahun: 1980, penerbit: "Hasta Mitra", halaman: 535 },
  { judul: "Dilan 1990", penulis: "Pidi Baiq", tersedia: false, gambar: "images/dilan1990.avif", sinopsis: "Cerita romantis masa SMA antara Dilan dan Milea di Bandung tahun 1990.", rating: 4.5, tahun: 2014, penerbit: "Pastel Books", halaman: 344 },
  { judul: "Laut Bercerita", penulis: "Leila S. Chudori", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/Laut-Bercerita4-1.jpg", sinopsis: "Kisah tentang aktivis 98 yang hilang secara paksa.", rating: 4.7, tahun: 2017, penerbit: "Kepustakaan Populer Gramedia", halaman: 392 },
  { judul: "Hujan", penulis: "Tere Liye", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Hujan.jpg", sinopsis: "Perjalanan cinta dan pengorbanan di tengah bencana.", rating: 4.6, tahun: 2016, penerbit: "Sabak Grip", halaman: 368 },
  { judul: "Entrok", penulis: "Okky Madasari", tersedia: true, gambar: "https://cdn.gramedia.com/uploads/items/9786020652191_entrok_cu_cov.jpg", sinopsis: "Kisah tiga generasi perempuan melawan kemiskinan.", rating: 4.4, tahun: 2013, penerbit: "Gramedia Pustaka Utama", halaman: 312 },
  { judul: "Sumur", penulis: "Eka Kurniawan", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Layangan-Putus--1-.jpg", sinopsis: "Kumpulan cerita pendek yang magis dan absurd.", rating: 4.3, tahun: 2016, penerbit: "Gramedia Pustaka Utama", halaman: 280 },
  { judul: "Kapal Van Der Wijck", penulis: "Buya Hamka", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/img067.jpg", sinopsis: "Kisah cinta terhalang perbedaan status sosial.", rating: 4.8, tahun: 1938, penerbit: "Balai Pustaka", halaman: 428 },
  { judul: "Layangan Putus", penulis: "Mommy ASF", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Layangan-Putus--1-.jpg", sinopsis: "Kisah rumah tangga hancur karena perselingkuhan.", rating: 4.2, tahun: 2020, penerbit: "Loveable", halaman: 280 },
  { judul: "Home Sweet Loan", penulis: "Almira Bastari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Home-Sweet-Loan.jpg", sinopsis: "Kisah anak muda ingin punya rumah sendiri.", rating: 4.4, tahun: 2022, penerbit: "Gramedia", halaman: 256 },
  { judul: "Heartbreak Motel", penulis: "Ika Natassa", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Heartbreak-Motel.jpg", sinopsis: "Kisah patah hati dan menemukan jati diri.", rating: 4.5, tahun: 2022, penerbit: "Gramedia", halaman: 320 },
  { judul: "Ronggeng Dukuh Paruk", penulis: "Ahmad Tohari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/9789792201963_Ronggeng-Dukuh-Paruk.jpg", sinopsis: "Kisah seorang penari ronggeng di desa terpencil.", rating: 4.6, tahun: 1982, penerbit: "Gramedia", halaman: 350 },
  { judul: "Cantik Itu Luka", penulis: "Eka Kurniawan", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/1--29-.jpg", sinopsis: "Kisah magis tentang kecantikan dan penderitaan.", rating: 4.7, tahun: 2002, penerbit: "Gramedia", halaman: 400 },
  { judul: "Perempuan yang Menangis Kepada Bulan Hitam", penulis: "Dian Purnomo", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786020648453_Perempuan-yang-Menangis-Kepada-Bulan-Hitam-1.jpg", sinopsis: "Perjuangan perempuan melawan budaya patriarki.", rating: 4.3, tahun: 2019, penerbit: "Gramedia", halaman: 300 },
  { judul: "Kekasih Musim Gugur", penulis: "Laksmi Pamunjtak", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786020642703_Cover_Kekasih_Musim_Gugur-1.jpg", sinopsis: "Kisah cinta di musim gugur yang penuh makna.", rating: 4.4, tahun: 2018, penerbit: "Gramedia", halaman: 280 },
  { judul: "Rapijali Mencari", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786022917724.jpeg", sinopsis: "Perjalanan mencari jati diri dan cinta.", rating: 4.8, tahun: 2018, penerbit: "Gramedia", halaman: 400 },
  { judul: "Rapijali 2 Menjadi", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/sdas.jpg", sinopsis: "Lanjutan perjalanan menjadi versi terbaik.", rating: 4.8, tahun: 2019, penerbit: "Gramedia", halaman: 400 },
  { judul: "Rapijali 3 Kembali", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/Cover_Depan_Rapijali_3-1.jpeg", sinopsis: "Puncak perjalanan trilogy Rapijali.", rating: 4.9, tahun: 2020, penerbit: "Gramedia", halaman: 420 },
  { judul: "Wingit", penulis: "Sara Wijayanto", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/03/9786230021831_cover_wingit_FINALE_FRONT.jpg", sinopsis: "Kisah misteri dan horor yang mencekam.", rating: 4.3, tahun: 2021, penerbit: "Gramedia", halaman: 350 },
  { judul: "Si Putih", penulis: "Tere Liye", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/07/Si_Putih_cov-min.jpg", sinopsis: "Kisah seekor gajah putih yang istimewa.", rating: 4.7, tahun: 2020, penerbit: "Sabak Grip", halaman: 300 },
  { judul: "Dikta dan Hukum", penulis: "Dhia'an Farah", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/dikta_dan_hukum.jpg", sinopsis: "Kisah cinta mahasiswa hukum yang penuh konflik.", rating: 4.5, tahun: 2021, penerbit: "Loveable", halaman: 400 },
  { judul: "Kita Pergi Hari Ini", penulis: "Ziggy Zezsyazeoviennazabrizkie", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Kita-Pergi-Hari-Ini.jpg", sinopsis: "Perjalanan penuh makna dan kejutan.", rating: 4.4, tahun: 2021, penerbit: "Gramedia", halaman: 350 },
  { judul: "Cerita-cerita Bahagia Hampir Seluruhnya", penulis: "Norman Erikson Pasaribu", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Cerita-cerita-Bahagia-Hampir-Seluruhnya.jpg", sinopsis: "Kumpulan cerita pendek tentang kebahagiaan.", rating: 4.3, tahun: 2020, penerbit: "Gramedia", halaman: 200 },
  { judul: "Jakarta Sebelum Pagi", penulis: "Ziggy Zezsyazeoviennazabrizkie", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2025/02/Jakarta-Sebelum-Pagi.png", sinopsis: "Kisah tentang Jakarta di malam hari.", rating: 4.5, tahun: 2024, penerbit: "Gramedia", halaman: 380 }
];

var komentarBuku = {};

for (var i = 0; i < dataBuku.length; i++) {
  komentarBuku[dataBuku[i].judul] = [
    { nama: "Admin Perpus", komen: "Buku ini sangat recommended. Wajib baca.", tanggal: new Date().toLocaleString('id-ID') }
  ];
}

var bukuAktif = null;
for (var i = 0; i < dataBuku.length; i++) {
  if (dataBuku[i].judul === judulBuku) {
    bukuAktif = dataBuku[i];
    break;
  }
}

if (!bukuAktif) {
  document.getElementById('containerDetail').innerHTML = '<div class="kotakDetail" style="text-align:center; padding:50px;"><h2>Buku tidak ditemukan</h2><p>Maaf, buku yang Anda cari tidak tersedia.</p><a href="index.html" style="color:#e8a735;">Kembali ke Beranda</a></div>';
} else {
  tampilkanDetail();
}

function tampilkanDetail() {
  var statusText = '';
  if (bukuAktif.tersedia) {
    statusText = '<span class="statusTersedia">Tersedia</span>';
  } else {
    statusText = '<span class="statusDipinjam">Tidak Tersedia</span>';
  }

  var daftarKomentarHtml = '';
  var komentarList = komentarBuku[bukuAktif.judul] || [];
  for (var i = 0; i < komentarList.length; i++) {
    daftarKomentarHtml = daftarKomentarHtml + '<div class="satuKomentar"><strong>' + komentarList[i].nama + '</strong><small> - ' + komentarList[i].tanggal + '</small><p>' + komentarList[i].komen + '</p></div>';
  }

  var html = '';
  html = html + '<div class="kotakDetail">';
  html = html + '<div class="bagianAtasDetail">';
  html = html + '<h1>Detail Buku</h1>';
  html = html + '<a href="index.html" class="tombolKembali">Kembali</a>';
  html = html + '</div>';
  html = html + '<div class="bagianIsiDetail">';
  html = html + '<div class="barisAtas">';
  html = html + '<img src="' + bukuAktif.gambar + '" alt="' + bukuAktif.judul + '" onerror="this.src=\'https://placehold.co/180x260?text=No+Image\'">';
  html = html + '<div class="infoBuku">';
  html = html + '<h2>' + bukuAktif.judul + '</h2>';
  html = html + '<div class="penulisBuku">' + bukuAktif.penulis + '</div>';
  html = html + '<div class="detailMetadata">';
  html = html + '<span>' + bukuAktif.tahun + '</span>';
  html = html + '<span>' + bukuAktif.halaman + ' halaman</span>';
  html = html + '<span>' + bukuAktif.penerbit + '</span>';
  html = html + '</div>';
  html = html + '<div>' + statusText + '</div>';
  html = html + '</div>';
  html = html + '</div>';
  html = html + '<div class="bagianSinopsis">';
  html = html + '<h3>Sinopsis</h3>';
  html = html + '<p>' + bukuAktif.sinopsis + '</p>';
  html = html + '</div>';
  html = html + '<div class="bagianRating">';
  html = html + '<h3>Rating Buku</h3>';
  html = html + '<div class="bintang" id="bintangContainer">';
  html = html + buatBintang(bukuAktif.rating);
  html = html + '</div>';
  html = html + '<div class="teksRating" id="teksRating">Rating: ' + bukuAktif.rating + ' dari 5</div>';
  html = html + '</div>';
  html = html + '<div class="bagianKomentar">';
  html = html + '<h3>Komentar Pembaca</h3>';
  html = html + '<div class="daftarKomentar" id="daftarKomentar">';
  html = html + daftarKomentarHtml;
  html = html + '</div>';
  html = html + '<div class="formKomentar">';
  html = html + '<input type="text" id="namaKomentar" placeholder="Nama Anda">';
  html = html + '<textarea id="isiKomentar" rows="3" placeholder="Tulis komentar Anda..."></textarea>';
  html = html + '<button class="tombolKirimKomen" onclick="tambahKomentar()">Kirim Komentar</button>';
  html = html + '</div>';
  html = html + '</div>';
  html = html + '<div class="tombolAksi">';

  if (bukuAktif.tersedia) {
    html = html + '<button class="tombolPinjam" onclick="pinjamBuku()">Pinjam Buku</button>';
  } else {
    html = html + '<button class="tombolPinjam" disabled>Tidak Tersedia di perpus</button>';
  }

  html = html + '</div>';
  html = html + '</div>';
  html = html + '</div>';

  document.getElementById('containerDetail').innerHTML = html;

  var bintangElements = document.querySelectorAll('.bintang span');
  for (var i = 0; i < bintangElements.length; i++) {
    bintangElements[i].onclick = function(indeks) {
      return function() { beriRating(indeks + 1); };
    }(i);
  }
}

function buatBintang(rating) {
  var html = '';
  var fullStars = Math.floor(rating);
  for (var i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      html = html + '<span class="aktif">★</span>';
    } else {
      html = html + '<span>☆</span>';
    }
  }
  return html;
}

function beriRating(ratingBaru) {
  if (bukuAktif) {
    bukuAktif.rating = ratingBaru;
    document.getElementById('teksRating').innerHTML = 'Rating: ' + ratingBaru + ' dari 5';
    var bintangContainer = document.getElementById('bintangContainer');
    bintangContainer.innerHTML = buatBintang(ratingBaru);
    var bintangElements = document.querySelectorAll('.bintang span');
    for (var i = 0; i < bintangElements.length; i++) {
      bintangElements[i].onclick = function(indeks) {
        return function() { beriRating(indeks + 1); };
      }(i);
    }
    alert('Terima kasih sudah memberi rating!');
  }
}

function tambahKomentar() {
  var nama = document.getElementById('namaKomentar').value;
  var komen = document.getElementById('isiKomentar').value;

  if (nama === "" || komen === "") {
    alert("Harap isi nama dan komentar!");
    return;
  }

  if (!komentarBuku[bukuAktif.judul]) {
    komentarBuku[bukuAktif.judul] = [];
  }

  komentarBuku[bukuAktif.judul].push({
    nama: nama,
    komen: komen,
    tanggal: new Date().toLocaleString('id-ID')
  });

  document.getElementById('namaKomentar').value = '';
  document.getElementById('isiKomentar').value = '';

  var daftarKomentar = document.getElementById('daftarKomentar');
  var komentarBaru = '<div class="satuKomentar"><strong>' + nama + '</strong><small> - ' + new Date().toLocaleString('id-ID') + '</small><p>' + komen + '</p></div>';
  daftarKomentar.innerHTML = daftarKomentar.innerHTML + komentarBaru;

  alert('Komentar berhasil ditambahkan!');
}

function pinjamBuku() {
  alert('Buku "' + bukuAktif.judul + '" sudah kami pesankan untuk Anda. Silakan ambil di meja petugas perpustakaan.');
  window.location.href = 'index.html';
}