<script setup lang="ts">
import AuthForm from './AuthForm/AuthForm.vue'
import AuthVerifyForm from './AuthVerifyForm/AuthVerifyForm.vue'
import useUserStore from '@/stores/userStore'

const userStore = useUserStore()
</script>

<template>
  <div>
    <h1 class="title">{{ userStore.titleAuthForm }}</h1>
    <div>
      <AuthVerifyForm v-if="userStore.tempId" />
      <AuthForm v-else />
    </div>
    <div class="button_wrapper">
      <button @click="userStore.toggleReg" class="button">{{ userStore.buttonText }}</button>
    </div>
  </div>
</template>

<style scoped>
.title {
  font-size: 20px;
  text-align: center;
  margin-bottom: 20px;
}
.button_wrapper {
  display: flex;
  justify-content: flex-end;
}

.button {
  color: var(--accent-blue);
  border-bottom: 1px solid var(--accent-blue);
}
</style>
