<script setup lang="ts">
import { ref } from 'vue'
import VCross from '../UI/VCross/VCross.vue'
import uploadIcon from '@/assets/upload.svg'

defineProps<{ posterFile: File | null }>()
const emits = defineEmits(['setPosterFile'])

const posterPreview = ref<string | null>(null)
const posterError = ref<string>('')

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) {
    emits('setPosterFile', null)
    posterPreview.value = null
    return
  }

  // Проверка типа файла
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  const maxSize = 5 * 1024 * 1024 // 5MB

  if (!allowedTypes.includes(file.type)) {
    posterError.value = 'Только JPG, PNG или WebP файлы'
    target.value = ''
    return
  }

  if (file.size > maxSize) {
    posterError.value = 'Файл слишком большой (макс. 5MB)'
    target.value = ''
    return
  }

  posterError.value = ''
  emits('setPosterFile', file)

  // Создание превью
  const reader = new FileReader()
  reader.onload = (e) => {
    posterPreview.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

const removePoster = () => {
  emits('setPosterFile', null)
  posterPreview.value = null
  posterError.value = ''
}
</script>

<template>
  <div class="poster_upload">
    <label class="poster_label">Постер (JPG, PNG, WebP)</label>

    <div v-if="posterPreview" class="poster_preview_container">
      <div class="preview_wrapper">
        <img :src="posterPreview" alt="Предпросмотр постера" class="poster_preview" />
        <button type="button" class="remove_poster" @click="removePoster"><VCross /></button>
      </div>
      <p class="file_info">
        {{ posterFile?.name }} ({{ (posterFile!.size / 1024 / 1024).toFixed(2) }} MB)
      </p>
    </div>

    <button v-else class="upload_zone" type="button">
      <input
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        @change="handleFileSelect"
        class="file_input"
        @click.stop="() => {}"
      />
      <div class="upload_content">
        <div class="upload_icon">
          <img :src="uploadIcon" alt="upload" />
        </div>
        <p class="upload_text">Нажмите для загрузки постера</p>
        <p class="upload_hint">JPG, PNG или WebP • макс. 5MB</p>
      </div>
    </button>

    <div v-if="posterError" class="error_message">{{ posterError }}</div>
  </div>
</template>

<style scoped>
.poster_upload {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.poster_label {
  color: var(--text-muted);
  font-weight: 600;
}

.upload_zone {
  position: relative;
  border: 1px solid var(--border-subtle);
  border-radius: 7px;
  padding: 40px 0;
  cursor: pointer;
  transition: all 0.2s;
  background: var(--bg-input);
}

.upload_zone:hover {
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.5);
}

.file_input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.upload_content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  pointer-events: none;
}

.upload_text {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  color: var(--text-primary);
}

.upload_hint {
  margin: 0;
  font-size: 14px;
  color: var(--text-muted);
}

/* Стили для превью постера */
.poster_preview_container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview_wrapper {
  position: relative;
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
}

.poster_preview {
  width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
}

.remove_poster {
  position: absolute;

  top: -10px;
  right: -10px;

  padding: 5px;

  border-radius: 50%;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);

  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: 0.2s ease;
}

.remove_poster:hover {
  background: var(--accent-red);
}

.file_info {
  margin: 0;
  color: var(--text-muted);
  text-align: center;
}
</style>
