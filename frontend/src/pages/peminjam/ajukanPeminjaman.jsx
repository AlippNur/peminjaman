const ajukanPeminjaman = () => {
  const dataLama = JSON.parse(localStorage.getItem("peminjaman")) || [];

  const dataBaru = {
    id: Date.now(),
    namaPeminjam,
    alat,
    jumlah,
    tanggal,
    status: "menunggu" // ⬅️ PENTING
  };

  dataLama.push(dataBaru);
  localStorage.setItem("peminjaman", JSON.stringify(dataLama));

  alert("Peminjaman berhasil diajukan, menunggu persetujuan admin");
};
