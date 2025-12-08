import authApi from '@/api/AuthApi'
import router from '@/router'
import type { AuthResponse, AuthStart, IUser } from '@/types/main'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const useUserStore = defineStore('userStore', () => {
  const isAuth = ref<boolean>(false)
  const user = ref<IUser | null>(null)
  const tempId = ref<number | null>(null)
  const resendCooldownCode = ref<string>('')
  const isLoading = ref<boolean>(false)
  const err = ref<string>('')
  const isRegForm = ref<boolean>(false)

  const titleAuthForm = computed(() => {
    if (tempId.value) return 'Код из письма'
    return isRegForm.value ? 'Регистрация' : 'Вход'
  })

  const buttonText = computed(() => {
    return !tempId.value && (isRegForm.value ? 'Войти' : 'Зарегистрироваться')
  })

  const removeTempId = () => {
    tempId.value = null
    resendCooldownCode.value = ''
  }

  const toggleReg = () => {
    isRegForm.value = !isRegForm.value
  }

  const clearErr = () => {
    err.value = ''
  }

  const setNewErr = (newErr: string) => {
    err.value = newErr
  }

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const handleAuthSuccess = (response: AuthResponse) => {
    localStorage.setItem('token', response.accessToken)
    user.value = response.user
    isAuth.value = true
    tempId.value = null
  }

  const handleVerificationStart = (response: AuthStart) => {
    tempId.value = response.tempUserId
    resendCooldownCode.value = response.resendCooldown
  }

  const loginStart = async (email: string, password: string) => {
    try {
      setLoading(true)
      const res = await authApi.loginStart(email, password)
      handleVerificationStart(res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const clearAuth = () => {
    localStorage.removeItem('token')
    user.value = null
    isAuth.value = false
    tempId.value = null
    resendCooldownCode.value = ''
  }

  const loginVerify = async (tempUserId: number, code: string) => {
    try {
      setLoading(true)
      const res = await authApi.loginVerify(tempUserId, code)
      handleAuthSuccess(res.data)
    } catch (error) {
      console.log(error)
      router.push({ name: 'auth' })
    } finally {
      setLoading(false)
    }
  }

  const registrationStart = async (email: string, loginText: string, password: string) => {
    try {
      setLoading(true)
      const res = await authApi.registrationStart(email, loginText, password)
      console.log(res)
      handleVerificationStart(res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  const registrationVerify = async (tempUserId: number, code: string) => {
    try {
      setLoading(true)
      const res = await authApi.registrationVerify(tempUserId, code)
      handleAuthSuccess(res.data)
    } catch (error) {
      console.log(error)
      router.push({ name: 'auth' })
    } finally {
      setLoading(false)
    }
  }
  const resendVerificationCode = async (tempUserId: number) => {
    try {
      setLoading(true)
      const res = await authApi.resendVerificationCode(tempUserId)
      handleVerificationStart(res.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  const logout = async () => {
    try {
      setLoading(true)
      await authApi.logout()
      clearAuth()
      router.push({ name: 'auth' })
    } catch (error) {
      console.log(error)
      router.push({ name: 'auth' })
    } finally {
      setLoading(false)
    }
  }
  const checkAuth = async () => {
    try {
      setLoading(true)
      const res = await authApi.refresh()
      handleAuthSuccess(res.data)
    } catch (error) {
      console.log(error)
      router.push({ name: 'auth' })
      clearAuth()
    } finally {
      setLoading(false)
    }
  }

  return {
    isAuth,
    user,
    resendCooldownCode,
    isLoading,
    tempId,
    isRegForm,

    titleAuthForm,
    buttonText,

    loginStart,
    loginVerify,
    registrationStart,
    resendVerificationCode,
    registrationVerify,
    logout,
    checkAuth,
    removeTempId,
    setNewErr,
    clearErr,
    toggleReg,
  }
})

export default useUserStore
