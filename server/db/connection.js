const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "espetinhocentral",
  password: "159357",
  port: 5432,
});

module.exports = pool;
