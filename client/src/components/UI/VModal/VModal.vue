<script setup lang="ts">
defineProps<{ isModal: boolean }>()
defineEmits(['close'])
</script>

<template>
  <div class="modal" :class="{ active: isModal }" @click="$emit('close')">
    <div @click.stop>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  opacity: 0;

  inset: 0;

  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  pointer-events: none;
  transition: 0.2s all;
}

.modal.active {
  opacity: 1;
  pointer-events: all;
  z-index: 3;
}
</style>
