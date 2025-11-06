import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authAPI } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  const refreshToken = ref(localStorage.getItem('refreshToken') || null)
  const isAuthenticated = ref(!!token.value)
  const tokenRefreshInterval = ref(null)

  // Авторизация
  const login = async (username, password) => {
    try {
      const response = await authAPI.login(username, password)

      // Извлекаем данные из первого элемента массива
      const firstItem = response.data.data[0]

      const loginData = firstItem.attributes

      const extractedToken = loginData.token
      const extractedRefreshToken = loginData['refresh-token']

      if (!extractedToken) {
        console.error('ERROR: Token not found in response!')
        console.error('Full response.data:', response.data)
        return {
          success: false,
          message: 'Токен не найден в ответе сервера'
        }
      }

      token.value = extractedToken
      refreshToken.value = extractedRefreshToken
      isAuthenticated.value = true

      // Сохраняем в localStorage
      localStorage.setItem('token', token.value)
      localStorage.setItem('refreshToken', refreshToken.value)

      // Запускаем автообновление токена каждые 800 секунд
      startTokenRefresh()

      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      return {
        success: false,
        message: error.response?.data?.message || 'Ошибка авторизации'
      }
    }
  }

  // Обновление токена
  const updateToken = async () => {
    try {
      const response = await authAPI.refreshToken(refreshToken.value)

      // API возвращает данные в формате JSON:API
      const tokenData = response.data.data?.[0]?.attributes || {}

      token.value = tokenData.token
      refreshToken.value = tokenData['refresh-token']

      localStorage.setItem('token', token.value)
      localStorage.setItem('refreshToken', refreshToken.value)

      console.log('Token updated successfully')
    } catch (error) {
      console.error('Token refresh error:', error)
      // Пробрасываем ошибку для обработки в вызывающем коде
      throw error
    }
  }

  // Запуск автообновления токена
  const startTokenRefresh = () => {
    // Очищаем предыдущий интервал, если есть
    if (tokenRefreshInterval.value) {
      clearInterval(tokenRefreshInterval.value)
    }

    // Обновляем токен каждые 800 секунд (13 минут 20 секунд)
    tokenRefreshInterval.value = setInterval(async () => {
      try {
        await updateToken()
      } catch (error) {
        console.error('Auto token refresh failed, logging out', error)
        logout()
      }
    }, 800000) // 800 секунд = 800000 миллисекунд
  }

  // Выход
  const logout = () => {
    token.value = null
    refreshToken.value = null
    isAuthenticated.value = false

    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')

    // Останавливаем обновление токена
    if (tokenRefreshInterval.value) {
      clearInterval(tokenRefreshInterval.value)
      tokenRefreshInterval.value = null
    }
  }

  return {
    token,
    refreshToken,
    isAuthenticated,
    login,
    logout,
    updateToken,
    startTokenRefresh
  }
})
