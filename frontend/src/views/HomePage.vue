<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from "vue";
import CardSection from "../components/CardSection.vue";
import { movieService } from "../services/MovieServices.ts";
import type { Movie } from "../types/movie";

const currentIndex = ref(0);
const currentMovie = computed(() => trendingMovies.value[currentIndex.value]);
let slideInterval: ReturnType<typeof setInterval>;

const popularMovies = ref<Movie[]>([]);
const topRatedMovies = ref<Movie[]>([]);
const nowPlayingMovies = ref<Movie[]>([]);
const upcomingMovies = ref<Movie[]>([]);
const trendingMovies = ref<Movie[]>([]);

onMounted(async () => {
    const [
        popular,
        topRated,
        nowPlaying,
        upcoming,
        trending,
    ] = await Promise.all([
        movieService.getPopular(),
        movieService.getTopRated(),
        movieService.getNowPlaying(),
        movieService.getUpcoming(),
        movieService.getTrending("week"),
    ]);

    popularMovies.value = popular;
    topRatedMovies.value = topRated;
    nowPlayingMovies.value = nowPlaying;
    upcomingMovies.value = upcoming;
    trendingMovies.value = trending;

    slideInterval = setInterval(() => {
        currentIndex.value =
            (currentIndex.value + 1) % trendingMovies.value.length;
    }, 10000);
});

onUnmounted(() => {
    clearInterval(slideInterval);
});
</script>


<template>
    
    <section class="film-section" v-if="currentMovie">

        <div class="film-section-content">

            <div class="film-inf">
                <h2>{{ currentMovie.title }}</h2>

                <p>{{ currentMovie.overview }}</p>

                <span>⭐ {{ currentMovie.vote_average.toFixed(1) }}</span>
            </div>

            <button class="btn-add-watchlist" type="button">Add to Watchlist</button>
        </div>

        <div class="gradient"></div>

        <img
            class="film-video"
            :src="`https://image.tmdb.org/t/p/original${currentMovie.backdrop_path}`"
            :alt="currentMovie.title"
        />

    </section>

    <CardSection
        title="Em Cartaz"
        :movies="nowPlayingMovies"
        :limit="8"
    />

    <CardSection
        title="Em Alta"
        :movies="trendingMovies"
        :limit="8"
    />

    <CardSection
        title="Mais Bem Avaliados"
        :movies="topRatedMovies"
        :limit="8"
    />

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
    background: #000000;
}

.film-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 88vh;
    max-height: 65rem;
    min-height: 5rem;
    position: relative;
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
    background-image: linear-gradient(to bottom, #0000003b, #00000088, #000000d3, #000000);
}
.film-section-content {
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: center;
    position: absolute;
    padding: 1rem;
    padding-inline: 1rem;
    width: 100%; height: 100%;
    max-width: 90%;
    padding-top: 5rem;
    z-index: 2;
    gap: 2rem;
}

.film-inf {
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: end;
    text-align: justify;
    width: 40%;
    height: 100%;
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
}

.btn-add-watchlist{
    padding: 1rem;
    border-radius: 2rem;
    width: 100%; max-width: 15rem;
    outline: auto;
    cursor: pointer;
    background: #ffffff0c;
    margin-bottom: 1rem;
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