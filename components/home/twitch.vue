<script setup>
import { TwitchIcon } from 'vue3-simple-icons'
</script>

<template>
  <div class="flip-container">
    <div class="flipper">
      <div class="front">
        <a class="twitch-block" href="https://www.twitch.tv/yusheero">
          <div class="twitch-block__content">
            <TwitchIcon class="twitch-block__icon" />
          </div>
        </a>
      </div>
      <div class="back">
        <a class="twitch-block" href="https://www.twitch.tv/yusheero">
          <div class="twitch-block__content">
            <div class="twitch-block__text">Смотри трансляции на Twitch</div>
          </div>
        </a>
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

.flip-container {
  perspective: 1000px;
  width: 100%;
  height: 100%;
}

.flipper {
  transition: transform 1.2s;
  transform-style: preserve-3d;
  position: relative;
  width: 100%;
  height: 100%;
  animation: smooth-flip 12s ease-in-out infinite;
}

@keyframes smooth-flip {
  0% {
    transform: rotateY(0deg);
  }
  20% {
    transform: rotateY(0deg);
  }
  30% {
    transform: rotateY(180deg);
  }
  70% {
    transform: rotateY(180deg);
  }
  80% {
    transform: rotateY(0deg);
  }
  100% {
    transform: rotateY(0deg);
  }
}

.front, .back {
  backface-visibility: hidden;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.front {
  z-index: 2;
  transform: rotateY(0deg);
}

.back {
  transform: rotateY(180deg);
}

.twitch-block {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  overflow: hidden;
  text-decoration: none;

  &__content {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: $card-bg;
    border-radius: 12px;
    box-shadow: 0 0 20px rgba(212, 106, 106, 0.3);
    color: $pastel-red;
    overflow: hidden;
  }

  &__icon {
    width: 112px;
    height: 112px;
    fill: $pastel-red !important;
    filter: drop-shadow(0 0 5px rgba(212, 106, 106, 0.5));
  }

  &__text {
    color: $pastel-red;
    font-size: 16px;
    text-align: center;
    padding: 0 15px;
    text-decoration: none;
    font-weight: 600;
  }
}
</style>