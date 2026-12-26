<script setup lang="ts">
import type { Movie } from '../types/movie';
import { useRouter } from 'vue-router';
const router = useRouter();
const props = defineProps<{movie:Movie}>();
const image = "https://image.tmdb.org/t/p/w500";
function openMovie(){
    router.push(`/filme/${props.movie.id}`);
}
</script>

<template>
    <div @click="openMovie" class="section-card-content">
        <img :src="image+movie.poster_path" :alt="movie.title" class="section-card-image" />  
        <div class="section-card-text">
            <h5>{{ movie.title }}</h5>
            <p>⭐ {{ movie.vote_average.toFixed(1) }}</p>
        </div>
    </div>
</template>

<style scoped>
.section-card-content {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 6px;
    aspect-ratio: 3/4;
    width: 100%;
    border: 2px solid transparent;
    border-radius: clamp(3px, 0.5vw, 12px);
    position: relative;
    overflow: hidden;
    transition: .2s;
}
.section-card-image {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    transition:.3s ease;
}
.section-card-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    position: absolute;
    text-align: center;
    width: 100%; height: 100%;
    transition: opacity .3s ease;
    gap: .5rem;
    bottom: 0;
    left: 0;
    opacity: 0;
    z-index: 1;
    color: #fff;
    background: radial-gradient(circle at bottom, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 60%);
}

.section-card-text h5 {
    font-size: 16px;
    line-height: 1;
    margin: 0;
    margin-left: .5rem;
}
.section-card-text p {
    color: #fff;
    font-size: 16px;
    line-height: 1;
    margin: 0;
    margin-left: .5rem;
    margin-bottom: .5rem;
}
.section-card-content:hover {
    cursor: pointer;
    border: 2px solid white;
    .section-card-text{
        display: none;
        opacity: 1;
    }
}

</style>