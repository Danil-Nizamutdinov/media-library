<script setup lang="ts">
import type { ICard } from '@/types/main'

defineProps<{ card: ICard }>()
</script>

<template><div class="wrapper">zxc</div></template>

<style scoped>
.wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 95%;
  max-height: 90vh;

  border: 1px solid var(--border-subtle);
  border-radius: 7px;

  padding: 30px 20px;

  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  display: flex;
  flex-direction: column;
}

@media (min-width: 425px) {
  .wrapper {
    max-width: 90%;
  }
}

@media (min-width: 768px) {
  .wrapper {
    max-width: 670px;
  }
}
</style>
