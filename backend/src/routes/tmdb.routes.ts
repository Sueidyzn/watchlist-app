import { Router, type Request } from "express";
import {
  getFromTmdb,
  TmdbError,
} from "../services/tmdb.services.js";

export const tmdbRouter = Router();

class ValidationError extends Error {}

type QueryRule = (value: string) => boolean;

const positiveInteger: QueryRule = (value) =>
  /^[1-9]\d*$/.test(value) &&
  Number.isSafeInteger(Number(value));

const pageRule: QueryRule = (value) =>
  positiveInteger(value) && Number(value) <= 500;

const genreRule: QueryRule = (value) =>
  /^[1-9]\d*(?:[,|][1-9]\d*)*$/.test(value);

const sortValues = new Set([
  "popularity.asc",
  "popularity.desc",
  "vote_average.asc",
  "vote_average.desc",
  "vote_count.asc",
  "vote_count.desc",
  "primary_release_date.asc",
  "primary_release_date.desc",
  "revenue.asc",
  "revenue.desc",
  "original_title.asc",
  "original_title.desc",
]);

const paginatedRules: Record<string, QueryRule> = {
  page: pageRule,
};

const searchRules: Record<string, QueryRule> = {
  ...paginatedRules,
  query: (value) => value.trim().length > 0 && value.length <= 200,
  include_adult: (value) => value === "false",
};

const discoverRules: Record<string, QueryRule> = {
  ...paginatedRules,
  include_adult: (value) => value === "false",
  sort_by: (value) => sortValues.has(value),
  with_genres: genreRule,
  primary_release_year: (value) =>
    /^\d{4}$/.test(value) &&
    Number(value) >= 1870 &&
    Number(value) <= 2100,
  "vote_average.gte": (value) =>
    /^(?:\d|10)(?:\.\d+)?$/.test(value) &&
    Number(value) <= 10,
  "vote_count.gte": (value) =>
    /^\d+$/.test(value) &&
    Number.isSafeInteger(Number(value)) &&
    Number(value) <= 1_000_000,
};

function readQuery(
  req: Request,
  rules: Record<string, QueryRule>,
): Record<string, string> {
  const params: Record<string, string> = {};

  for (const [key, rawValue] of Object.entries(req.query)) {
    const rule = rules[key];

    if (
      !rule ||
      typeof rawValue !== "string" ||
      rawValue.length > 200 ||
      !rule(rawValue)
    ) {
      throw new ValidationError("Parâmetros de consulta inválidos.");
    }

    params[key] = rawValue.trim();
  }

  return params;
}

function readId(req: Request): string {
  const id = req.params.id;

  if (typeof id !== "string" || !positiveInteger(id)) {
    throw new ValidationError("ID inválido.");
  }

  return id;
}

function addRoute(
  route: string,
  target: string | ((req: Request) => string),
  rules: Record<string, QueryRule> = {},
  defaults: Record<string, string> = {},
  required: string[] = [],
) {
  tmdbRouter.get(route, async (req, res) => {
    try {
      const params = {
        ...defaults,
        ...readQuery(req, rules),
      };

      for (const key of required) {
        if (!params[key]) {
          throw new ValidationError("Parâmetro obrigatório ausente.");
        }
      }

      const path = typeof target === "string" ? target : target(req);
      const data = await getFromTmdb(path, params);

      res.json(data);
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({ error: error.message });
        return;
      }

      if (error instanceof TmdbError) {
        res.status(error.status).json({ error: error.message });
        return;
      }

      // Não devolvemos o objeto de erro nem detalhes internos.
      res.status(500).json({ error: "Erro interno do servidor." });
    }
  });
}

// Listagens de filmes
for (const category of [
  "popular",
  "top_rated",
  "now_playing",
  "upcoming",
]) {
  addRoute(
    `/movie/${category}`,
    `/movie/${category}`,
    paginatedRules,
  );
}

// Descoberta e pesquisa
addRoute(
  "/discover/movie",
  "/discover/movie",
  discoverRules,
  {
    include_adult: "false",
    sort_by: "popularity.desc",
  },
);

addRoute(
  "/search/movie",
  "/search/movie",
  searchRules,
  { include_adult: "false" },
  ["query"],
);

// Tendências
addRoute("/trending/movie/:period", (req) => {
  const period = req.params.period;

  if (period !== "day" && period !== "week") {
    throw new ValidationError("Período deve ser day ou week.");
  }

  return `/trending/movie/${period}`;
});

// Informações relacionadas a um filme
for (const suffix of ["recommendations", "similar"]) {
  addRoute(
    `/movie/:id/${suffix}`,
    (req) => `/movie/${readId(req)}/${suffix}`,
    paginatedRules,
  );
}

for (const suffix of ["credits", "watch/providers", "videos"]) {
  addRoute(
    `/movie/:id/${suffix}`,
    (req) => `/movie/${readId(req)}/${suffix}`,
  );
}

// Detalhes: depois das rotas estáticas de filmes
addRoute("/movie/:id", (req) => `/movie/${readId(req)}`);

// Gêneros
addRoute("/genre/movie/list", "/genre/movie/list");

// Séries
for (const category of ["popular", "top_rated"]) {
  addRoute(
    `/tv/${category}`,
    `/tv/${category}`,
    paginatedRules,
  );
}