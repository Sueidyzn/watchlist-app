<script setup lang="ts">
import { computed } from 'vue';
import CardFilm from './CardFilm.vue';
import type { Movie } from '../types/movie.ts';
const props = withDefaults(
    defineProps<{
        title: string;
        movies: Movie[];
        limit?: number;
    }>(),
    {
        limit: Infinity
    });

    const list = computed(()=>{

        return props.movies?.slice(0, props.limit) ?? [];

    });
</script>

<template>
    <section class="section-card-container">
        <h2 class="section-card-title">  {{props.title}}   </h2>
        <div class="section-card">
            <CardFilm
            v-for="movie in list"
            :key="movie.id"
            :movie="movie"
            />
        </div>
    </section>
</template>

<style scoped>
.section-card-container {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    margin: 0 auto;
    align-items: flex-start;
    width: 100%;
    margin-top: 2rem;
}
.section-card-container .section-card-title{
    padding-left: 2rem;
    font-size: clamp(0.1rem, 2vw, 1.5rem);
}
.section-card {
    display: grid;
    grid-template-columns: repeat(8, minmax(0, 1fr));
    justify-items: center;
    width: 95%;
    margin: 0 auto;
    place-items: center;
    gap: clamp(.0rem, 3rem, .2rem);
}
</style>