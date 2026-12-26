import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";
import { tmdbRouter } from "./routes/tmdb.routes.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use(
  "/api",
  rateLimit({
    windowMs: 60_000,
    limit: 60,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      error: "Muitas requisições. Tente novamente em instantes.",
    },
  }),
);

app.use("/api", tmdbRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Endpoint não encontrado." });
});

const host = process.env.HOST ?? "127.0.0.1";

const server = app.listen(env.port, host, () => {
  console.log(`Backend disponível na porta ${env.port}.`);
});

process.on("SIGTERM", () => {
  server.close();
});