<script setup lang="ts">
defineProps<{ modelValue: string; label?: string; wFull?: boolean }>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="input_wrapper">
    <label v-if="label" class="label">{{ label }}</label>
    <input
      class="input"
      :class="{ active: wFull }"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      v-bind="$attrs"
    />
  </div>
</template>

<style scoped>
.input {
  background: var(--bg-input);
  padding: 10px 15px;

  border: 1px solid var(--border-subtle);
  border-radius: 7px;

  transition: 0.2s ease;
}

.input.active {
  width: 100%;
}

.input:focus {
  border: 1px solid var(--accent-blue);
}

.label {
  display: block;
  color: var(--text-muted);
  font-weight: 600;
  margin-bottom: 5px;
}

.input_wrapper:focus-within .label {
  color: var(--accent-blue);
}
</style>
