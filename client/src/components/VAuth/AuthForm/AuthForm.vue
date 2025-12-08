<script setup lang="ts">
import VButton from '@/components/UI/VButton/VButton.vue'
import VInput from '@/components/UI/VInput/VInput.vue'
import useUserStore from '@/stores/userStore'
import { ref } from 'vue'

const email = ref<string>('')
const login = ref<string>('')
const password = ref<string>('')
const password2 = ref<string>('')

const userStore = useUserStore()

const auth = () => {
  if (userStore.isRegForm) {
    if (password.value === password2.value) {
      userStore.registrationStart(email.value, login.value, password.value)
    } else {
      alert('Пароли не совпадают')
    }
  } else {
    userStore.loginStart(email.value, password.value)
  }
}
</script>

<template>
  <form @submit.prevent="auth">
    <VInput
      v-if="userStore.isRegForm"
      class="item"
      placeholder="login"
      type="text"
      v-model="login"
      wFull
    />
    <VInput class="item" placeholder="email" type="text" v-model="email" wFull />
    <VInput class="item" placeholder="password" type="password" v-model="password" wFull />
    <VInput
      v-if="userStore.isRegForm"
      class="item"
      placeholder="password"
      type="password"
      v-model="password2"
      wFull
    />
    <VButton variant="light" class="item" type="submit">Продолжить</VButton>
  </form>
</template>

<style scoped>
.item {
  width: 100%;
  margin-bottom: 15px;
}
</style>
