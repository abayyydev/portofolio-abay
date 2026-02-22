const bcrypt = require("bcrypt");
const db = require("./db");

// GANTI USERNAME DAN PASSWORD SESUAI KEINGINANMU
const USERNAME = "admin";
const PASSWORD = "admin123";

const create = async () => {
  const hash = await bcrypt.hash(PASSWORD, 10);
  try {
    await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [
      USERNAME,
      hash,
    ]);
    console.log(`SUKSES! Admin dibuat. User: ${USERNAME}, Pass: ${PASSWORD}`);
  } catch (e) {
    console.log("Gagal (Mungkin username sudah ada):", e.message);
  }
  process.exit();
};

create();
