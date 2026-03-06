<script setup>
import { computed } from 'vue';
import { Calendar, Tag } from 'lucide-vue-next';

// Типизированные пропсы
const props = defineProps({
  projectsData: {
    type: Object,
    required: true
  }
});

// Обрезаем длинные названия
const truncatedTitle = computed(() => {
  if (!props.projectsData.title) return '';
  return props.projectsData.title.length > 25 
    ? props.projectsData.title.slice(0, 25) + '...' 
    : props.projectsData.title;
});

// Получаем год из даты
const getYear = computed(() => {
  if (!props.projectsData.dateCreated) return '';
  const dateParts = props.projectsData.dateCreated.split('.');
  return dateParts.length > 2 ? dateParts[2] : '';
});

// Добавляем некоторые теги по умолчанию, если их нет в данных
const defaultTags = computed(() => {
  if (props.projectsData.technologies && props.projectsData.technologies.length > 0) {
    return props.projectsData.technologies;
  }
  
  // Добавляем дефолтные теги в зависимости от категории
  const category = props.projectsData.category?.toLowerCase() || '';
  
  if (category === 'web') {
    return ['HTML', 'CSS', 'JavaScript'];
  } else if (category === 'mobile') {
    return ['React Native', 'Mobile'];
  } else if (category === 'desktop') {
    return ['Electron', 'Desktop'];
  }
  
  // Если нет категории, даем общие теги
  return ['JavaScript', props.projectsData.title?.split(' ')[0] || 'Project'];
});
</script>

<template>
  <div class="projects-item">
    <div class="projects-item__content">
      <div class="projects-item__header">
        <h2 class="projects-item__title" :title="projectsData.title">
          {{ truncatedTitle }}
          <span class="projects-item__status">{{ projectsData.status }}</span>
        </h2>
      </div>
      <div class="projects-item__body">
        <p class="projects-item__text">{{ projectsData.text }}</p>
      </div>
      
      <div class="projects-item__footer">
        <div v-if="projectsData.dateCreated" class="projects-item__date">
          <Calendar size="14" />
          <span>{{ projectsData.dateCreated }}</span>
        </div>
        
        <div class="projects-item__links">
          <a 
            v-if="projectsData.link" 
            class="projects-item__link" 
            :href="projectsData.link" 
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Посетить сайт проекта"
            @click.stop
          >
            открыть
          </a>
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
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

.projects-item {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  border-radius: 5px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  overflow: hidden;

  &:hover {
    box-shadow: 0 0 20px rgba(212, 106, 106, 0.3);
  }

  &__content {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background-color: $card-bg;
    border-radius: 5px;
    box-shadow: 0 0 20px rgba(212, 106, 106, 0.2);
    color: $pastel-peach;
    overflow: hidden;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px;
    border-bottom: 1px solid rgba(212, 106, 106, 0.3);
  }

  &__title {
    margin: 0;
    font-size: 32px;
    color: $pastel-peach;
    font-family: inherit;
    font-weight: 600;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  &__status {
    font-size: 14px;
    color: $pastel-peach;
    font-weight: 400;
    font-family: inherit;
  }

  &__body {
    flex-grow: 1;
    padding: 24px;
    display: flex;
    flex-direction: column;
  }

  &__text {
    font-size: 16px;
    font-weight: 400;
    line-height: 1.5;
    margin: 0 0 10px;
    color: $pastel-lavender;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
  }

  &__footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    border-top: 1px solid rgba(212, 106, 106, 0.3);
    height: 60px;
  }

  &__date {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: $pastel-peach;
    padding: 0 24px;
    opacity: 0.8;
    min-width: 110px;
  }

  &__links {
    height: 100%;
    display: flex;
  }

  &__link {
    width: 100px;
    height: 100%;
    font-size: 16px;
    padding: 0 60px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    color: $pastel-peach;
    text-decoration: none;
    transition: all 0.3s ease;
    border-left: 1px solid rgba(212, 106, 106, 0.3);

    &:hover {
      background-color: rgba(212, 106, 106, 0.2);
    }
  }
}

.category-web {
  background: rgba(168, 196, 168, 0.3);
  border-color: rgba(168, 196, 168, 0.5);
  color: $pastel-sage;
}

.category-mobile {
  background: rgba(232, 164, 164, 0.3);
  border-color: rgba(232, 164, 164, 0.5);
  color: $pastel-pink;
}

.category-desktop {
  background: rgba(255, 237, 208, 0.3);
  border-color: rgba(255, 237, 208, 0.5);
  color: $pastel-peach;
}
</style>