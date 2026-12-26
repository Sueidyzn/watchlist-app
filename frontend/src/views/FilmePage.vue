<template>
    
    <FilmSection
        v-if="movie"
        :movie="movie"
    />

    <CardSection
        title="Filmes Similares"
        :movies="similarMovies"
        :limit="10"
    />
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute } from "vue-router";

import FilmSection from "../components/FilmSection.vue";
import CardSection from "../components/CardSection.vue";

import { movieService } from "../services/MovieServices";
import type { Movie } from "../types/movie";

const route = useRoute();

const movie = ref<Movie | null>(null);
const similarMovies = ref<Movie[]>([]);

watch(
    () => route.params.id,
    async (id) => {
        const movieId = Number(id);

        const [movieData, similarData] = await Promise.all([
            movieService.getMovie(movieId),
            movieService.getSimilar(movieId)
        ]);

        movie.value = movieData;
        similarMovies.value = similarData;
    },
    { immediate: true }
);
</script>