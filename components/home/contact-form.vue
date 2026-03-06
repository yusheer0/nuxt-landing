<script setup>
import { ref } from 'vue';
import { Send, Loader2 } from 'lucide-vue-next';

const name = ref('');
const email = ref('');
const message = ref('');
const isLoading = ref(false);
const isSuccess = ref(false);
const isError = ref(false);

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const handleSubmit = async () => {
  if (!name.value || !email.value || !message.value) {
    isError.value = true;
    return;
  }

  if (!validateEmail(email.value)) {
    isError.value = true;
    return;
  }

  isLoading.value = true;
  isError.value = false;
  isSuccess.value = false;

  // Имитация отправки (здесь будет API вызов)
  await new Promise(resolve => setTimeout(resolve, 1500));

  isLoading.value = false;
  isSuccess.value = true;

  // Очистка формы после успешной отправки
  setTimeout(() => {
    name.value = '';
    email.value = '';
    message.value = '';
    isSuccess.value = false;
  }, 3000);
};
</script>

<template>
  <div class="contact-form">
    <form @submit.prevent="handleSubmit" class="contact-form__fields">
      <div class="contact-form__row">
        <input
          v-model="name"
          type="text"
          class="contact-form__input"
          placeholder="Ваше имя"
          :class="{ 'contact-form__input--error': isError && !name }"
        />
        <input
          v-model="email"
          type="email"
          class="contact-form__input"
          placeholder="Email"
          :class="{ 'contact-form__input--error': isError && !validateEmail(email) }"
        />
      </div>
      <textarea
        v-model="message"
        class="contact-form__textarea"
        placeholder="Ваше сообщение..."
        rows="4"
        :class="{ 'contact-form__textarea--error': isError && !message }"
      ></textarea>
      <div class="contact-form__footer">
        <button
          type="submit"
          class="contact-form__submit"
          :disabled="isLoading"
        >
          <span v-if="!isLoading">Отправить</span>
          <Loader2 v-else :size="18" class="contact-form__spinner" />
          <Send v-if="!isLoading" :size="18" class="contact-form__icon" />
        </button>
      </div>
      <p v-if="isSuccess" class="contact-form__success">
        Сообщение отправлено! Свяжусь в ближайшее время.
      </p>
      <p v-if="isError" class="contact-form__error">
        Заполните все поля корректно
      </p>
    </form>
  </div>
</template>

<style lang="scss" scoped>
$pastel-peach:   #ffedd0;
$pastel-red:     #d46a6a;
$pastel-pink:    #e8a4a4;
$pastel-lavender:#c4b8d4;
$pastel-sage:    #a8c4a8;
$card-bg:        rgba(26, 26, 26, 0.95);

.contact-form {
  width: 100%;
  padding: 20px;
  background-color: $card-bg;
  border: 1px solid rgba(212, 106, 106, 0.3);
  border-radius: 5px;
  box-shadow: 0 0 20px rgba(212, 106, 106, 0.2);

  &__fields {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
    }
  }

  &__input,
  &__textarea {
    width: 100%;
    padding: 12px 16px;
    background-color: rgba(212, 106, 106, 0.1);
    border: 1px solid rgba(212, 106, 106, 0.3);
    border-radius: 4px;
    color: $pastel-peach;
    font-family: inherit;
    font-size: 14px;
    transition: all 0.3s ease;

    &::placeholder {
      color: rgba(212, 106, 106, 0.5);
    }

    &:focus {
      outline: none;
      border-color: rgba(212, 106, 106, 0.6);
      box-shadow: 0 0 10px rgba(212, 106, 106, 0.2);
    }

    &--error {
      border-color: rgba(212, 106, 106, 0.8);
    }
  }

  &__textarea {
    resize: vertical;
    min-height: 100px;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
  }

  &__submit {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 24px;
    background-color: rgba(212, 106, 106, 0.2);
    border: 1px solid rgba(212, 106, 106, 0.4);
    border-radius: 4px;
    color: $pastel-peach;
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover:not(:disabled) {
      background-color: rgba(212, 106, 106, 0.3);
      border-color: rgba(212, 106, 106, 0.6);
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  &__spinner {
    animation: spin 1s linear infinite;
  }

  &__icon {
    margin-left: 4px;
  }

  &__success,
  &__error {
    margin: 0;
    font-size: 13px;
    text-align: center;
    padding: 8px;
    border-radius: 4px;
  }

  &__success {
    color: $pastel-sage;
    background-color: rgba(168, 196, 168, 0.1);
    border: 1px solid rgba(168, 196, 168, 0.3);
  }

  &__error {
    color: $pastel-pink;
    background-color: rgba(232, 164, 164, 0.1);
    border: 1px solid rgba(232, 164, 164, 0.3);
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
