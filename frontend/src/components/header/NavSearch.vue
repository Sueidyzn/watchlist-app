<template>
    <nav class="nav-bar">
        <input class="search-input" type="text" placeholder="Search..." />
    </nav>
</template>

<style scoped>
.header-container .nav-bar {
  display: flex;
  width: 50%; height: 100%;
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
</style>