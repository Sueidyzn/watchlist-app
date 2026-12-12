<script setup lang="ts">

import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import FilmSection from "../components/FilmSection.vue";
import { movieService } from "../services/MovieServices.ts";


const route = useRoute();


const movie = ref();



onMounted(async()=>{

    const id = Number(route.params.id);

    movie.value = await movieService.getMovie(id);

});


</script>


<template>


<FilmSection

v-if="movie"

:movie="movie"

/>


</template>