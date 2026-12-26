<script setup lang="ts">
import OptionsNav from "./components/header/OptionsNav.vue";
</script>

<template>
  <header class="header">
    <div class="header-container">
      <OptionsNav/>
    </div>
  </header>
  <main class="main">
    <div class="main-container">
      <router-view/>
    </div>
  </main>
  <footer class="footer">
    <p>&copy; 2026 Watchlist App. All rights reserved.</p>
  </footer>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: center;
  color: #ffffff;
  padding: 0.5rem;
  top: 0;
  left: 0;
  width: 100%; height: 3.5rem;
  z-index: 1000;
  position: absolute;
}
.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .3rem;
  padding-inline: 1rem;
  width: 100%; min-height: 2.5rem;
  margin: 0 auto;
  transition: 1s;
}

.main {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  overflow-x: hidden;
}
.main-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100vw;
}
.footer {
  border-top: #5f5f5f1c .01px solid;
  color: #ffffff;
  text-align: center;
  font-size: 14px;
  padding: 4px;
  margin-top: 1rem;
}
</style>