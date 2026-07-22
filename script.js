function sapaSaya() {
  alert("Halo! Makasih udah mampir ke portfolio Andre!");
}

function gantiTema() {
  document.body.classList.toggle("light-mode");
}

function sambut() {
  let nama = document.getElementById("namaTamu").value;

  if (nama === "") {
    alert("Eh, nama kamu belum diisi nih!");
  } else {
    fetch("/kirim-pesan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama: nama, pesan: "Salam dari " + nama })
    })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      if (data.status === "berhasil") {
        document.getElementById("pesanBalas").innerText = "Halo " + nama + "! Pesanmu udah tersimpan 😄";
      } else {
        alert("Gagal nyimpen pesan!");
      }
    });
  }
}

let skills = ["Editing (konten)", "Ngoding", "Kerja sama tim"];

for (let i = 0; i < skills.length; i++) {
  let item = document.createElement("li");
  item.innerText = skills[i];
  document.getElementById("daftar-skill").appendChild(item);
}

window.addEventListener("scroll", function() {
  let navbar = document.querySelector("nav");
  
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "#58a6ff";
  } else {
    navbar.style.backgroundColor = "#161b22";
  }
});