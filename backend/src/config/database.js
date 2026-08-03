import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

const database = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

database.on("error", (error) => {
  console.error(
    "Erro inesperado na conexão com o banco:",
    error
  );
});

export default database;