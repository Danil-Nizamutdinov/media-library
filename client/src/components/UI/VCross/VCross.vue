<script setup lang="ts"></script>

<template>
  <button class="cross" />
</template>

<style scoped>
.cross {
  position: relative;
  width: 18px;
  height: 18px;
}

.cross::before,
.cross::after {
  content: '';
  position: absolute;
  background: var(--text-primary);
  top: 50%;
  left: 50%;
  border-radius: 7px;
}

.cross::before {
  width: 100%;
  height: 2px;
  transform: translate(-50%, -50%) rotate(45deg);
}

.cross::after {
  width: 100%;
  height: 2px;
  transform: translate(-50%, -50%) rotate(-45deg);
}
</style>
