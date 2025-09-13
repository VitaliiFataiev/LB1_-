import express from "express";
import bodyParser from "body-parser";
import mysql from "mysql2/promise";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

const db = await mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  user: process.env.DB_USER || "labuser",
  password: process.env.DB_PASSWORD || "labpass",
  database: process.env.DB_NAME || "sqli_lab",
  port: Number(process.env.DB_PORT || 3306),
  connectionLimit: 5
});

app.engine("html", (filePath, options, callback) => {
  import("ejs").then(ejs => {
    ejs.renderFile(filePath, options, {}, callback);
  });
});
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "html");

app.get("/", (req, res) => {
  res.render("index.html");
});

app.get("/login", (req, res) => {
  res.render("login.html", { message: null });
});

app.post("/login", async (req, res) => {
  const { username = "", password = "" } = req.body;
  const sql = `SELECT id, username FROM users WHERE username='${username}' AND password='${password}'`;

  try {
    const [rows] = await db.query(sql);
    if (rows.length > 0) {
      res.render("login.html", { message: `Welcome, ${rows[0].username}!` });
    } else {
      res.render("login.html", { message: "Access denied!" });
    }
  } catch (e) {
    res.render("login.html", { message: "DB error: " + e.message });
  }
});

app.get("/search", async (req, res) => {
  const q = req.query.q || "";
  const sql = `SELECT id, username AS result FROM users WHERE username=${q}`;

  try {
    const [rows] = await db.query(sql);
    res.render("search.html", { q, rows, sql, error: null });
  } catch (e) {
    res.render("search.html", { q, rows: [], sql, error: e.message });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`[+] SQLi Lab running on http://localhost:${port}`);
});