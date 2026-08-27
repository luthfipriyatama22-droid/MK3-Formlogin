function cekLogin() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    alert("Username dan password wajib diisi!");
  } else {
    alert("Data login sudah lengkap!");
  }
}

function cekRegister() {
  let namaLengkap = document.getElementById("nama_lengkap").value.trim();
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let konfirmasiPassword = document.getElementById("konfirmasi_password").value.trim();
  let kelas = document.getElementById("kelas").value;
  let persetujuan = document.getElementById("persetujuan").checked;
  let jenisKelamin = document.querySelector('input[name="jenis_kelamin"]:checked');

  if (namaLengkap === "" || username === "" || email === "" || password === "") {
    alert("Data penting harus diisi!");
    return;
  }

  if (!jenisKelamin) {
    alert("Silakan pilih jenis kelamin!");
    return;
  }

  if (kelas === "") {
    alert("Silakan pilih kelas!");
    return;
  }

  if (password.length < 8) {
    alert("Password minimal 8 karakter!");
    return;
  }

  if (password !== konfirmasiPassword) {
    alert("Password dan konfirmasi password tidak sama!");
    return;
  }

  if (!persetujuan) {
    alert("Kamu harus menyetujui syarat dan ketentuan terlebih dahulu!");
    return;
  }

  alert("Data registrasi valid! Pendaftaran berhasil.");
}

function tampilkanPesan() {
  alert("Selamat belajar JavaScript!");
}

let nilai = 75;

if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Belum Lulus");
}

function cekKelulusan(nilai) {
  if (nilai >= 75) {
    console.log("Lulus");
    return "Lulus";
  } else {
    console.log("Belum Lulus");
    return "Belum Lulus";
  }
}