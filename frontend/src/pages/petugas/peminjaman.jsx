const setujuiPeminjaman = (id) => {
  const data = JSON.parse(localStorage.getItem("peminjaman")) || [];

  const updateData = data.map((item) =>
    item.id === id
      ? { ...item, status: "Disetujui Petugas" }
      : item
  );

  localStorage.setItem("peminjaman", JSON.stringify(updateData));
  setPeminjaman(updateData); // update state
};
