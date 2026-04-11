
   let dataAbsensi = [];


 // Fungsi untuk menampilkan tanggal hari ini di header saat web dibuka
function tampilkanTanggalHeader() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('id-ID', options);
    document.getElementById('currentDate').innerText = today;
}


function tambahAbsen() {
    const namaInput = document.getElementById('namaSiswa');
    const status = document.getElementById('statusAbsensi').value;
   
    // Format tanggal: DD/MM/YYYY
    const d = new Date();
    const tanggalLengkap = d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    const jam = d.toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'});


    if (namaInput.value.trim() === "") {
        namaInput.style.borderColor = "#ef4444";
        return;
    }
    namaInput.style.borderColor = "rgba(255, 255, 255, 0.1)";


    // Simpan tanggal dan jam ke dalam objek
    const siswa = {
        id: Date.now(),
        nama: namaInput.value,
        status,
        tgl: tanggalLengkap,
        waktu: jam
    };
   
    dataAbsensi.unshift(siswa);
    namaInput.value = "";
    renderTabel();
    // Di dalam loop dataAbsensi.forEach:
const statusTeks = siswa.status.toLowerCase();

// Logika hitung yang lebih fleksibel
if (statusTeks.includes("hadir")) hadir++;
else if (statusTeks.includes("izin") || statusTeks.includes("sakit")) izin++;
else if (statusTeks.includes("alpa") || statusTeks.includes("tanpa")) alpa++;
}


function hapusData(id) {
    dataAbsensi = dataAbsensi.filter(item => item.id !== id);
    renderTabel();
}


function renderTabel() {
    const tbody = document.getElementById('listAbsensi');
    tbody.innerHTML = "";
   
    let hadir = 0, izin = 0, alpa = 0;


    dataAbsensi.forEach(siswa => {
       const row = tbody.insertRow();
        row.style.animation = "fadeIn 0.5s ease forwards";
        row.innerHTML = `
            <td>
                <div style="font-size: 0.85rem; font-weight: 600;">${siswa.tgl}</div>
                <div style="font-size: 0.75rem; color: var(--text-dim)">${siswa.waktu} WIB</div>
            </td>
            <td style="font-weight: 600">${siswa.nama}</td>
            <td><span class="badge badge-${siswa.status.toLowerCase()}">${siswa.status}</span></td>
            <td><button style="background:transparent; color:#ef4444; padding:5px; font-size:0.8rem" onclick="hapusData(${siswa.id})">Hapus</button></td>
        `;


        if(siswa.status === "Hadir") hadir++;
        if(siswa.status === "Izin") izin++;
        if(siswa.status === "Alpa") alpa++;
    });


    document.getElementById('countHadir').innerText = hadir;
    document.getElementById('countIzin').innerText = izin;
    document.getElementById('countAlpa').innerText = alpa;
}


// Jalankan fungsi tanggal header saat halaman dimuat
tampilkanTanggalHeader();

// 1. Deklarasikan URL Google Apps Script yang kamu dapatkan tadi
const scriptURL = 'https://script.google.com/macros/s/AKfycbwmPaN9wM5rdE8WHpaHpiD405pv2t9FMDNNtLImC5eeukHI6YXb1g5ePzrYOuNzcbMe/exec';

// 2. Cari elemen Form-nya
const form = document.querySelector('form'); 

// 3. Tambahkan fungsi saat tombol diklik
form.addEventListener('submit', e => {
  e.preventDefault(); // Supaya halaman tidak refresh saat diklik

  // Mengambil data dari apa yang diketik user di kotak input
  // Pastikan 'nama-siswa' dan 'status-absen' sesuai dengan ID/Name di HTML kamu
  const formData = new FormData(form);

  // 4. Perintah FETCH (Si Kurir)
  fetch(scriptURL, { 
    method: 'POST', 
    body: formData 
  })
  .then(response => {
     alert("Data Berhasil Terkirim ke Google Sheets!");
     // Di sini biasanya kode untuk mengosongkan form lagi
  })
  .catch(error => {
     console.error('Waduh, error!', error.message);
  });
});