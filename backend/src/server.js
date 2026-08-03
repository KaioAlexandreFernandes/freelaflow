import cors from "cors";
import express from "express";

import database from "./config/database.js";
import clientRoutes from "./routes/clientRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());

app.get("/api/health", (request, response) => {
  return response.status(200).json({
    message: "API FreelaFlow funcionando!"
  });
});

app.get(
  "/api/health/database",
  async (request, response) => {
    try {
      const result = await database.query(
        "SELECT NOW() AS current_time"
      );

      return response.status(200).json({
        message: "Banco de dados conectado!",
        databaseTime: result.rows[0].current_time
      });
    } catch (error) {
      console.error(
        "Erro ao conectar com o banco:",
        error
      );

      return response.status(500).json({
        message:
          "Não foi possível conectar com o banco de dados."
      });
    }
  }
);

app.use("/api/clients", clientRoutes);

app.use("/api/projects", projectRoutes);

app.listen(PORT, () => {
  console.log(
    `Servidor executando em http://localhost:${PORT}`
  );
});