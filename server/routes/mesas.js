const express = require("express");
const router = express.Router();
const pool = require("../db/connection");

router.get("/mesas", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM mesas ORDER BY numero"
  );
  res.json(result.rows);
});

router.post("/mesas/:id/abrir", async (req, res) => {
  await pool.query(
    "UPDATE mesas SET status='ocupada' WHERE id=$1",
    [req.params.id]
  );
  res.json({ ok: true });
});

router.post("/mesas/:id/fechar", async (req, res) => {
  await pool.query(
    "UPDATE mesas SET status='livre' WHERE id=$1",
    [req.params.id]
  );
  res.json({ ok: true });
});

module.exports = router;
