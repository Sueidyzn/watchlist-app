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

    async getPopular() {
        const { data } = await api.get("/movie/popular");

        return filterMovies(data.results);
    },

    async discover(page = 1) {
        const { data } = await api.get("/discover/movie", {
            params: {
                page,
                include_adult: true,
                sort_by: "popularity.desc"
            }
        });

        return data.results;
    },

    async getTopRated() {
        const { data } = await api.get("/movie/top_rated");

        return filterMovies(data.results);
    },

    async getNowPlaying() {
        const { data } = await api.get("/movie/now_playing");

        return filterMovies(data.results);
    },

    async getUpcoming() {
        const { data } = await api.get("/movie/upcoming");

        return filterMovies(data.results);
    },

    async getMovie(id: number) {
        const { data } = await api.get(`/movie/${id}`);

        return data;
    },

    async getRecommendations(id: number) {
        const { data } = await api.get(`/movie/${id}/recommendations`);

        return filterMovies(data.results);
    },

    async getProviders(id: number) {
        const { data } = await api.get(`/movie/${id}/watch/providers`);

        return data.results;
    },

    async getVideos(id: number) {
        const { data } = await api.get(`/movie/${id}/videos`);

        return data.results;
    },

    async search(query: string) {
        const { data } = await api.get("/search/movie", {
            params: {
                query,
                include_adult: false
            }
        });

        return filterMovies(data.results);
    }

};