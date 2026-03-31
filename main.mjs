import { index, store, destroy } from "./controller.mjs";

const main = () => {
  index();

  store({
    nama: "Agus Salim",
    umur: 30,
    alamat: "Jl. Veteran No. 11",
    email: "agus@email.com",
  });

  store({
    nama: "Nadia Putri",
    umur: 31,
    alamat: "Jl. Pahlawan No. 12",
    email: "nadia@email.com",
  });

  index();

  destroy("Lina Marlina");

  index();
};

main();
