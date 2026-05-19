const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Autókölcsönzés API működik" });
});

app.get("/kolcsonzesek", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        k.id AS kolcsonzes_szama,
        u.nev AS ugyfel,
        a.rendszam,
        a.automarka AS automarka,
        a.automodell,
        a.napi_dij,
        k.mettol,
        k.meddig
      FROM Kolcsonzes k
      JOIN Auto a ON k.auto_id = a.id
      JOIN Ugyfel u ON k.ugyfel_id = u.id
    `);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/autok", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Auto");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/autok/:rendszam", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Auto WHERE rendszam = ?", [
      req.params.rendszam,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Autó nem található" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/ugyfelek", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Ugyfel");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/ugyfelek/:nev", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Ugyfel WHERE nev = ?", [
      req.params.nev,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Ügyfél nem található" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/kolcsonzohelyek", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Kolcsonzo");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/kolcsonzohelyek/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Kolcsonzo WHERE id = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Telephely nem található" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/kolcsonzesek/ugyfel/:ugyfel_neve", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        k.id AS kolcsonzes_szama,
        u.nev AS ugyfel,
        a.rendszam,
        a.automarka AS automarka,
        a.automodell,
        a.napi_dij,
        k.mettol,
        k.meddig
      FROM Kolcsonzes k
      JOIN Auto a ON k.auto_id = a.id
      JOIN Ugyfel u ON k.ugyfel_id = u.id
      WHERE u.nev = ?
    `,
      [req.params.ugyfel_neve],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Az ügyfélnek nincs kölcsönzése" });
    }

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.get("/kolcsonzesek/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT 
        k.id AS kolcsonzes_szama,
        u.nev AS ugyfel,
        a.rendszam,
        a.automarka AS automarka,
        a.automodell,
        a.napi_dij,
        k.mettol,
        k.meddig
      FROM Kolcsonzes k
      JOIN Auto a ON k.auto_id = a.id
      JOIN Ugyfel u ON k.ugyfel_id = u.id
      WHERE k.id = ?
    `,
      [req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Kölcsönzés nem található" });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.post("/kolcsonzesek", async (req, res) => {
  try {
    const { auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig } = req.body;

    if (!auto_id || !kolcsonzo_id || !ugyfel_id || !mettol || !meddig) {
      return res.status(400).json({ error: "Hiányzó vagy érvénytelen adatok" });
    }

    const [result] = await db.query(
      `INSERT INTO Kolcsonzes 
      (auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig)
      VALUES (?, ?, ?, ?, ?)`,
      [auto_id, kolcsonzo_id, ugyfel_id, mettol, meddig],
    );

    res.status(201).json({
      message: "Új kölcsönzés hozzáadva",
      insertedId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: "Szerverhiba", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Szerver fut: http://localhost:${PORT}`);
});
