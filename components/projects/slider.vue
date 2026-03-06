<script setup>
import { ref, onMounted } from 'vue';
import KeenSlider from 'keen-slider';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { useDataStore } from '@/stores/data';

const dataStore = useDataStore();
const projectsData = dataStore.getProjects();

const sliderRef = ref(null);
const keenSlider = ref(null);
const currentSlide = ref(0);
const totalSlides = ref(0);

const onMountedCallback = () => {
  if (!sliderRef.value) return;

  keenSlider.value = new KeenSlider(sliderRef.value, {
    loop: false,
    duration: 1200,
    slides: {
      perView: 1,
      spacing: 20,
    },
    slideChanged: (slider) => {
      currentSlide.value = slider.track.details.rel;
      totalSlides.value = slider.track.details.slides.length - 1;
    },
    created: (slider) => {
      totalSlides.value = slider.track.details.slides.length - 1;
    },
  });
};

onMounted(() => {
  onMountedCallback();
});

const nextSlide = () => {
  if (keenSlider.value) {
    keenSlider.value.next();
  }
};

const prevSlide = () => {
  if (keenSlider.value) {
    keenSlider.value.prev();
  }
};
</script>

<template>
  <div class="projects-slider">
    <div ref="sliderRef" class="keen-slider">
      <div
        v-for="data in projectsData"
        :key="data.id || data.title"
        class="keen-slider__slide"
      >
        <ProjectsItem :projectsData="data" />
      </div>
    </div>

    <div class="projects-slider__controls">
      <button
        class="projects-slider__btn"
        :disabled="currentSlide === 0"
        @click="prevSlide"
        aria-label="Предыдущий слайд"
      >
        <ChevronLeft :size="24" />
      </button>
      <button
        class="projects-slider__btn"
        :disabled="currentSlide === totalSlides"
        @click="nextSlide"
        aria-label="Следующий слайд"
      >
        <ChevronRight :size="24" />
      </button>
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

.projects-slider {
  position: relative;
  width: 100%;
  overflow-x: hidden;

  &__controls {
    display: flex;
    justify-content: flex-end;
    gap: 6px;
    margin-top: 6px;
  }

  &__btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background-color: $card-bg;
    border: none;
    color: $pastel-peach;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover:not(:disabled) {
      background-color: rgba(212, 106, 106, 0.3);
      border-color: rgba(212, 106, 106, 0.6);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
}

:deep(.keen-slider) {
  display: flex;
  width: 100%;
  min-height: 380px;
}

:deep(.keen-slider__slide) {
  display: flex;
  min-height: 350px;
}
</style>
