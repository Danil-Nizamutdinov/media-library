<script setup lang="ts">
import VAuth from '@/components/VAuth/VAuth.vue'
</script>

<template>
  <section class="auth">
    <VAuth />
  </section>
</template>

<style scoped>
.auth {
  width: 360px;
  margin: 0 auto;
  margin-top: 100px;
  background: var(--bg-elevated);
  padding: 20px;
  border-radius: 7px;
}

@media (max-width: 380px) {
  .auth {
    width: 100%;
    border-radius: 0;
    margin: 0;
    height: 100vh;
  }
}
</style>
