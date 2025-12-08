import tabApi from '@/api/TabApi'
import type { ITab } from '@/types/main'
import { defineStore } from 'pinia'
import { ref } from 'vue'

const useTabStore = defineStore('tabStore', () => {
  const tabs = ref<ITab[] | null>(null)

  const getTabs = async () => {
    try {
      const res = await tabApi.getTabs()
      tabs.value = res.data
    } catch (error) {
      console.log(error)
    }
  }

  return { tabs, getTabs }
})

export default useTabStore
