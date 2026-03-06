<script setup>
import { useDataStore } from '@/stores/data';

const dataStore = useDataStore();
const reviewData = dataStore.getReviews();

useHead({
  title: 'Отзывы | Yusheero'
})
</script>

<template>
  <div class="reviews-page">
    <div class="reviews-page__container">
      <div class="reviews-page__content">
        <ReviewsItem 
          v-for="data in reviewData" 
          :key="data.name" 
          :reviewData="data" 
          class="review-view-desktop__item" 
        />
      </div>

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

.reviews-page {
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

  &__content {
    position: relative;
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 20px;
    padding: 25px;
    overflow: auto;
    z-index: 1;

    /* Стилизация скроллбара */
    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: rgba(212, 106, 106, 0.1);
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(212, 106, 106, 0.5);
      border-radius: 4px;

      &:hover {
        background: rgba(212, 106, 106, 0.7);
      }
    }
  }
}
</style>