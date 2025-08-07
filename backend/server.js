const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Utilisation d'un pool de connexions  
const db = mysql.createPool({
  connectionLimit: 10,
  host: "localhost",
  user: "root",
  password: "",
  database: "contact"
});

app.get("/", (req, res) => {
  return res.json("From backend side");
});

app.get("/client", (req, res) => {
  const sql = "SELECT * FROM client";
  db.query(sql, (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    return res.json(data);
  });
});

app.post("/client", (req, res) => {
  const { prenom, nom, email, sujet, message } = req.body;
  const sql = "INSERT INTO client (prenom, nom, email, sujet, message) VALUES (?, ?, ?, ?, ?)";
  const values = [prenom, nom, email, sujet, message];

db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Erreur lors de l'insertion :", err);
      return res.status(500).json({ error: "Erreur serveur" });
    }
    return res.status(200).json({ message: "Message bien reçu !" });
  });
});

app.listen(8081, () => {
  console.log("listening on port 8081");
});
