<script setup></script>

<template>
  <div class="app">
    <Navigation class="app__nav" />
    <main class="app__main">
      <NuxtPage />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: "Google Sans", serif;
  font-weight: 600;
  font-size: 22px;
  position: relative;
  background-color: #ffedd0;

  &__nav {
    position: sticky;
    top: 24px;
    z-index: 100;
  }

  &__main {
    position: relative;
    z-index: 1;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
}
</style>
