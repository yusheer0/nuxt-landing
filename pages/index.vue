<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useDataStore } from '@/stores/data';
const dataStore = useDataStore();

useHead({
  title: 'Юширо — разработка сайтов, услуги девопс во Владивостоке',
  meta: [{ name: 'description', content: 'Разработка сайтов, услуги девопс во Владивостоке' }]
});

/* ---------- Experience ---------- */
const experiencePoints = [
  {
    id: 'dns',
    label: 'DNS Technologies',
    position: 75,
    info: {
      title: 'DNS Technologies',
      role: 'Frontend Developer',
      years: '2022 - 2025',
      tags: ['Vue.js', 'Node.js', 'TypeScript'],
      description: 'Development and maintenance of enterprise web applications. Performance optimization, implementation of new technologies.'
    }
  },
  {
    id: 'housevl',
    label: 'House VL',
    position: 300,
    info: {
      title: 'House VL',
      role: 'Frontend Developer',
      years: '2025 - present',
      tags: ['Node.js', 'TypeScript', 'NextJS', 'React'],
      description: 'Development NextJS applications'
    }
  }
];

const activePointId = ref(null);
const glitchEffect = ref(false);

let glitchInterval;
onMounted(() => {
  glitchInterval = setInterval(() => {
    glitchEffect.value = true;
    setTimeout(() => { glitchEffect.value = false; }, 150);
  }, 5000);
});
onUnmounted(() => clearInterval(glitchInterval));

const togglePointInfo = (id) => {
  activePointId.value = activePointId.value === id ? null : id;
};
const closePointInfo = () => { activePointId.value = null; };

/* ---------- Hero Tabs ---------- */
const activeTab = ref('colleagues');
</script>

<template>
  <div class="landing">

    <!-- ═══════════════════ HERO ═══════════════════ -->
    <section id="hero" class="landing__hero">
      <HomeLogo class="landing__hero-logo" />
      <HomeTwitch class="landing__hero-twitch" />
      <HomeAbout v-model="activeTab" class="landing__hero-about" />
      <HomeAboutTabs v-model="activeTab" class="landing__hero-tabs" />
    </section>

    <!-- ═══════════════════ PROJECTS ═══════════════════ -->
    <section id="projects" class="landing__section">
      <h2 class="landing__section-title">
        <span class="landing__section-prefix">проекты</span>
      </h2>
      <ProjectsSlider />
    </section>

    <!-- ═══════════════════ EXPERIENCE ═══════════════════ -->
    <section id="experience" class="landing__section">
      <h2 class="landing__section-title">
        <span class="landing__section-prefix">опыт</span>
      </h2>
      <div class="landing__experience-map">
        <ExperiencePoint
          v-for="point in experiencePoints"
          :key="point.id"
          :point="point"
          :is-active="activePointId === point.id"
          @toggle="togglePointInfo"
          @close="closePointInfo"
        />
        <TerminalGrid />
      </div>
    </section>

    <!-- ═══════════════════ REVIEWS ═══════════════════ -->
    <section id="reviews" class="landing__section">
      <h2 class="landing__section-title">
        <span class="landing__section-prefix">отзывы</span>
      </h2>
      <ReviewsSlider />
    </section>

    <!-- ═══════════════════ REQUEST ═══════════════════ -->
    <section id="request" class="landing__section landing__section--request">
      <h2 class="landing__section-title">
        <span class="landing__section-prefix">связаться</span>
      </h2>
      <div class="landing__contacts-wrap">
        <HomeContactForm class="landing__contact-form" />
        <HomeContacts class="landing__contacts" />
      </div>
    </section>

    <!-- Footer line -->
    <div class="landing__footer">
      
    </div>

  </div>
</template>

<style lang="scss">
/* ── Japanese pastel palette ── */
$nav-bg:         #1a1a1a;
$pastel-peach:   #ffedd0;
$pastel-red:     #c33a3a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$pastel-cream:   #fff5e6;
$red-dim:        rgba(212, 106, 106, 0.3);
$lavender-dim:   rgba(196, 184, 212, 0.2);
$red-glow:       rgba(212, 106, 106, 0.15);
$card-bg:        rgba(26, 26, 26, 0.95);
$nav-height:     56px;

