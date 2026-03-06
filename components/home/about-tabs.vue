<script setup>
import { computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: 'colleagues'
  }
});

const emit = defineEmits(['update:modelValue']);

const activeTab = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const setActiveTab = (tab) => {
  activeTab.value = tab;
};
</script>

<template>
  <div class="about-tabs">
    <button
      class="about-tabs__button"
      :class="{ 'about-tabs__button--active': activeTab === 'clients' }"
      @click="setActiveTab('clients')"
    >
      клиентам
    </button>
    <button
      class="about-tabs__button"
      :class="{ 'about-tabs__button--active': activeTab === 'colleagues' }"
      @click="setActiveTab('colleagues')"
    >
      рекрутерам
    </button>
  </div>
</template>

<style lang="scss" scoped>
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

.about-tabs {
  border: 1px solid rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;

  &__button {
    padding: 10px 16px;
    font-family: 'Google Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: $card-bg;
    background-color: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: center;

    &:hover {
      box-shadow: 0 0 10px rgba(212, 106, 106, 0.2);
    }

    &--active {
      color: $pastel-peach;
      background-color: $card-bg;
      box-shadow: 0 0 15px rgba(212, 106, 106, 0.3);
    }
  }
}
</style>
