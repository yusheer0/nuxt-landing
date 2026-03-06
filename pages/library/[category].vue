<script setup>
import { ArrowLeft } from 'lucide-vue-next';
import { useDataStore } from '@/stores/data';

const dataStore = useDataStore();

// Получаем параметр категории из URL
const route = useRoute();
const router = useRouter();
const category = route.params.category;

// Находим данные для текущей категории
const categoryData = dataStore.getLibraryCategory(category);

// Если категория не найдена, перенаправляем на главную страницу библиотеки
if (!categoryData) {
  await navigateTo('/library');
}

// Функция для возврата к списку категорий
const goBackToLibrary = () => {
  router.push('/library');
};

useHead({
  title: `${categoryData?.name || 'Категория'} | Библиотека | Yusheero`
})
</script>

<template>
  <div class="category-page">
    <div class="category-page__container">

      <div class="category-page__header">

        <button class="back-button" @click="goBackToLibrary">
          <ArrowLeft color="#d46a6a" size="24px" />
        </button>
      </div>
      
      <!-- Вертикальный контейнер с элементами категории -->
      <div class="category-page__content">
        <div 
          v-for="(item, index) in categoryData.items" 
          :key="index" 
          class="category-item"
        >
          <div class="category-item__title">{{ item.title }}</div>
          <div v-if="item.score" class="category-item__score">{{ item.score }}</div>
          <div v-if="item.genre" class="category-item__genre">{{ item.genre }}</div>
          <a 
            v-if="item.link" 
            :href="item.link" 
            target="_blank" 
            class="category-item__link"
          >
            open link
          </a>
        </div>
      </div>

      <TerminalWindow />
    </div>
  </div>
</template>

<style lang="scss" scoped>
// Pastel color palette variables
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

$terminal-text: #d46a6a;
$terminal-card-bg: rgba(26, 26, 26, 0.7);
$terminal-green: #d46a6a;
$terminal-frame: rgba(212, 106, 106, 0.1);
$terminal-dark-green: #190032;
$terminal-background: rgba(26, 26, 26, 0.95);
$terminal-highlight: rgba(212, 106, 106, 0.15);
$terminal-button: rgba(212, 106, 106, 0.2);
$terminal-button-hover: rgba(212, 106, 106, 0.4);

.category-page {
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
    grid-area: content;
    overflow: hidden;
    position: relative;
  }

  &__header {
    display: flex;
    align-items: center;
    border-bottom: 1px solid $terminal-frame;
    position: relative;
    z-index: 2;
  }

  &__title {
    font-size: 2em;
    color: $terminal-green;
    margin: 0;
  }

  &__back {
    background: rgba(212, 106, 106, 0.1);
    border: 1px solid $terminal-frame;
    color: $terminal-text;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: rgba(212, 106, 106, 0.2);
    }
  }

  &__content {
    padding: 25px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    overflow-y: auto;
    max-height: calc(100vh - 150px);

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

.category-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 230px;
  padding: 20px;
  background-color: rgba(212, 106, 106, 0.05);
  border: 1px solid $terminal-frame;
  border-radius: 6px;
  box-shadow: 0 0 8px rgba(212, 106, 106, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba(212, 106, 106, 0.1);
    box-shadow: 0 0 12px rgba(212, 106, 106, 0.2);
  }

  &:last-child {
    margin-bottom: 0;
  }

  &__title {
    font-size: 24px;
    font-weight: 700;
    color: $terminal-green;
    text-align: center;
  }

  &__score {
    font-size: 20px;
  }

  &__genre {
    font-size: 14px;
    opacity: 0.8;
    color: $terminal-green;
  }

  &__link {
    display: inline-block;
    padding: 10px 20px;
    background-color: $terminal-button;
    border: 1px solid $terminal-frame;
    color: $terminal-green;
    font-size: 14px;
    border-radius: 4px;
    text-decoration: none;
    transition: all 0.2s ease;

    &:hover {
      background-color: $terminal-button-hover;
    }
  }
}

.back-button {
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
  color: $terminal-green;
  border: unset;
  border-right: 1px solid $terminal-frame;
  padding: 20px;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: $terminal-button-hover;
  }
}
</style> 