.landing {
  width: 100%;
  color: $pastel-peach;

  /* ─── Hero ─── */
  &__hero {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    margin-bottom: 64px;
    padding: 52px 0 36px 0;
    height: calc(100vh - #{$nav-height});
    display: grid;
    gap: 16px;
    grid-template-columns: 1fr 2fr;
    grid-template-rows: 1fr 1fr;
    grid-template-areas:
      "logo about"
      "twitch about";

    @media (max-width: 768px) {
      height: auto;
      min-height: calc(100vh - #{$nav-height});
      grid-template-columns: 1fr;
      grid-template-rows: auto auto auto;
      grid-template-areas:
        "logo"
        "twitch"
        "about";
    }
  }

  &__hero-logo     { grid-area: logo;     position: relative; z-index: 1; }
  &__hero-twitch   { grid-area: twitch;   position: relative; z-index: 1; }
  &__hero-about    { grid-area: about;    position: relative; z-index: 1; }

  &__hero-tabs {
    position: absolute;
    right: -120px;
    top: 50px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    @media (max-width: 1024px) {
      position: relative;
      right: auto;
      top: auto;
      transform: none;
      grid-area: about;
      grid-row: 1 / -1;
      justify-self: end;
    }

    @media (max-width: 768px) {
      position: relative;
      right: auto;
      top: auto;
      transform: none;
      flex-direction: row;
      justify-self: center;
      margin-top: 16px;
    }
  }

  /* ─── Tech strip ─── */
  &__tech-strip {
    height: 7rem;
    width: 100%;
    margin: 8px 0;
  }

  /* ─── Sections ─── */
  &__section {
    max-width: 1000px;
    margin: 0 auto;
    width: 100%;
    scroll-margin-top: $nav-height;
    margin-bottom: 64px;

    &--contacts {
      padding-bottom: 80px;
    }
  }

  &__section-title {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 32px;
    font-weight: 700;
    color: $pastel-peach;
    margin-bottom: 24px;
    text-transform: lowercase;
  }

  &__section-prefix {
    opacity: 1;
    font-weight: 400;
    color: #000;
  }

  /* ─── Grids ─── */
  &__grid {
    display: grid;
    gap: 16px;

    &--3 {
      grid-template-columns: repeat(3, 1fr);

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }

    &--4 {
      grid-template-columns: repeat(4, 1fr);

      @media (max-width: 1024px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }
  }

  /* ─── Experience map ─── */
  &__experience-map {
    position: relative;
    height: 600px;
    border-radius: 8px;
    overflow: hidden;
  }

  /* ─── Contacts wrap ─── */
  &__contacts-wrap {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin: 0 auto;
  }

  &__contact-form {
    width: 100%;
  }

  &__contacts {
    width: 100%;
  }

  /* ─── Footer ─── */
  &__footer {
    text-align: center;
    height: 120px;
    padding: 24px;
    font-size: 13px;
    letter-spacing: 1px;
    background-color: $nav-bg;
  }
}

/* ─── Plan cards ─── */
.plan-card {
  position: relative;
  background-color: $card-bg;
  border: 1px solid $red-dim;
  border-radius: 5px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  min-height: 140px;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow:
      0 0 20px $red-glow,
      inset 0 0 10px rgba(196, 184, 212, 0.08);
  }

  &__header {
    margin-bottom: 12px;
  }

  &__title {
    font-size: 16px;
    font-weight: 700;
    color: $pastel-peach;
    margin: 0;
    letter-spacing: 0.5px;
  }

  &__body {
    flex: 1;
    margin-bottom: 12px;
  }

  &__description {
    font-size: 14px;
    line-height: 1.5;
    color: $pastel-lavender;
    margin: 0;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    border-top: 1px dashed $red-dim;
    padding-top: 8px;
  }

  &__date {
    font-size: 12px;
    color: rgba(212, 106, 106, 0.5);
    font-style: italic;
  }
}
</style>
