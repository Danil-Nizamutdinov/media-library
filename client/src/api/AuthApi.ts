import { type AxiosResponse } from 'axios'
import type { AuthResponse, AuthStart } from '@/types/main'
import api from './index'

const authApi = {
  async loginStart(email: string, password: string): Promise<AxiosResponse<AuthStart>> {
    return api.post<AuthStart>('auth/login/start', { email, password })
  },

  async loginVerify(tempUserId: number, code: string): Promise<AxiosResponse<AuthResponse>> {
    return api.post<AuthResponse>('auth/login/verify', {
      tempUserId,
      code,
    })
  },

  async registrationStart(
    email: string,
    login: string,
    password: string,
  ): Promise<AxiosResponse<AuthStart>> {
    return api.post<AuthStart>('auth/registration/start', {
      login,
      password,
      email,
    })
  },

  async resendVerificationCode(tempUserId: number): Promise<AxiosResponse<AuthStart>> {
    return api.post<AuthStart>('auth/registration/resend_code', {
      tempUserId,
    })
  },

  async registrationVerify(tempUserId: number, code: string): Promise<AxiosResponse<AuthResponse>> {
    return api.post<AuthResponse>('auth/registration/verify', {
      tempUserId,
      code,
    })
  },

  async logout(): Promise<void> {
    return api.post('auth/logout')
  },
  async refresh(): Promise<AxiosResponse<AuthResponse>> {
    return api.get<AuthResponse>('auth/refresh')
  },
}

export default authApi
