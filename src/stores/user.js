import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userAPI } from '@/services/api'
import { useAuthStore } from './auth'

export const useUserStore = defineStore('user', () => {
  const balance = ref({
    total: 0,
    real: 0,
    bonus: 0,
    freeSpins: 0,
    currency: 'USD'
  })
  const balanceUpdateInterval = ref(null)

  // Получение баланса
  const fetchBalance = async () => {
    const authStore = useAuthStore()

    // authStore.token это ref, нужно получить его значение
    const tokenValue = authStore.token

    if (!tokenValue) {
      return
    }

    try {
      const response = await userAPI.getBalance(tokenValue)
      // API возвращает массив балансов для разных валют
      const balances = response.data.data || []

      // Ищем баланс в USD (или берем первый)
      const usdBalance = balances.find(b => b.attributes.currency === 'USD') || balances[0]

      if (usdBalance) {
        const attrs = usdBalance.attributes

        balance.value = {
          total: attrs.available + attrs['in-play'] + attrs.bonus,
          real: attrs.available,
          bonus: attrs.bonus,
          freeSpins: 0, // API не возвращает free spins в этом endpoint
          currency: attrs.currency
        }
      }
    } catch (error) {
      console.error('Fetch balance error:', error)
      if (error.response) {
        console.error('Error response:', error.response.data)
      }
    }
  }

  // Запуск автообновления баланса
  const startBalanceUpdate = () => {
    // Получаем баланс сразу
    fetchBalance()

    // Очищаем предыдущий интервал, если есть
    if (balanceUpdateInterval.value) {
      clearInterval(balanceUpdateInterval.value)
    }

    // Обновляем баланс каждые 30 секунд
    balanceUpdateInterval.value = setInterval(() => {
      fetchBalance()
    }, 30000) // 30 секунд = 30000 миллисекунд
  }

  // Остановка обновления баланса
  const stopBalanceUpdate = () => {
    if (balanceUpdateInterval.value) {
      clearInterval(balanceUpdateInterval.value)
      balanceUpdateInterval.value = null
    }
  }

  // Сброс данных
  const reset = () => {
    balance.value = {
      total: 0,
      real: 0,
      bonus: 0,
      freeSpins: 0,
      currency: 'USD'
    }
    stopBalanceUpdate()
  }

  return {
    balance,
    fetchBalance,
    startBalanceUpdate,
    stopBalanceUpdate,
    reset
  }
})
