const { Pool } = require("pg");
console.log("Loaded password:", process.env.DB_PASSWORD);
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 5432,
});

const testDbConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("PostgreSQL connected successfully.");
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.message);
  }
};

module.exports = {
  pool,
  testDbConnection,
};
