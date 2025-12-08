<script setup lang="ts">
defineProps<{ rating: number | null }>()
defineEmits(['onClick'])
</script>

<template>
  <div class="rating_buttons">
    <h1 class="rating_label">Оценка: {{ rating || 0 }}/10</h1>
    <div class="buttons">
      <button
        v-for="n in 10"
        :key="n"
        class="rating_btn"
        :class="{ active: rating === n }"
        @click.prevent="$emit('onClick', n)"
      >
        {{ n }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.rating_buttons {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.rating_label {
  color: var(--text-muted);
  font-weight: 600;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.rating_btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  font-weight: 600;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rating_btn:hover {
  border-color: var(--accent-blue);
  background: var(--accent-blue);
}

.rating_btn.active {
  background: rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.5);
}
</style>
