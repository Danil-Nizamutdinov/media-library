import cardApi from '@/api/CardApi'
import type { ICard } from '@/types/main'
import { defineStore } from 'pinia'
import { ref } from 'vue'

const useCardStore = defineStore('cardStore', () => {
  const cards = ref<ICard[]>([])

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

  return { cards, getCards, createCards, getCardsInTab }
})

export default useCardStore
