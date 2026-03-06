<script setup>
import { ArrowRight } from 'lucide-vue-next';
import { useRouter } from 'vue-router';

const router = useRouter();
const props = defineProps({
  data: Array,
  index: String,
  route: {
    type: String,
    default: ''
  }
});

// Функция для перехода на страницу категории
const navigateToCategory = () => {
  if (props.route) {
    router.push(props.route);
  } else {
    // Если маршрут не указан, создаем маршрут на основе категории
    router.push(`/library/${props.index.toLowerCase()}`);
  }
};
</script>

<template>
  <div class="library-item">
    <div class="library-item__button" @click="navigateToCategory">
      <h3 class="library-item__title">{{ route }}</h3>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/assets/style/style.scss';

// Pastel color palette variables
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

// Legacy terminal variables (updated to pastel)
$terminal-green: #d46a6a;
$terminal-dark-green: #190032;
$terminal-bright-green: #6dffc2;
$terminal-frame: rgba(212, 106, 106, 0.3);
$terminal-text: #d46a6a;
$terminal-background: rgba(26, 26, 26, 0.95);
$terminal-highlight: rgba(212, 106, 106, 0.15);
$terminal-button: rgba(212, 106, 106, 0.2);
$terminal-button-hover: rgba(212, 106, 106, 0.4);

.library-item {
  width: 100%;
  background: $terminal-background;
  border: 1px solid $terminal-frame;
  box-shadow: 0 0 8px rgba(212, 106, 106, 0.2);
  border-radius: 6px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  overflow: hidden;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 0 12px rgba(212, 106, 106, 0.3);
  }

  &__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 10px 15px;
  }

  &__title {
    font-size: 1.2em;
    color: $terminal-green;
    margin-bottom: 5px;
  }

  &__count {
    font-size: 0.8em;
    color: $terminal-text;
  }

  &__button {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: $terminal-button;
    border-top-right-radius: 6px;
    border-bottom-right-radius: 6px;
    transition: background 0.3s ease;
    cursor: pointer;

    &:hover {
      background: $terminal-button-hover;

      .arrow-icon {
        transform: translateX(3px);
      }
    }

    .arrow-icon {
      stroke: $terminal-green;
      transition: transform 0.3s ease;
    }
  }
}

@keyframes pulse {
  0% { opacity: 1; }
  50% { opacity: 0.7; }
  100% { opacity: 1; }
}
</style>