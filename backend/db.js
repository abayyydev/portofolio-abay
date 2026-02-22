// backend/db.js
const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root", // Default XAMPP user
  password: "", // Default XAMPP password (kosong)
  database: "db_portfolio_project",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = db.promise(); // Kita pakai promise biar bisa async/await
