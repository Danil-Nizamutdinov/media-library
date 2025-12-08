<script setup lang="ts">
import { apiUrlStatic } from '@/api'
import useCardStore from '@/stores/cardStore'
import VCross from '../UI/VCross/VCross.vue'
import { storeToRefs } from 'pinia'

defineEmits(['close'])

const cardStore = useCardStore()
const { currentCard } = storeToRefs(cardStore)
</script>

<template>
  <div class="card_wrapper">
    <header class="header">
      <h1>Media Details</h1>
      <div class="header_actions">
        <img src="@/assets/edit.svg" alt="edit" />
        <img src="@/assets/del.svg" alt="delete" />
        <VCross @click="$emit('close')" />
      </div>
    </header>
    <main v-if="currentCard" class="main">
      <div class="img_wrapper">
        <img :src="apiUrlStatic + currentCard.poster" alt="poster" />
      </div>

      <div class="info">
        <div>
          <h1 class="title">{{ currentCard.title }}</h1>
        </div>
        <div>
          <h2 class="second_title">Rating</h2>
          <p>rating {{ currentCard.rating }}/10</p>
        </div>
        <div class="progress" v-if="currentCard.currentPart && currentCard.totalParts">
          <h2 class="second_title">
            <img src="@/assets/progress.svg" alt="icon" />
            <span>Progess</span>
          </h2>
          <p>Часть {{ currentCard.currentPart }} из {{ currentCard.totalParts }}</p>
        </div>
        <div v-if="currentCard.description">
          <h2 class="second_title">My Notes</h2>
          <p class="description">{{ currentCard.description }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.card_wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 95%;
  max-height: 90vh;

  border: 1px solid var(--border-subtle);
  border-radius: 7px;

  background: var(--bg-elevated);

  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid var(--border-subtle);
  padding: 15px 20px;
}

.header_actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.main {
  gap: 20px;

  padding: 20px;

  height: 90%;
  overflow: auto;
}

.img_wrapper {
  position: relative;

  aspect-ratio: 2/3;

  max-width: 260px;
  height: 100%;

  border: 1px solid var(--border-subtle);
  border-radius: 10px;

  margin: 0 auto;
  margin-bottom: 20px;
}

.img_wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.title {
  font-size: 16px;
  font-weight: 500;
}

.second_title {
  color: var(--text-muted);
  font-weight: 400;
  margin-bottom: 5px;
  font-size: 13px;

  display: flex;
  gap: 5px;
}

.progress {
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid #3b82f680;
  border-radius: 10px;
  padding: 15px;
}

.description {
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  padding: 15px;
  border-radius: 10px;
}

@media (min-width: 425px) {
  .card_wrapper {
    max-width: 90%;
  }
}

@media (min-width: 768px) {
  .card_wrapper {
    max-width: 760px;
  }

  .main {
    display: flex;
  }

  .img_wrapper {
    margin: 0;
  }
}
</style>
