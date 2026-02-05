const express = require("express");
const router = express.Router();
const pool = require("../db/connection");

router.get("/produtos", async (req, res) => {
  const result = await pool.query("SELECT * FROM produtos");
  res.json(result.rows);
});

router.post("/produtos", async (req, res) => {
  const { nome, preco, setor, estoque } = req.body;

  await pool.query(
    "INSERT INTO produtos (nome, preco, setor, estoque) VALUES ($1,$2,$3,$4)",
    [nome, preco, setor, estoque]
  );

  res.json({ ok: true });
});

module.exports = router;
