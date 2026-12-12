<script setup lang="ts">
import { ref, onMounted } from "vue";
import CardSection from "../components/CardSection.vue";
import { movieService } from "../services/MovieServices.ts";
import type { Movie } from "../types/movie";

const popularMovies = ref<Movie[]>([]);
const searchMovies = ref<Movie[]>([]);

onMounted(async()=>{
    popularMovies.value = await movieService.search("mestre dos des");
});


onMounted(async()=>{
    popularMovies.value = await movieService.discover(20);  
});

</script>


<template>

    <CardSection
        title="Filmes Populares"
        :movies="popularMovies"
        :limit="40"
    />
    <CardSection
        title="Filmes Populares"
        :movies="searchMovies"
        :limit="1000"
    />

</template>