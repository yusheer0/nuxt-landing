<script setup>
import { computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: 'colleagues'
  }
});

const aboutData = {
  clients: {
    name: 'Юширо',
    role: 'Разработчик, Devops-инженер',
    location: 'Vladivostok, Russia',
    description: 'Создаю современные веб-приложения для бизнеса. Помогаю компаниям выстраивать процесс разработки, улучшать пользовательский опыт и повышать производительность приложений.',
    skills: []
  },
  colleagues: {
    name: 'Юширо',
    role: 'Разработчик, Devops-инженер',
    location: 'Vladivostok, Russia',
    description: 'Привет! Я фуллстэк разработчик с опытом создания современных веб-приложений. Специализируюсь на Vue.js, Node.js и TypeScript. Моя задача - создавать красивые, удобные и функциональные интерфейсы, а также оптимизировать процессы разработки и деплоймента.',
    skills: ['Vue.js', 'TypeScript', 'Nuxt', 'Docker', 'CI/CD', 'Git', 'Linux', 'SQL', 'AWS', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'GitLab CI', 'Rust', ]
  }
};

const aboutInfo = computed(() => aboutData[props.modelValue]);
</script>

<template>
  <div class="about-block">
    <div class="about-block__content">
      <div class="about-block__header">
        <h3 class="about-block__name">{{ aboutInfo.name }}</h3>
        <p class="about-block__role">{{ aboutInfo.role }}</p>
      </div>
      
      <div class="about-block__body">
        <p class="about-block__description">{{ aboutInfo.description }}</p>
        
        <div class="about-block__skills">
          <span 
            v-for="(skill, index) in aboutInfo.skills" 
            :key="index"
            class="about-block__skill"
          >
            {{ skill }}
          </span>
        </div>
      </div>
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

.about-block {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  overflow: hidden;

  &__content {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background-color: $card-bg;
    border-radius: 12px;
    box-shadow: 0 0 20px rgba(212, 106, 106, 0.3);
    color: #E0E0E0;
    overflow: hidden;
    padding: 24px;
  }

  &__header {
    margin-bottom: 16px;
    border-bottom: 1px dashed rgba(212, 106, 106, 0.3);
    padding-bottom: 12px;
  }

  &__name {
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 8px 0;
    color: $pastel-red;
  }

  &__role {
    font-size: 16px;
    font-weight: 500;
    margin: 0;
    color: #CCCCCC;
  }

  &__body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__description {
    font-size: 16px;
    font-weight: 400;
    line-height: 1.4;
    color: $pastel-lavender;
    margin: 0;
  }

  &__skills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__skill {
    font-size: 12px;
    padding: 10px 16px;
    background-color: rgba(212, 106, 106, 0.1);
    // border: 1px solid rgba(212, 106, 106, 0.3);
    border-radius: 4px;
    color: $pastel-peach;
    font-weight: 400;
  }
}
</style>
