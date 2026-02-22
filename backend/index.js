const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const db = require("./db");
const bcrypt = require("bcrypt"); // Import baru
const jwt = require("jsonwebtoken"); // Import baru

const app = express();
const PORT = 5000;
const JWT_SECRET = "rahasia_negara_api_123"; // Ganti dengan text acak yang rumit

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Konfigurasi Multer (Upload)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ==========================================
//  AUTH ROUTES (LOGIN SYSTEM)
// ==========================================

// 1. REGISTER (Hanya jalankan sekali via Postman/Browser untuk bikin akun admin)
app.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    // Enkripsi password
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query("INSERT INTO users (username, password) VALUES (?, ?)", [
      username,
      hashedPassword,
    ]);
    res.json({ message: "Admin berhasil dibuat!" });
  } catch (error) {
    res.status(500).json({ message: "Gagal register", error: error.message });
  }
});

// 2. LOGIN (Cek Password & Beri Token)
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Cek user ada gak
    const [users] = await db.query("SELECT * FROM users WHERE username = ?", [
      username,
    ]);
    if (users.length === 0)
      return res.status(401).json({ message: "Username salah" });

    const user = users[0];

    // Cek password cocok gak
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Password salah" });

    // Bikin Token JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login sukses", token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: "Error server" });
  }
});

// ==========================================
//  PUBLIC ROUTES (Bisa diakses siapa saja)
// ==========================================

app.get("/projects", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM projects ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

app.get("/projects/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM projects WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0)
      return res.status(404).json({ message: "Not Found" });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

app.get("/profile", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM profile LIMIT 1");
    res.json(rows[0] || {});
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

app.get("/skills", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM skills ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Error" });
  }
});

// ==========================================
//  PROTECTED ROUTES (Butuh Token Admin)
// ==========================================

// Middleware: Pengecek Token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Format: "Bearer TOKEN_ASLI"

  if (!token)
    return res.status(403).json({ message: "Akses ditolak! Login dulu." });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Token tidak valid" });
    req.user = user;
    next(); // Lanjut ke fungsi berikutnya
  });
};

// --- PROJECTS (CRUD) ---
app.post("/projects", verifyToken, upload.single("image"), async (req, res) => {
  // ... (Isi sama kayak sebelumnya, cuma tambah verifyToken di atas)
  try {
    const { title, description, demo_link, repo_link, tech_stack } = req.body;
    const image_url = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : null;

    const sql = `INSERT INTO projects (title, description, image_url, demo_link, repo_link, tech_stack) VALUES (?, ?, ?, ?, ?, ?)`;
    await db.query(sql, [
      title,
      description,
      image_url,
      demo_link,
      repo_link,
      tech_stack,
    ]);
    res.json({ message: "Project saved" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put(
  "/projects/:id",
  verifyToken,
  upload.single("image"),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, demo_link, repo_link, tech_stack } = req.body;

      const [old] = await db.query(
        "SELECT image_url FROM projects WHERE id=?",
        [id]
      );
      let image_url = old[0].image_url;
      if (req.file)
        image_url = `http://localhost:5000/uploads/${req.file.filename}`;

      const sql = `UPDATE projects SET title=?, description=?, image_url=?, demo_link=?, repo_link=?, tech_stack=? WHERE id=?`;
      await db.query(sql, [
        title,
        description,
        image_url,
        demo_link,
        repo_link,
        tech_stack,
        id,
      ]);
      res.json({ message: "Updated" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

app.delete("/projects/:id", verifyToken, async (req, res) => {
  await db.query("DELETE FROM projects WHERE id=?", [req.params.id]);
  res.json({ message: "Deleted" });
});

// --- PROFILE (UPDATE) ---
app.post("/profile", verifyToken, upload.single("image"), async (req, res) => {
  // ... (Isi sama, tambah verifyToken)
  try {
    const {
      full_name,
      role,
      bio,
      cv_link,
      instagram_link,
      github_link,
      linkedin_link,
    } = req.body;
    const [existing] = await db.query("SELECT * FROM profile LIMIT 1");
    let hero_image = existing.length > 0 ? existing[0].hero_image : null;
    if (req.file)
      hero_image = `http://localhost:5000/uploads/${req.file.filename}`;

    if (existing.length === 0) {
      await db.query(
        "INSERT INTO profile (full_name, role, bio, hero_image, cv_link, instagram_link, github_link, linkedin_link) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          full_name,
          role,
          bio,
          hero_image,
          cv_link,
          instagram_link,
          github_link,
          linkedin_link,
        ]
      );
    } else {
      await db.query(
        "UPDATE profile SET full_name=?, role=?, bio=?, hero_image=?, cv_link=?, instagram_link=?, github_link=?, linkedin_link=? WHERE id=?",
        [
          full_name,
          role,
          bio,
          hero_image,
          cv_link,
          instagram_link,
          github_link,
          linkedin_link,
          existing[0].id,
        ]
      );
    }
    res.json({ message: "Profile saved" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- SKILLS (ADD/DELETE) ---
// --- SKILLS (ADD/DELETE) ---
// Perubahan: Tambah 'upload.single('image')' dan logika simpan URL
app.post("/skills", verifyToken, upload.single("image"), async (req, res) => {
  try {
    const { name, category } = req.body;

    // Wajib upload gambar, kalau tidak error
    if (!req.file) {
      return res.status(400).json({ message: "Gambar icon wajib diupload!" });
    }

    const icon_url = `http://localhost:5000/uploads/${req.file.filename}`;

    const sql = "INSERT INTO skills (name, icon, category) VALUES (?, ?, ?)";
    await db.query(sql, [name, icon_url, category]);

    res.json({ message: "Skill added with image!" });
  } catch (error) {
    res.status(500).json({ message: "Gagal tambah skill" });
  }
});
app.delete("/skills/:id", verifyToken, async (req, res) => {
  await db.query("DELETE FROM skills WHERE id=?", [req.params.id]);
  res.json({ message: "Skill deleted" });
});

// ==========================================
//  CONTACT / MESSAGES ROUTES
// ==========================================

// 1. KIRIM PESAN (PUBLIC - Siapa aja bisa akses)
app.post("/messages", async (req, res) => {
  try {
    const { name, email, project_type, message } = req.body;
    const sql =
      "INSERT INTO messages (name, email, project_type, message) VALUES (?, ?, ?, ?)";
    await db.query(sql, [name, email, project_type, message]);
    res.json({ message: "Pesan terkirim!" });
  } catch (error) {
    res.status(500).json({ message: "Gagal kirim pesan" });
  }
});

// 2. BACA PESAN (PROTECTED - Harus Login)
app.get("/messages", verifyToken, async (req, res) => {
  try {
    // Ambil pesan dari yang terbaru
    const [rows] = await db.query(
      "SELECT * FROM messages ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal ambil pesan" });
  }
});

// 3. HAPUS PESAN (PROTECTED - Harus Login)
app.delete("/messages/:id", verifyToken, async (req, res) => {
  try {
    await db.query("DELETE FROM messages WHERE id = ?", [req.params.id]);
    res.json({ message: "Pesan dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Gagal hapus pesan" });
  }
});

app.listen(PORT, () => console.log(`Server Secure jalan di ${PORT}`));
