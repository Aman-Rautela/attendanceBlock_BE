import pkg from "pg";
const { Pool } = pkg;

console.log("DB USER AT POOL:", process.env.DB_USER);

console.log("DB CONFIG CHECK:", {
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
});

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

export default pool;
