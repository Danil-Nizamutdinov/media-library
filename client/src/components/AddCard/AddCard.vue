<script setup lang="ts">
import { ref } from 'vue'
import VInput from '../UI/VInput/VInput.vue'
import VCross from '../UI/VCross/VCross.vue'
import VButton from '../UI/VButton/VButton.vue'
import VRating from '../VRating/VRating.vue'
import InputFile from '../InputFile/InputFile.vue'
import useTabStore from '@/stores/tabStore'
import useCardStore from '@/stores/cardStore'

const title = ref<string>('')
const description = ref<string>('')

const totalParts = ref<string>('')
const currentParts = ref<string>('')

const rating = ref<number | null>(null)
const tabId = ref<number | null>(null)

const hasParts = ref<boolean>(false)

const posterFile = ref<File | null>(null)

const tabStore = useTabStore()
const cardStore = useCardStore()

defineEmits(['close'])

const changeRating = (value: number) => {
  rating.value = value
}

const setPosterFile = (file: File | null) => {
  posterFile.value = file
}

const setTabId = (value: number) => {
  tabId.value = tabId.value === value ? null : value
}

const addCard = async () => {
  if (!posterFile.value) return alert('добавте постер')
  if (!rating.value) return alert('поставте рейтинг')
  if (!title.value) return alert('добавте название')

  const formData: FormData = new FormData()
  formData.append('title', title.value)
  formData.append('rating', `${rating.value}`)
  formData.append('poster', posterFile.value)
  formData.append('description', description.value)
  formData.append('totalParts', totalParts.value)
  formData.append('currentPart', currentParts.value)
  formData.append('tabId', `${tabId.value ? tabId.value : ''}`)

  cardStore.createCards(formData)
}
</script>

<template>
  <div>
    <form class="form">
      <header class="form_header">
        <h1>Add New Media</h1>
        <VCross @click.prevent="$emit('close')" />
      </header>
      <main class="form_body">
        <VInput v-model="title" label="Название" wFull />
        <VInput v-model="description" label="Описание" wFull />
        <InputFile @setPosterFile="setPosterFile" :posterFile="posterFile" />

        <label class="parts_label" @click.stop>
          <input type="checkbox" v-model="hasParts" class="checkbox" />
          <div class="toggle_track">
            <div class="toggle_thumb" :class="{ active: hasParts }"></div>
          </div>
          <span>Добавить части/серии</span>
        </label>

        <div v-if="hasParts" class="parts_wrapper">
          <VInput v-model="totalParts" label="Всего частей" wFull type="number" />
          <VInput v-model="currentParts" label="Текущая часть" wFull type="number" />
        </div>

        <div class="collection">
          <h1 class="label_title">Add to Collections</h1>
          <div class="collection_wrapper">
            <button
              v-for="tab in tabStore.tabs"
              :key="tab.id"
              class="collection_btn"
              :class="{ active: tabId === tab.id }"
              @click.prevent="setTabId(tab.id)"
            >
              {{ tab.name }}
            </button>
          </div>
        </div>

        <VRating :rating="rating" @onClick="changeRating" />
      </main>

      <footer class="form_footer">
        <VButton variant="dark" type="button" @click="$emit('close')">Cancel</VButton>
        <VButton variant="light" type="submit" @click.prevent="addCard">Add Media</VButton>
      </footer>
    </form>
  </div>
</template>

<style scoped>
.collection {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.collection_wrapper {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.collection_btn {
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  padding: 10px 15px;
  border-radius: 7px;
}

.collection_btn.active {
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.5);
}

.label_title {
  color: var(--text-muted);
  font-weight: 600;
}

.parts_wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.5);
  border-radius: 7px;
  padding: 20px;
}

.parts_label {
  display: flex;
  align-items: center;
  gap: 10px;

  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  border-radius: 7px;
  padding: 10px 15px;

  transition: 0.2s ease;
  width: 100%;

  cursor: pointer;
}

.toggle_track {
  position: relative;
  width: 44px;
  height: 24px;
  border: 2px solid var(--border-subtle);
  border-radius: 12px;
  transition: 0.3s ease;
}

.toggle_thumb {
  position: absolute;
  width: 15px;
  height: 15px;
  background: var(--text-primary);
  border-radius: 50%;
  top: 2px;
  left: 2px;
  transition: 0.3s ease;
}

.toggle_thumb.active {
  transform: translateX(20px);
  background: var(--accent-blue);
}

.checkbox {
  display: none;
}

.form {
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

.form_header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-subtle);
  padding-bottom: 15px;
}

.form_body {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px 10px;

  height: 90%;
  overflow: auto;
}

.form_footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 10px;
  border-top: 1px solid var(--border-subtle);
}

@media (min-width: 425px) {
  .form {
    max-width: 90%;
  }
}

@media (min-width: 768px) {
  .form {
    max-width: 670px;
  }
}
</style>
