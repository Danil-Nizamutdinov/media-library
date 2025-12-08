import { type AxiosResponse } from 'axios'
import api from './index'
import type { ICard } from '@/types/main'

const cardApi = {
  async getCards(): Promise<AxiosResponse<ICard[]>> {
    return api.get<ICard[]>('cards')
  },
  async getCardsInTab(tabId: number): Promise<AxiosResponse<ICard[]>> {
    return api.get<ICard[]>('cards/tab', { params: { tabId } })
  },
  async createCards(data: FormData): Promise<AxiosResponse<ICard>> {
    return api.post<ICard>('cards', data)
  },
}

export default cardApi
