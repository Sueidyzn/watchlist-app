<script setup lang="ts">
</script>

<template>
  <header class="header">
    <div class="header-container">
      <nav class="nav-bar">
        <input class="search-input" type="text" placeholder="Search..." />
      </nav>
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
  border-bottom: #5f5f5f1c .01px solid;
  position: absolute;
  padding: 0.5rem;
  top: 0;
  left: 0;
  width: 100%; height: 3.5rem;
  z-index: 1000;
  position: absolute;
}
.header-container {
  display: flex;
  justify-content: center;
  width: 50%;
}
.header-container .nav-bar {
  display: flex;
  width: 100%;
}
.header-container .nav-bar .search-input{
  width: 100%;
  border-radius: 10rem;
  padding-inline: 1.5rem;
  background-color: #ffffff2f;
  color: #ffffff;
}
.header-container .nav-bar .search-input::placeholder{
  color: #ffffff;
}
.nav-bar {
  display: flex;
  justify-content: center;
}
.nav-bar input[type="text"] {
  padding: 8px;
  border: none;
  border-radius: 4px;
  width: 200px;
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
  padding: 1px;
}
</style>