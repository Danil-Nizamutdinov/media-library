<script setup lang="ts">
import AddCard from '@/components/AddCard/AddCard.vue'
import VModal from '@/components/UI/VModal/VModal.vue'
import VHeader from '@/components/VHeader/VHeader.vue'
import VMenu from '@/components/VMenu/VMenu.vue'
import { ref } from 'vue'

const isMenu = ref<boolean>(false)
const isForm = ref<boolean>(false)

const open = () => {
  isMenu.value = true
}

const close = () => {
  isMenu.value = false
}

const openForm = () => {
  isForm.value = true
}

const closeForm = () => {
  isForm.value = false
}
</script>

<template>
  <div>
    <div class="header">
      <VHeader @open="open" @openForm="openForm" />
    </div>
    <div class="main">
      <div class="sidebar">
        <VMenu />
      </div>
      <div class="content">
        <RouterView />
      </div>
    </div>
    <VModal :isModal="isMenu" @close="close">
      <VMenu />
    </VModal>
    <VModal :isModal="isForm" @close="closeForm">
      <AddCard @close="closeForm" />
    </VModal>
  </div>
</template>

<style scoped>
.header {
  height: 52px;
}

.main {
  display: grid;
  grid-template-columns: 280px 1fr;
}

@media (max-width: 1024px) {
  .sidebar {
    display: none;
  }
  .main {
    grid-template-columns: 1fr;
  }
}
</style>
