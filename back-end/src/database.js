const mysql = require("mysql2/promise");

const dbHost = process.env.DB_HOST?.trim();
const dbUser = process.env.DB_USER?.trim();
const dbName = process.env.DB_NAME?.trim();

if (!dbHost) {
  throw new Error("DB_HOST é obrigatório");
}
if (!dbUser) {
  throw new Error("DB_USER é obrigatório");
}
if (!dbName) {
  throw new Error("DB_NAME é obrigatório");
}

const dbPort =
  process.env.DB_PORT === undefined ? 3306 : Number(process.env.DB_PORT);

if (!Number.isInteger(dbPort) || dbPort < 1 || dbPort > 65535) {
  throw new Error("DB_PORT deve ser um inteiro entre 1 e 65535");
}

const pool = mysql.createPool({
  host: dbHost,
  port: dbPort,
  user: dbUser,
  password: process.env.DB_PASSWORD,
  database: dbName,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 20,
});

// O service de chamados ainda não usa este pool.
module.exports = pool;
