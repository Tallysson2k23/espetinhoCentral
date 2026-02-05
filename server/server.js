const express = require("express");
const cors = require("cors");
const pool = require("./db/connection");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send("Espetinho Central rodando!!");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

const authRoutes = require("./routes/auth");
app.use(authRoutes);

const mesasRoutes = require("./routes/mesas");
app.use(mesasRoutes);

const produtosRoutes = require("./routes/produtos");
app.use(produtosRoutes);
