<script setup lang="ts">
defineProps<{ variant: 'dark' | 'light' }>()
</script>

<template>
  <button class="button" :class="variant">
    <slot />
  </button>
</template>

<style scoped>
.button {
  padding: 8px 15px;
  border-radius: 7px;
  transition: 0.2s ease;
}

.button.dark {
  background: var(--border-subtle);
}

.button.light {
  background: var(--accent-blue);
}

.button:hover {
  opacity: 0.8;
}
</style>
