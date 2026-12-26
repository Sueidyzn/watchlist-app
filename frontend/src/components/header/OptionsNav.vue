<template>
    <div class="header-container">
        <a class="logo" href="http://localhost:5173/watchlist-app">Sueidy</a>
        <section class="icons-nav">
            <a href="http://"><Search  class="icon-nav"/></a>
            <a href="http://"><UserRound class="icon-nav"/></a>
        </section>  
    </div>
</template>

<script setup lang="ts">
import { UserRound, Search} from "@lucide/vue";
</script>

<style scoped>
.logo{
    font-family: 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
    font-size: 1.2rem;
    font-weight: 800;
    color: #ffffff;
    text-decoration: none;
}
.header-container .icons-nav{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 6rem; height: 2.5rem;
  padding: .1rem;
  gap: 1rem;
}
.header-container .icons-nav a{
    color: #ffffff;
}
.header-container .icons-nav a .icon-nav{
  display: flex;
  width: 100%; 
  height: 100%; 
  border-radius: 100%;
  overflow: hidden;
  padding: .3rem;
}
.header-container .icons-nav a .icon-nav:hover{
    background-color: #ffffff2f;
}
</style>