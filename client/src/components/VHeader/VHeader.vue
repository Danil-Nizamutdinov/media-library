<script setup lang="ts">
import useUserStore from '@/stores/userStore'
import VButton from '../UI/VButton/VButton.vue'
import MenuIcon from '../UI/MenuIcon/MenuIcon.vue'
import VPlus from '../UI/VPlus/VPlus.vue'
import logo from '@/assets/logo.png'

const emit = defineEmits(['open', 'openForm'])

const userStore = useUserStore()
</script>

<template>
  <header class="header">
    <div class="header_item">
      <MenuIcon @click="emit('open')" class="btn_menu" />
      <div class="logo_wrapper">
        <img class="logo" :src="logo" alt="logo" />
        <span class="logo_text">Media Notebook</span>
      </div>
    </div>
    <div class="header_item">
      <VButton variant="light" @click="$emit('openForm')">
        <div class="btn_content">
          <VPlus />
          <div class="btn_content_text">Add New</div>
        </div>
      </VButton>
      <VButton variant="dark" class="btn" @click="userStore.logout">выйти</VButton>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;

  top: 0;
  width: 100%;

  padding: 10px 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  border-bottom: 1px solid var(--border-subtle);
  backdrop-filter: blur(4px);

  z-index: 1;
}

.header_item {
  display: flex;
  align-items: center;
}

.btn_content {
  display: flex;
  align-items: center;
}

.btn_content_text {
  margin-left: 5px;
}

.btn_menu {
  margin-right: 20px;
}

.btn {
  margin-left: 20px;
}

.logo_wrapper {
  display: flex;
  align-items: center;
}

.logo {
  width: 40px;
}

.logo_text {
  display: none;
  font-size: 18px;
  font-weight: 400;
}

@media (min-width: 1024px) {
  .btn_menu {
    display: none;
  }
}

@media (min-width: 524px) {
  .logo_text {
    display: block;
  }
}
</style>
