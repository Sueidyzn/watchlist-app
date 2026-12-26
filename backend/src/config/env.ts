import "dotenv/config";

const port = Number(process.env.PORT ?? "3001");
const tmdbApiKey = process.env.TMDB_API_KEY?.trim();

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT deve ser uma porta válida.");
}

if (!tmdbApiKey) {
  throw new Error("TMDB_API_KEY não foi configurada.");
}

export const env = {
  port,
  tmdbApiKey,
};