const express = require("express");
const router = express.Router();
const pool = require("../db/connection");

router.post("/login", async (req, res) => {
  const { login, senha } = req.body;

  const result = await pool.query(
    "SELECT * FROM usuarios WHERE login = $1 AND senha = $2",
    [login, senha]
  );

  if (result.rows.length > 0) {
    res.json({
      sucesso: true,
      usuario: result.rows[0],
    });
  } else {
    res.json({
      sucesso: false,
      mensagem: "Usuário ou senha inválidos",
    });
  }
});

module.exports = router;
