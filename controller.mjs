import users from "./data.mjs";

const index = () => {
  console.log("\n===== DAFTAR USER =====");
  users.map(({ nama, umur, alamat, email }, i) => {
    console.log(`${i + 1}. Nama  : ${nama}`);
    console.log(`   Umur  : ${umur} tahun`);
    console.log(`   Alamat: ${alamat}`);
    console.log(`   Email : ${email}`);
    console.log("   ----------------------");
  });
  console.log(`Total data: ${users.length}`);
};

const store = (user) => {
  users.push(user);
  console.log(`\nData "${user.nama}" berhasil ditambahkan!`);
};

const destroy = (nama) => {
  const index = users.findIndex((u) => u.nama === nama);
  if (index !== -1) {
    users.splice(index, 1);
    console.log(`\nData "${nama}" berhasil dihapus!`);
  } else {
    console.log(`\nData "${nama}" tidak ditemukan!`);
  }
};

export { index, store, destroy };
