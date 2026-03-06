<script setup>
import { useRoute } from 'vue-router';
import HomeIcon from '~/assets/icons/home.svg';

const route = useRoute();

const sections = [
  { id: 'hero',       label: 'дом', icon: HomeIcon },
  { id: 'projects',  label: 'проекты' },
  { id: 'experience',label: 'опыт' },
  { id: 'reviews',   label: 'отзывы' },
  { id: 'request',  label: 'связаться' },
];

function handleNavClick(e, sectionId) {
  if (route.path === '/') {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
</script>

<template>
  <nav class="nav">
    <div class="nav__container">
      <div class="nav__links">
        <a
          v-for="section in sections"
          :key="section.id"
          class="nav__link"
          :href="`/#${section.id}`"
          @click="handleNavClick($event, section.id)"
        >
          <img v-if="section.icon" :src="section.icon" alt="" class="nav__link-icon" style="filter: invert(93%) sepia(11%) saturate(39%) hue-rotate(346deg) brightness(104%) contrast(96%);" />
          <span v-else>{{ section.label }}</span>
        </a>
      </div>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$nav-bg:         #1a1a1a;

.nav {
  width: 100%;

  &__container {
    border-radius: 10px;
    width: fit-content;
    margin: 0 auto;
    height: 64px;
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 0;
    overflow: hidden;
  }

  &__links {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
  }

  &__link {
    height: 100%;
    position: relative;
    background-color: $nav-bg;
    color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    font-family: 'Google Sans', sans-serif;
    font-size: 16px;
    font-weight: 400;
    height: 100%;
    padding: 0 26px;
    white-space: nowrap;
    transition: all 0.5s ease;
    letter-spacing: 0.4px;
    border-right: 1px solid #2b2b2b;

    &:last-child {
      border-right: none;
    }

    &:hover {
      background-color: #343434;
      text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
    }

    /* Library link — pastel lavender accent */
    &--cyan {
      border-color: rgba(196, 184, 212, 0.28);
      color: rgba(196, 184, 212, 0.75);

      &:hover {
        border-color: $pastel-lavender;
        color: $pastel-lavender;
        background: rgba(196, 184, 212, 0.07);
        text-shadow: 0 0 10px rgba(196, 184, 212, 0.5);
        box-shadow: 0 0 10px rgba(196, 184, 212, 0.15);
      }
    }

    &.router-link-active {
      background: linear-gradient(135deg, rgba(212, 106, 106, 0.2), rgba(232, 164, 164, 0.12));
      border-color: $pastel-red;
      box-shadow: 0 0 14px rgba(212, 106, 106, 0.3), inset 0 0 8px rgba(232, 164, 164, 0.1);
      font-weight: 600;
    }
  }

  &__link-icon {
    width: 24px;
    height: 24px;
    display: block;
  }
}
</style>
