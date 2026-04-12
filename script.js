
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
        if(siswa.status === "Izin/Sakit") izin++;
        if(siswa.status === "Alpa/Tanpa Keterangan") alpa++;
    });


    document.getElementById('countHadir').innerText = hadir;
    document.getElementById('countIzin').innerText = izin;
    document.getElementById('countAlpa').innerText = alpa;
}



// Jalankan fungsi tanggal header saat halaman dimuat
tampilkanTanggalHeader();

const scriptURL = 'https://script.google.com/macros/s/AKfycbxgcDKNvjWWRSqrShKSODPRayy9DmWJMEO7D-g-N8iUr9vYNCX_vCpMlbWvnQxH535wzw/exec';
const btnSubmit = document.getElementById('btnSubmit');

btnSubmit.onclick = (e) => {
    e.preventDefault();

    const nama = document.getElementById('namaSiswa').value;
    const status = document.getElementById('statusAbsensi').value;

    if (nama.trim() === "") {
        document.getElementById('namaSiswa').style.borderColor = "#ef4444";
        return;
    }

    const data = {
        nama: nama,
        status: status,
        waktu: new Date().toLocaleString('id-ID')
    };

    // 1. Kirim ke Google Sheets
    fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(data),
    })
    .then(response => {
        alert("Data berhasil dicatat di Google Sheets Guru!");
    })
    .catch(error => console.error('Error!', error.message));

    // 2. Jalankan fungsi tambahAbsen untuk memunculkan di tabel bawah
    tambahAbsen(); 
};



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
            <td style="font-weight: 600;">${siswa.nama}</td>
            <td><span class="badge badge-${siswa.status.toLowerCase()}">${siswa.status}</span></td>
        `;

        if (siswa.status === "Hadir") hadir++;
        if (siswa.status === "Izin/Sakit") izin++;
        if (siswa.status === "Alpa/Tanpa Keterangan") alpa++;
    });

    document.getElementById('countHadir').innerText = hadir;
    document.getElementById('countIzin').innerText = izin;
    document.getElementById('countAlpa').innerText = alpa;
}


// Jalankan fungsi tanggal header saat halaman dimuat
tampilkanTanggalHeader();  