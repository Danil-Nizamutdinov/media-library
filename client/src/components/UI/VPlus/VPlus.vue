<script setup lang="ts"></script>

<template><div class="plus" /></template>

<style scoped>
.plus {
  width: 15px;
  height: 15px;
  position: relative;

  transition: all 0.3s ease;
}

.plus::after,
.plus::before {
  content: '';
  position: absolute;
  background: var(--text-primary);
  top: 50%;
  left: 50%;
  transition: all 0.3s ease;
}

.plus::after {
  width: 15px;
  height: 2px;
  transform: translate(-50%, -50%);
}

.plus::before {
  width: 2px;
  height: 15px;
  transform: translate(-50%, -50%);
}
</style>
