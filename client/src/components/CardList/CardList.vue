<script setup lang="ts">
import { apiUrlStatic } from '@/api'
import useCardStore from '@/stores/cardStore'
import { computed, ref, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import VModal from '../UI/VModal/VModal.vue'
import VCard from '../VCard/VCard.vue'
import type { ICard } from '@/types/main'

const isCard = ref<boolean>(false)

const route = useRoute()
const cardStore = useCardStore()

const cardId = computed(() => route.params.id)

const openCard = (card: ICard) => {
  cardStore.setCard(card)
  isCard.value = true
}

const closeCard = () => {
  isCard.value = false
}

watchEffect(() => {
  if (cardId.value) {
    cardStore.getCardsInTab(Number(cardId.value))
  } else {
    cardStore.getCards()
  }
})
</script>

<template>
  <div class="wrapper">
    <div v-for="card in cardStore.cards" :key="card.id" class="card" @click="openCard(card)">
      <img :src="apiUrlStatic + card.poster" alt="poster" class="img" />
      <div class="card_info">
        <p>{{ card.title }}</p>
      </div>
      <span class="rating">
        <img src="@/assets/star.svg" alt="rating" />
        {{ card.rating }}
      </span>
    </div>
    <VModal @close="closeCard" :isModal="isCard">
      <VCard @close="closeCard" />
    </VModal>
  </div>
</template>

<style scoped>
.wrapper {
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.card {
  position: relative;

  aspect-ratio: 2/3;

  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;

  border: 1px solid var(--border-subtle);
  border-radius: 10px;

  background: var(--bg-elevated);

  cursor: pointer;

  transition: 0.2s ease;
}

.card:hover {
  transform: scale(1.05);
  border-color: var(--accent-blue);
}

.img {
  width: 100%;
  height: 100%;

  border-top-left-radius: 10px;
  border-top-right-radius: 10px;

  border-bottom: 1px solid var(--border-subtle);

  object-fit: cover;
}

.card_info {
  padding: 10px;
  font-weight: 500;
}

.rating {
  position: absolute;
  top: 10px;
  right: 10px;

  padding: 5px 10px;

  font-weight: 500;
  font-size: 16px;

  border-radius: 15px;

  background: rgba(0, 0, 0, 0.6);

  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
