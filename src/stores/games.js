import { defineStore } from 'pinia'
import { ref } from 'vue'
import { gamesAPI } from '@/services/api'
import { useAuthStore } from './auth'

export const useGamesStore = defineStore('games', () => {
  const games = ref([])
  const loading = ref(false)
  const error = ref(null)
  const currentPage = ref(1)
  const totalPages = ref(1)
  const totalCount = ref(0)
  const perPage = ref(20)

  // Получение списка игр
  const fetchGames = async (page = 1) => {
    loading.value = true
    error.value = null

    try {
      const response = await gamesAPI.getGames(page, perPage.value)
      // API возвращает данные в формате JSON:API
      const gamesData = response.data.data || []
      const meta = response.data.meta || {}

      // Обновляем метаданные пагинации
      currentPage.value = meta['current-page'] || page
      totalPages.value = meta['page-count'] || 1
      totalCount.value = meta['total-count'] || 0

      // Преобразуем данные в удобный формат
      games.value = gamesData.map(game => ({
        id: game.id,
        title: game.attributes.title,
        name: game.attributes.title,
        image: game.attributes.image,
        provider: game.attributes.provider,
        categories: game.attributes.categories,
        devices: game.attributes.devices,
        isFavorite: game.attributes['is-favorite'],
        isNew: game.attributes['is-new']
      }))
    } catch (err) {
      console.error('Fetch games error:', err)
      error.value = 'Ошибка загрузки игр'
    } finally {
      loading.value = false
    }
  }

  // Переход на следующую страницу
  const nextPage = () => {
    if (currentPage.value < totalPages.value) {
      fetchGames(currentPage.value + 1)
    }
  }

  // Переход на предыдущую страницу
  const prevPage = () => {
    if (currentPage.value > 1) {
      fetchGames(currentPage.value - 1)
    }
  }

  // Переход на конкретную страницу
  const goToPage = page => {
    if (page >= 1 && page <= totalPages.value) {
      fetchGames(page)
    }
  }

  // Открытие игры
  const openGame = async gameId => {
    const authStore = useAuthStore()

    if (!authStore.token) {
      return { success: false, message: 'Токен не найден' }
    }

    try {
      const response = await gamesAPI.openGame(gameId, authStore.token)

      // API возвращает URL в data[0].attributes['launch-options']['game-url']
      const sessionData = response.data.data?.[0]
      const launchOptions = sessionData?.attributes?.['launch-options']
      const gameUrl = launchOptions?.['game-url']

      if (gameUrl) {
        // Открываем игру в новом окне
        window.open(gameUrl, '_blank', 'width=1200,height=800')
        return { success: true }
      } else {
        console.error('Game URL not found in response:', response.data)
        return { success: false, message: 'URL игры не найден в ответе' }
      }
    } catch (err) {
      console.error('Open game error:', err)
      if (err.response) {
        console.error('Error response:', err.response.data)
      }
      return {
        success: false,
        message: err.response?.data?.message || 'Ошибка открытия игры'
      }
    }
  }

  return {
    games,
    loading,
    error,
    currentPage,
    totalPages,
    totalCount,
    perPage,
    fetchGames,
    nextPage,
    prevPage,
    goToPage,
    openGame
  }
})
