require("dotenv").config();

const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({ success: true, message: "RDS Connected" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get("/api/students", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const { name, email, course } = req.body;
    const [result] = await db.query(
      "INSERT INTO students (name, email, course) VALUES (?, ?, ?)", [name, email, course]
    );
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, email, course } = req.body;

    const [result] = await db.query(
      "UPDATE students SET name=?, email=?, course=? WHERE id=?",
      [name, email, course, req.params.id]
    );

    res.json({ success: true, updated: result.affectedRows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.delete("/api/students/:id", async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM students WHERE id=?",
      [req.params.id]
    );

    res.json({ success: true, deleted: result.affectedRows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
