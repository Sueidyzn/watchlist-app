
import { api } from "./api";
import type { Movie } from "../types/movie";

function filterMovies(movies: Movie[]) {
    return movies.filter(movie =>
        !movie.adult &&
        movie.poster_path &&
        movie.backdrop_path
    );
}

export const movieService = {

    // FILMES

    async getPopular(page = 1) {
        const { data } = await api.get("/movie/popular", {
            params: { page }
        });

        return filterMovies(data.results);
    },

    async getTopRated(page = 1) {
        const { data } = await api.get("/movie/top_rated", {
            params: { page }
        });

        return filterMovies(data.results);
    },

    async getNowPlaying(page = 1) {
        const { data } = await api.get("/movie/now_playing", {
            params: { page }
        });

        return filterMovies(data.results);
    },

    async getUpcoming(page = 1) {
        const { data } = await api.get("/movie/upcoming", {
            params: { page }
        });

        return filterMovies(data.results);
    },

    async discover(filters = {}, page = 1) {
        const { data } = await api.get("/discover/movie", {
            params: {
                page,
                include_adult: false,
                sort_by: "popularity.desc",
                ...filters
            }
        });

        return filterMovies(data.results);
    },

    // PESQUISA

    async search(query: string, page = 1) {
        const { data } = await api.get("/search/movie", {
            params: {
                query,
                page,
                include_adult: false
            }
        });

        return filterMovies(data.results);
    },

    // TENDÊNCIAS

    async getTrending(period: "day" | "week" = "week") {
        const { data } = await api.get(`/trending/movie/${period}`);

        return filterMovies(data.results);
    },

    // DETALHES

    async getMovie(id: number) {
        const { data } = await api.get(`/movie/${id}`);
        return data;
    },

    async getRecommendations(id: number, page = 1) {
        const { data } = await api.get(
            `/movie/${id}/recommendations`,
            { params: { page } }
        );

        return filterMovies(data.results);
    },

    async getSimilar(id: number, page = 1) {
        const { data } = await api.get(
            `/movie/${id}/similar`,
            { params: { page } }
        );

        return filterMovies(data.results);
    },

    async getCredits(id: number) {
        const { data } = await api.get(`/movie/${id}/credits`);
        return data;
    },

    async getProviders(id: number) {
        const { data } = await api.get(`/movie/${id}/watch/providers`);
        return data.results;
    },

    async getVideos(id: number) {
        const { data } = await api.get(`/movie/${id}/videos`);
        return data.results;
    },

    // GÊNEROS

    async getGenres() {
        const { data } = await api.get("/genre/movie/list");
        return data.genres;
    },

    async getByGenre(genreId: number, page = 1) {
        return this.discover({
            with_genres: genreId
        }, page);
    },

    // SÉRIES

    async getPopularTV(page = 1) {
        const { data } = await api.get("/tv/popular", {
            params: { page }
        });

        return data.results;
    },

    async getTopRatedTV(page = 1) {
        const { data } = await api.get("/tv/top_rated", {
            params: { page }
        });

        return data.results;
    }

};
