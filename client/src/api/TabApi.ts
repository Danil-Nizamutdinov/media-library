import { type AxiosResponse } from 'axios'
import api from './index'
import type { ITab } from '@/types/main'

const tabApi = {
  async getTabs(): Promise<AxiosResponse<ITab[]>> {
    return api.get<ITab[]>('tabs')
  },
}

export default tabApi
