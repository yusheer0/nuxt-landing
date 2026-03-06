<script setup>
import { computed } from 'vue';
import { Calendar, Tag } from 'lucide-vue-next';

// Получаем данные отзыва
const props = defineProps({
  reviewData: Object,
});

// Обрезаем длинные имена
const truncatedName = computed(() => {
  if (!props.reviewData.name) return '';
  return props.reviewData.name.length > 25 
    ? props.reviewData.name.slice(0, 25) + '...' 
    : props.reviewData.name;
});

// Генерируем теги по умолчанию для отзывов
const defaultTags = computed(() => {
  // Базовые теги для отзывов
  return ['Review', 'Feedback', 'User'];
});
</script>

<template>
  <div class="reviews-item">
    <div class="reviews-item__content">
      <div class="reviews-item__header">
        <h2 class="reviews-item__title" :title="reviewData.name">
          {{ truncatedName }}
        </h2>
      </div>
      
      <div class="reviews-item__body">
        <p class="reviews-item__text">{{ reviewData.text }}</p>
      </div>
      
      <div class="reviews-item__footer">
        <div class="reviews-item__date">
          <Calendar size="14" />
          <span>{{ reviewData.date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/assets/style/style.scss';

$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$card-bg:        rgba(26, 26, 26, 0.95);

.reviews-item {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  border-radius: 5px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;
  font-family: 'GABARITO', serif;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 5px 20px rgba(212, 106, 106, 0.2);

    .reviews-item__title {
      color: $pastel-peach;
    }
  }

  &__content {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background-color: $card-bg;
    border: 1px solid $pastel-red;
    border-radius: 5px;
    box-shadow: 0 0 20px rgba(212, 106, 106, 0.2);
    color: $pastel-peach;
    overflow: hidden;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-bottom: 1px solid rgba(212, 106, 106, 0.3);
  }

  &__title {
    margin: 0;
    font-size: 20px;
    color: $pastel-peach;
    font-family: 'Google Sans', sans-serif;
    font-weight: 600;
    transition: color 0.2s ease;
  }

  &__badge {
    display: flex;
    align-items: center;
    background: rgba(26, 26, 26, 0.8);
    color: $pastel-peach;
    padding: 3px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 600;
    border: 1px solid rgba(212, 106, 106, 0.5);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  &__body {
    flex-grow: 1;
    padding: 12px;
    display: flex;
    flex-direction: column;
  }

  &__text {
    font-size: 14px;
    line-height: 1.5;
    margin: 0 0 10px;
    color: $pastel-lavender;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    font-family: 'Google Sans', sans-serif;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 10px 12px;

    .tag {
      background-color: rgba(212, 106, 106, 0.15);
      border: 1px solid rgba(212, 106, 106, 0.4);
      border-radius: 12px;
      padding: 3px 8px;
      font-size: 12px;
      color: $pastel-peach;
      font-family: 'GABARITO', serif;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: rgba(212, 106, 106, 0.3);
      }
    }
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    border-top: 1px solid rgba(212, 106, 106, 0.3);
    min-height: 40px;
    font-family: 'GABARITO', serif;
  }

  &__date {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: $pastel-peach;
    padding: 0 12px;
    opacity: 0.8;
  }

  &__links {
    height: 100%;
    display: flex;
  }

  &__link {
    min-width: 80px;
    height: 100%;
    font-size: 14px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    color: $pastel-peach;
    text-decoration: none;
    transition: all 0.3s ease;
    border-left: 1px solid rgba(212, 106, 106, 0.3);
    font-family: 'GABARITO', serif;

    &:hover {
      background-color: rgba(212, 106, 106, 0.2);
      color: $pastel-peach;
    }
  }
}
</style>