const jamH  = document.getElementById('jam')
const hariH = document.getElementById('hari')
const bulanH = document.getElementById('bulan')
const tanggal = document.querySelectorAll('.day p')
let namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
let namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
let sekarang = new Date();
let tanggalS = sekarang.getDate()

function updateHari() {
  let hari = namaHari[sekarang.getDay()];

  hariH.textContent = hari;
}
  

function updateJam() {
  let jam = sekarang.getHours().toString().padStart(2, "0");
  let menit = sekarang.getMinutes().toString().padStart(2, "0");


  jamH.textContent = jam + ":" + menit
}

function updateBulan(){
    let bulan = namaBulan[sekarang.getMonth()]

    bulanH.textContent = bulan
}

tanggal.forEach(function(e){
    if(parseInt(e.textContent) === tanggalS){
        e.classList.add('now')
    }
})

console.log(Date())
setInterval(updateJam, 1000)
updateJam()
updateHari()
updateBulan()

