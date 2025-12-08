<script setup lang="ts"></script>

<template>
  <div class="menu">
    <span />
  </div>
</template>

<style scoped>
.menu {
  width: 24px;
  height: 24px;
  position: relative;
  cursor: pointer;
}

.menu span {
  top: 50%;
  transform: translateY(-50%);
}

.menu span::before,
span::after,
span {
  content: '';
  position: absolute;
  width: 100%;
  height: 2px;
  background-color: #fff;
  border-radius: 7px;
}

.menu span::before {
  top: -7px;
}

.menu span::after {
  bottom: -7px;
}
</style>
