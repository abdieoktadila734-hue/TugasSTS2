const dataBuku = [
  { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/img212.jpg", sinopsis: "Kisah inspiratif 10 anak miskin di Belitung yang berjuang untuk pendidikan.", rating: 4.8, tahun: 2005, penerbit: "Bentang Pustaka" },
  { judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", tersedia: true, gambar: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1565658920i/1398034.jpg", sinopsis: "Novel berlatar zaman kolonial Belanda.", rating: 4.9, tahun: 1980, penerbit: "Hasta Mitra" },
  { judul: "Dilan 1990", penulis: "Pidi Baiq", tersedia: false, gambar: "images/dilan1990.avif", sinopsis: "Cerita romantis masa SMA antara Dilan dan Milea.", rating: 4.5, tahun: 2014, penerbit: "Pastel Books" },
  { judul: "Laut Bercerita", penulis: "Leila S. Chudori", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/Laut-Bercerita4-1.jpg", sinopsis: "Kisah tentang aktivis 98 yang hilang secara paksa.", rating: 4.7, tahun: 2017, penerbit: "Kepustakaan Populer Gramedia" },
  { judul: "Hujan", penulis: "Tere Liye", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Hujan.jpg", sinopsis: "Perjalanan cinta dan pengorbanan di tengah bencana.", rating: 4.6, tahun: 2016, penerbit: "Sabak Grip" },
  { judul: "Entrok", penulis: "Okky Madasari", tersedia: true, gambar: "https://cdn.gramedia.com/uploads/items/9786020652191_entrok_cu_cov.jpg", sinopsis: "Kisah tiga generasi perempuan melawan kemiskinan.", rating: 4.4, tahun: 2013, penerbit: "Gramedia Pustaka Utama" },
  { judul: "Sumur", penulis: "Eka Kurniawan", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Layangan-Putus--1-.jpg", sinopsis: "Kumpulan cerita pendek yang magis dan absurd.", rating: 4.3, tahun: 2016, penerbit: "Gramedia Pustaka Utama" },
  { judul: "Kapal Van Der Wijck", penulis: "Buya Hamka", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/img067.jpg", sinopsis: "Kisah cinta terhalang perbedaan status sosial.", rating: 4.8, tahun: 1938, penerbit: "Balai Pustaka" },
  { judul: "Layangan Putus", penulis: "Mommy ASF", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Layangan-Putus--1-.jpg", sinopsis: "Kisah rumah tangga hancur karena perselingkuhan.", rating: 4.2, tahun: 2020, penerbit: "Loveable" },
  { judul: "Home Sweet Loan", penulis: "Almira Bastari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Home-Sweet-Loan.jpg", sinopsis: "Kisah anak muda ingin punya rumah sendiri.", rating: 4.4, tahun: 2022, penerbit: "Gramedia" },
  { judul: "Heartbreak Motel", penulis: "Ika Natassa", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Heartbreak-Motel.jpg", sinopsis: "Kisah patah hati dan menemukan jati diri.", rating: 4.5, tahun: 2022, penerbit: "Gramedia" },
  { judul: "Ronggeng Dukuh Paruk", penulis: "Ahmad Tohari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/01/9789792201963_Ronggeng-Dukuh-Paruk.jpg", sinopsis: "Kisah seorang penari ronggeng di desa terpencil.", rating: 4.6, tahun: 1982, penerbit: "Gramedia" },
  { judul: "Cantik Itu Luka", penulis: "Eka Kurniawan", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/1--29-.jpg", sinopsis: "Kisah magis tentang kecantikan dan penderitaan.", rating: 4.7, tahun: 2002, penerbit: "Gramedia" },
  { judul: "Perempuan yang Menangis Kepada Bulan Hitam", penulis: "Dian Purnomo", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786020648453_Perempuan-yang-Menangis-Kepada-Bulan-Hitam-1.jpg", sinopsis: "Perjuangan perempuan melawan budaya patriarki.", rating: 4.3, tahun: 2019, penerbit: "Gramedia" },
  { judul: "Kekasih Musim Gugur", penulis: "Laksmi Pamunjtak", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786020642703_Cover_Kekasih_Musim_Gugur-1.jpg", sinopsis: "Kisah cinta di musim gugur yang penuh makna.", rating: 4.4, tahun: 2018, penerbit: "Gramedia" },
  { judul: "Rapijali Mencari", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/9786022917724.jpeg", sinopsis: "Perjalanan mencari jati diri dan cinta.", rating: 4.8, tahun: 2018, penerbit: "Gramedia" },
  { judul: "Rapijali 2 Menjadi", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/sdas.jpg", sinopsis: "Lanjutan perjalanan menjadi versi terbaik.", rating: 4.8, tahun: 2019, penerbit: "Gramedia" },
  { judul: "Rapijali 3 Kembali", penulis: "Dee Lestari", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/Cover_Depan_Rapijali_3-1.jpeg", sinopsis: "Puncak perjalanan trilogy Rapijali.", rating: 4.9, tahun: 2020, penerbit: "Gramedia" },
  { judul: "Wingit", penulis: "Sara Wijayanto", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/03/9786230021831_cover_wingit_FINALE_FRONT.jpg", sinopsis: "Kisah misteri dan horor yang mencekam.", rating: 4.3, tahun: 2021, penerbit: "Gramedia" },
  { judul: "Si Putih", penulis: "Tere Liye", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/07/Si_Putih_cov-min.jpg", sinopsis: "Kisah seekor gajah putih yang istimewa.", rating: 4.7, tahun: 2020, penerbit: "Sabak Grip" },
  { judul: "Dikta dan Hukum", penulis: "Dhia'an Farah", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2021/12/dikta_dan_hukum.jpg", sinopsis: "Kisah cinta mahasiswa hukum yang penuh konflik.", rating: 4.5, tahun: 2021, penerbit: "Loveable" },
  { judul: "Kita Pergi Hari Ini", penulis: "Ziggy Zezsyazeoviennazabrizkie", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Kita-Pergi-Hari-Ini.jpg", sinopsis: "Perjalanan penuh makna dan kejutan.", rating: 4.4, tahun: 2021, penerbit: "Gramedia" },
  { judul: "Cerita-cerita Bahagia Hampir Seluruhnya", penulis: "Norman Erikson Pasaribu", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2022/06/Cerita-cerita-Bahagia-Hampir-Seluruhnya.jpg", sinopsis: "Kumpulan cerita pendek tentang kebahagiaan.", rating: 4.3, tahun: 2020, penerbit: "Gramedia" },
  { judul: "Jakarta Sebelum Pagi", penulis: "Ziggy Zezsyazeoviennazabrizkie", tersedia: true, gambar: "https://www.gramedia.com/blog/content/images/2025/02/Jakarta-Sebelum-Pagi.png", sinopsis: "Kisah tentang Jakarta di malam hari.", rating: 4.5, tahun: 2024, penerbit: "Gramedia" }
];

let komentarBuku = {};
let dataPengunjung = [];

function getJamSekarang() {
  let now = new Date();
  let jam = now.getHours();
  let menit = now.getMinutes();
  let detik = now.getSeconds();
  
  let jamStr = jam < 10 ? '0' + jam : jam;
  let menitStr = menit < 10 ? '0' + menit : menit;
  let detikStr = detik < 10 ? '0' + detik : detik;
  
  return jamStr + ':' + menitStr + ':' + detikStr;
}

function getWaktuLengkap() {
  let now = new Date();
  let tanggal = now.getDate();
  let bulan = now.getMonth() + 1;
  let tahun = now.getFullYear();
  let jam = now.getHours();
  let menit = now.getMinutes();
  let detik = now.getSeconds();
  
  let tanggalStr = tanggal < 10 ? '0' + tanggal : tanggal;
  let bulanStr = bulan < 10 ? '0' + bulan : bulan;
  let jamStr = jam < 10 ? '0' + jam : jam;
  let menitStr = menit < 10 ? '0' + menit : menit;
  let detikStr = detik < 10 ? '0' + detik : detik;
  
  return tanggalStr + '/' + bulanStr + '/' + tahun + ' ' + jamStr + ':' + menitStr + ':' + detikStr;
}

function hitungLamaKunjungan(jamMasuk, jamKeluar) {
  let inJam = parseInt(jamMasuk.split(':')[0]);
  let inMenit = parseInt(jamMasuk.split(':')[1]);
  
  let outJam = parseInt(jamKeluar.split(':')[0]);
  let outMenit = parseInt(jamKeluar.split(':')[1]);
  
  let inTotalMenit = (inJam * 60) + inMenit;
  let outTotalMenit = (outJam * 60) + outMenit;
  
  let selisihMenit = outTotalMenit - inTotalMenit;
  
  if (selisihMenit < 0) {
    selisihMenit = selisihMenit + (24 * 60);
  }
  
  if (selisihMenit === 0) {
    return "1 menit";
  }
  
  let jam = Math.floor(selisihMenit / 60);
  let menit = selisihMenit % 60;
  
  if (jam > 0 && menit > 0) {
    return jam + " jam " + menit + " menit";
  } else if (jam > 0 && menit === 0) {
    return jam + " jam";
  } else if (jam === 0 && menit > 0) {
    return menit + " menit";
  } else {
    return "1 menit";
  }
}

function inputData() {
  let namaRaw = document.getElementById('nama').value;
  let umur = document.getElementById('umur').value;
  let alamat = document.getElementById('alamat').value;
  let status = document.getElementById('status').value;
  let tujuan = document.getElementById('tujuan').value;

  if (namaRaw === "" || umur === "" || alamat === "" || status === "") {
    alert("Harap isi semua data terlebih dahulu");
    return;
  }

  let nama = namaRaw.toUpperCase(); 
  let idUnik = "ID-" + Math.floor(Math.random() * 10000); 
  
  let jamMasuk = getJamSekarang();
  let waktuLengkap = getWaktuLengkap();

  let pengunjung = {
    id: idUnik,
    nama: nama,
    umur: umur,
    alamat: alamat,
    status: status,
    tujuan: tujuan,
    jamMasuk: jamMasuk,
    waktuMasuk: waktuLengkap,
    jamKeluar: null,
    waktuKeluar: null,
    lamaKunjungan: null,
    sudahKeluar: false
  };

  dataPengunjung.push(pengunjung);
  tampilkanDataPengunjung()

   alert("Check-in berhasil. Nama: " + nama + " Waktu masuk: " + jamMasuk + " Selamat membaca di Perpustakaan Wikrama");

}

function checkoutPengunjung(id) {
  let pengunjung = dataPengunjung.find(item => item.id === id);
  if (!pengunjung) return;
  if (pengunjung.sudahKeluar) {
    alert(pengunjung.nama + " sudah melakukan check-out sebelumnya");
    return;
  }

  let jamKeluar = getJamSekarang();
  let waktuKeluar = getWaktuLengkap();
  let lama = hitungLamaKunjungan(pengunjung.jamMasuk, jamKeluar);

  pengunjung.jamKeluar = jamKeluar;
  pengunjung.waktuKeluar = waktuKeluar;
  pengunjung.lamaKunjungan = lama;
  pengunjung.sudahKeluar = true;

  tampilkanDataPengunjung();

  alert("Check-out berhasil. Nama: " + pengunjung.nama + " Waktu keluar: " + jamKeluar + " Lama kunjungan: " + lama + " Terima kasih sudah berkunjung");
}

function tampilkanDataPengunjung() {
  let container = document.getElementById('tempatHasilData');
  if (!container) return;

  if (dataPengunjung.length === 0) {
    container.innerHTML = '<p style="text-align:center; padding:25px; color:#6f8fae;">Belum ada data pengunjung hari ini</p>';
    return;
  }

  let html = '';
  for (let i = 0; i < dataPengunjung.length; i++) {
    let p = dataPengunjung[i];
    let statusKehadiran = p.sudahKeluar ? '<span style="background:#fadbd8; color:#b91c1c; padding:4px 10px; border-radius:30px; font-size:11px; font-weight:bold;">Sudah Pulang</span>' : '<span style="background:#dcfce7; color:#15803d; padding:4px 10px; border-radius:30px; font-size:11px; font-weight:bold;">Masih di Perpus</span>';
    
    let infoKeluar = '';
    if (p.sudahKeluar) {
      infoKeluar = '<p><strong>Check-out:</strong> ' + p.jamKeluar + '</p><div style="margin-top:8px; padding:8px; background:#f2f6fa; border-radius:12px;"><strong>Lama Kunjungan:</strong> ' + p.lamaKunjungan + '</div>';
    } else {
      infoKeluar = '<div style="margin-top:8px; padding:8px; background:#f2f6fa; border-radius:12px;"><strong>Status:</strong> Masih berkunjung</div>';
    }

    html = html + '<div class="cardPengunjung">';
    html = html + '<div class="bagianAtasCard">' + p.nama + '</div>';
    html = html + '<div class="bagianTengahCard">';
    html = html + '<p><strong>Umur:</strong> ' + p.umur + ' tahun</p>';
    html = html + '<p><strong>Alamat:</strong> ' + p.alamat + '</p>';
    html = html + '<p><strong>Status:</strong> ' + p.status + '</p>';
    html = html + '<p><strong>Tujuan:</strong> ' + p.tujuan + '</p>';
    html = html + '<hr style="margin:10px 0; border-color:#e2ecf5;">';
    html = html + '<p><strong>Check-in:</strong> ' + p.jamMasuk + '</p>';
    html = html + infoKeluar;
    html = html + '<hr style="margin:10px 0; border-color:#e2ecf5;">';
    html = html + '<p><strong>Status:</strong> ' + statusKehadiran + '</p>';
    html = html + '</div>';
    html = html + '<div class="bagianAksiCard">';
    
    if (!p.sudahKeluar) {
      html = html + `<button class="btnKembalikan" onclick="checkoutPengunjung('${p.id}')">Check-out</button>`;
    }

    html = html + `<button class="btnUbah" onclick="editData('${p.id}')">Edit</button>`;
    html = html + `<button class="btnHapus" onclick="hapusData('${p.id}')">Hapus</button>`;
    html = html + '</div>';
    html = html + '</div>';
  }
  container.innerHTML = html;
}

function bersihkanForm() {
  const fields = ['nama', 'umur', 'alamat', 'status', 'tujuan'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === 'tujuan') {
        el.value = 'Berkunjung';
      } else {
        el.value = '';
      }
    }
  });
}

function bersihkanSemua() {
  bersihkanForm();
  alert('Data berhasil dibersihkan!');
}


function hapusData(id) {
  let pengunjung = dataPengunjung.find(item => item.id === id);
  if (confirm('Yakin ingin menghapus data ' + (pengunjung ? pengunjung.nama : 'pengunjung') + '?')) {
    dataPengunjung = dataPengunjung.filter(item => item.id !== id);
    tampilkanDataPengunjung();
    alert("Data berhasil dihapus");
  }
}

function editData(id) {
  let pengunjung = dataPengunjung.find(item => item.id === id);
  if (pengunjung) {
    if (pengunjung.sudahKeluar) {
      alert("Tidak bisa edit data yang sudah check-out");
      return;
    }
    let namaField = document.getElementById('nama');
    let umurField = document.getElementById('umur');
    let alamatField = document.getElementById('alamat');
    let statusField = document.getElementById('status');
    let tujuanField = document.getElementById('tujuan');
    if (namaField) namaField.value = pengunjung.nama;
    if (umurField) umurField.value = pengunjung.umur;
    if (alamatField) alamatField.value = pengunjung.alamat;
    if (statusField) statusField.value = pengunjung.status;
    if (tujuanField) tujuanField.value = pengunjung.tujuan;
    hapusData(id);
    alert("Silakan lengkapi data baru untuk " + pengunjung.nama + ", lalu klik Simpan Data");
  }
}

function cariBuku() {
  let keyword = document.getElementById('inputCari').value.toLowerCase();
  let hasilContainer = document.getElementById('tempatHasilCari');
  if (!hasilContainer) return;

  if (keyword === "") {
    hasilContainer.innerHTML = '<p style="text-align:center; padding:25px; color:#6f8fae;">Yuk cari buku favoritmu</p>';
    return;
  }

  let hasil = dataBuku.filter(buku => buku.judul.toLowerCase().includes(keyword) || buku.penulis.toLowerCase().includes(keyword));

  if (hasil.length === 0) {
    hasilContainer.innerHTML = '<p style="text-align:center; padding:25px; color:#b91c1c;">Maaf, buku tidak ditemukan. Coba kata kunci lain</p>';
    return;
  }

  let html = '';
  for (let i = 0; i < hasil.length; i++) {
    let statusLabel = hasil[i].tersedia ? '<span class="hijau">Tersedia</span>' : '<span class="merah">Tidak Tersedia</span>';
    html = html + '<div class="itemBuku" onclick="window.location.href=\'detailbuku.html?judul=' + encodeURIComponent(hasil[i].judul) + '\'">';
    html = html + '<img src="' + hasil[i].gambar + '" alt="' + hasil[i].judul + '" width="160" height="230" onerror="this.src=\'https://placehold.co/160x230?text=No+Image\'">';
    html = html + '<p><b>' + hasil[i].judul + '</b><br><small>' + hasil[i].penulis + '</small></p>';
    html = html + statusLabel;
    html = html + '<div style="margin-top:6px; color:#e8a735;">Rating: ' + hasil[i].rating + '</div>';
    html = html + '</div>';
  }
  hasilContainer.innerHTML = html;
}

function kirimSaran() {
  let nama = document.getElementById('namaSaran').value;
  let pesan = document.getElementById('pesan').value;
  let output = document.getElementById('tempatOutput');

  if (nama === "" || pesan === "") {
    alert("Harap isi nama dan pesan saran");
    return;
  }

  let saranBaru = document.createElement('div');
  saranBaru.style.background = "#fefcf8";
  saranBaru.style.padding = "15px";
  saranBaru.style.borderRadius = "14px";
  saranBaru.style.borderLeft = "5px solid #2961a0";
  saranBaru.style.marginBottom = "12px";
  saranBaru.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)";
  saranBaru.innerHTML = '<strong>' + nama + '</strong><p style="margin-top:8px;">' + pesan + '</p><small style="color:#6f8fae;">' + new Date().toLocaleString('id-ID') + '</small>';

  if (output) {
    output.prepend(saranBaru);
  }

  document.getElementById('namaSaran').value = '';
  document.getElementById('pesan').value = '';

  alert("Terima kasih atas saran Anda");
}

document.addEventListener('DOMContentLoaded', function() {
  let inputCari = document.getElementById('inputCari');
  if (inputCari) {
    inputCari.addEventListener('input', cariBuku);
  }

  let tombolKirim = document.querySelector('.tombolKirim');
  if (tombolKirim) {
    tombolKirim.onclick = kirimSaran;
  }

  let tombolSimpan = document.querySelector('.btnSimpan');
  if (tombolSimpan) {
    tombolSimpan.onclick = inputData;
  }

  let tombolBersih = document.querySelector('.btnBersih');
  if (tombolBersih) {
   tombolBersih.onclick = bersihkanSemua;
  }

  tampilkanDataPengunjung();

  let hasilContainer = document.getElementById('tempatHasilCari');
  if (hasilContainer && document.getElementById('inputCari').value === "") {
    hasilContainer.innerHTML = '<p style="text-align:center; padding:25px; color:#6f8fae;">Yuk cari buku favoritmu</p>';
  }
});