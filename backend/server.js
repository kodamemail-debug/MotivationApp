const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "motivasi_app"
});

db.connect((err) => {
  if (err) {
    console.error("Koneksi database gagal:", err);
    return;
  }

  console.log("Database berhasil terhubung!");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Terjadi kesalahan server"
      });
    }

    if (results.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Login Berhasil!"
      });
    }

    res.status(401).json({
      success: false,
      message: "Username atau password salah"
    });
  });
});

app.listen(3000, () => {
  console.log("Server berjalan di http://localhost:3000");
});