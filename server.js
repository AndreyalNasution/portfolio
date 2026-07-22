const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());
app.use(express.static("."));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "portofolio_db"
});

db.connect(function(err) {
  if (err) {
    console.log("Gagal konek database:", err);
  } else {
    console.log("Database terkonek!");
  }
});

app.get("/", function(req, res) {
  res.sendFile(__dirname + "/index.html");
});

app.post("/kirim-pesan", function(req, res) {
  let nama = req.body.nama;
  let pesan = req.body.pesan;

  db.query("INSERT INTO pesan (nama, pesan) VALUES (?, ?)", [nama, pesan], function(err) {
    if (err) {
      res.json({ status: "gagal" });
    } else {
      res.json({ status: "berhasil" });
    }
  });
});

app.get("/lihat-pesan", function(req, res) {
  db.query("SELECT * FROM pesan ORDER BY waktu DESC", function(err, hasil) {
    if (err) {
      res.json({ status: "gagal" });
    } else {
      res.json(hasil);
    }
  });
});

app.listen(3000, function() {
  console.log("Server jalan di http://localhost:3000");
});