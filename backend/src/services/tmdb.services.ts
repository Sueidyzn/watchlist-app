import { env } from "../config/env.js";

const TMDB_BASE_URL = "https://api.themoviedb.org/3/";

export class TmdbError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "TmdbError";
  }
}

export async function getFromTmdb(
  path: string,
  params: Record<string, string> = {},
): Promise<unknown> {
  // Defesa adicional: somente caminhos internos definidos pela aplicação.
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("..")) {
    throw new TmdbError(500, "Caminho interno inválido.");
  }

  const url = new URL(path.slice(1), TMDB_BASE_URL);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  // Configurações controladas pelo servidor.
  url.searchParams.set("language", "pt-BR");
  url.searchParams.set("api_key", env.tmdbApiKey);

  let response: Response;

  try {
    response = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8_000),
      redirect: "error",
    });
  } catch {
    throw new TmdbError(
      502,
      "Não foi possível consultar o serviço de filmes.",
    );
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new TmdbError(404, "Recurso não encontrado.");
    }

    if (response.status === 429) {
      throw new TmdbError(
        503,
        "Serviço de filmes temporariamente indisponível.",
      );
    }

    // Não repassamos detalhes de autenticação ou erros internos do TMDB.
    throw new TmdbError(
      502,
      "O serviço de filmes não conseguiu atender à consulta.",
    );
  }

  try {
    return await response.json();
  } catch {
    throw new TmdbError(
      502,
      "O serviço de filmes retornou uma resposta inválida.",
    );
  }
}