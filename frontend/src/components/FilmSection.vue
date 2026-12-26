<script setup lang="ts">
import type { Movie } from "../types/movie.ts";
defineProps<{

movie:Movie

}>();
</script>

<template>
    <section class="film-section">
        <div class="film-section-content">
            <div class="film-card">
                <div class="section-card-content">
                    <img :src="'https://image.tmdb.org/t/p/w500'+ movie.poster_path" class="section-card-image" />  
                </div>
                <button type="button">Add to Watchlist</button>
            </div>

            <div class="film-inf">
                <h1 class="film-title">
                    {{movie.title}}
                </h1>

                <p>
                    {{movie.overview}}
                </p>

                <p>
                    ⭐ {{movie.vote_average}}
                </p>
            </div>
        </div>
        <div class="gradient"></div>
        <img class="film-video" :src="'https://image.tmdb.org/t/p/original' + movie.backdrop_path"></img>
    </section>
</template>

<style scoped>
.section-card-content {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    padding: 6px;
    aspect-ratio: 3/4;
    width: 100%; height: 100%;
    max-width: 30rem;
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
.film-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 88vh;
    max-height: 65rem;
    min-height: 51rem;
    position: relative;
    overflow: hidden;
}
.film-video {
    position: absolute;
    z-index: 0;
    width: 100%;
    height: 100%;
    object-position: center;
}

.gradient {
    position: absolute;
    z-index: 1;
    width: 100%; height: 100%;
    background-image: linear-gradient(to bottom, #00000052, #000000);
}
.film-section-content {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    padding: 1rem;
    width: 100%; height: 100%;
    max-width: 90%;
    padding-top: 5rem;
    z-index: 2;
    gap: 2rem;
}
.film-card {
    display: flex;
    flex-direction: column;
    justify-content: end;
    align-items: center;
    padding: 1rem;
    width: 30%; max-width: 40rem;
    height: 100%;
    padding-inline: 1rem;
    gap: 2rem;
}
.film-card button{
    padding: 1rem;
    border-radius: 2rem;
    width: 100%; max-width: 15rem;
    outline: auto;
    cursor: pointer;
    background: #ffffff0c;
    margin-bottom: 1rem;
}
.film-inf {
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: end;
    padding: 1rem;
    width: 70%;
    height: 100%;
    padding-inline: 1rem;
    gap: 1rem;
}
.film-inf h2{
    line-height: 1.5rem;
    font-size: 2rem;
}
.film-inf p{
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: justify;
}

.section-card-content{
    width: 90%;
    box-shadow: 0cap 0cap 1cap 0cap #000000b6;
    border-radius: 2rem;
    border: none;
}
.section-card-content:hover {
    cursor: pointer;
    border: transparent;
    .section-card-text{
        display: none;
        opacity: 1;
    }
    .section-card-image {
    }
}

</style>