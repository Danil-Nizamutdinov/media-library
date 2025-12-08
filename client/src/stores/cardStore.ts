import cardApi from '@/api/CardApi'
import type { ICard } from '@/types/main'
import { defineStore } from 'pinia'
import { ref } from 'vue'

const useCardStore = defineStore('cardStore', () => {
  const cards = ref<ICard[]>([])
  const currentCard = ref<ICard | null>(null)

  const createCards = async (formData: FormData) => {
    try {
      const res = await cardApi.createCards(formData)
      console.log(res)
      cards.value.push(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  const getCards = async () => {
    try {
      const res = await cardApi.getCards()
      cards.value = res.data
    } catch (error) {
      console.log(error)
    }
  }

  const getCardsInTab = async (tabId: number) => {
    try {
      const res = await cardApi.getCardsInTab(tabId)
      cards.value = res.data
    } catch (error) {
      console.log(error)
    }
  }

  const setCard = (card: ICard) => {
    currentCard.value = card
  }

  return { cards, currentCard, getCards, createCards, getCardsInTab, setCard }
})

export default useCardStore
