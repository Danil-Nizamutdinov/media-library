<script setup lang="ts">
import VButton from '@/components/UI/VButton/VButton.vue'
import VInput from '@/components/UI/VInput/VInput.vue'
import useUserStore from '@/stores/userStore'
import { ref } from 'vue'

const code = ref<string>('')

const userStore = useUserStore()

const auth = () => {
  if (userStore.tempId) {
    if (userStore.isRegForm) {
      userStore.registrationVerify(userStore.tempId, code.value)
    } else {
      userStore.loginVerify(userStore.tempId, code.value)
    }
  } else {
    alert('ошибка')
  }
}
</script>

<template>
  <form @submit.prevent="auth">
    <VInput class="item" placeholder="code" v-model="code" wFull />
    <VButton variant="light" class="item"> Продолжить</VButton>

    <button type="button" @click="userStore.removeTempId">обратно</button>
  </form>
</template>

<style scoped>
.item {
  width: 100%;
  margin-bottom: 15px;
}
.text {
  font-size: 14px;
}
</style>
