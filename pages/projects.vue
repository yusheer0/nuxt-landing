<script setup>
import { useDataStore } from '@/stores/data';

const dataStore = useDataStore();
const projectsData = dataStore.getProjects();

useHead({
  title: 'Проекты | Yusheero'
})
</script>

<template>
  <div class="projects-page">
    <div class="projects-page__container">
      <ProjectsSlider />
      <TerminalWindow />
    </div>
  </div>
</template>

<style lang="scss" scoped>
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

$terminal-text: $pastel-red;

.projects-page {
  position: relative;
  height: 100%;
  width: 100%;
  color: $terminal-text;
  display: flex;
  align-items: center;
  justify-content: center;

  &__container {
    z-index: 1;
    height: 100%;
    width: 100%;
    border-radius: 10px;
    padding: 0;
    grid-area: content;
    overflow: hidden;
    position: relative;
  }
}
</style>