<script setup lang="ts">
import useTabStore from '@/stores/tabStore'
import VPlus from '../UI/VPlus/VPlus.vue'
import folder from '@/assets/folder.svg'
import { onMounted } from 'vue'

const tabStore = useTabStore()

onMounted(() => {
  tabStore.getTabs()
})
</script>

<template>
  <div class="wrapper">
    <div class="btn_wrapper">
      <p>collections</p>
      <VPlus />
    </div>
    <div class="link_wrapper">
      <RouterLink :to="{ name: 'home.index' }" class="link">
        <img :src="folder" alt="" />
        <p class="link_text">All Media</p>
      </RouterLink>
      <RouterLink
        :to="{ name: 'home.tab', params: { id: tab.id } }"
        v-for="tab in tabStore.tabs"
        :key="tab.id"
        class="link"
      >
        <span class="circle" :style="{ background: tab.color }" />
        <p class="link_text">{{ tab.name }}</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  position: fixed;
  height: 100%;
  width: 85%;
  border-right: 1px solid var(--border-subtle);
  padding: 20px;
}

.btn_wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-transform: uppercase;
}

.btn_wrapper p {
  font-size: 16px;
  color: var(--text-secondary);
  font-weight: 300;
}

.link_wrapper {
  margin-top: 15px;
}

.circle {
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.link {
  display: block;
  padding: 10px;
  border: 1px solid transparent;

  display: flex;
  align-items: center;
}

.link_text {
  margin-left: 10px;
}

.link:first-child {
  margin-bottom: 15px;
}

.link.router-link-exact-active {
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.5);
  border-radius: 10px;
}

@media (min-width: 375px) {
  .wrapper {
    width: 320px;
  }
}

@media (min-width: 1024px) {
  .wrapper {
    width: 280px;
  }
}
</style>
