import axios from 'axios'

const BASE_URL = 'https://poker.evenbetpoker.com/api/web'
const CLIENT_ID = 'default'

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Интерцептор для логирования ответов
apiClient.interceptors.response.use(
  response => {
    return response
  },
  error => {
    console.error(
      `API Error [${error.config?.method?.toUpperCase()} ${error.config?.url}]:`,
      error.response?.data || error.message
    )

    // Если получили 401 - токен невалидный, очищаем и редиректим
    if (error.response?.status === 401) {
      console.log('401 Unauthorized - clearing auth and redirecting to login')
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')

      // Редирект на страницу логина
      if (window.location.pathname !== '/') {
        window.location.href = '/'
      }
    }

    return Promise.reject(error)
  }
)

export const authAPI = {
  // Авторизация
  login(login, password) {
    return apiClient.post(
      '/v2/login',
      {
        clientId: CLIENT_ID,
        login,
        password
      },
      {
        params: { clientId: CLIENT_ID }
      }
    )
  },

  // Обновление токена
  refreshToken(refreshToken) {
    return apiClient.post(
      '/auth/token',
      {
        clientId: CLIENT_ID,
        refreshToken
      },
      {
        params: { clientId: CLIENT_ID }
      }
    )
  }
}

export const userAPI = {
  // Получение баланса
  getBalance(token) {
    return apiClient.get('/v2/users/me/balance', {
      params: {
        clientId: CLIENT_ID,
        auth: token
      }
    })
  }
}

export const gamesAPI = {
  // Получение списка игр с пагинацией
  getGames(page = 1, perPage = 20) {
    return apiClient.get('/v2/casino/games', {
      params: {
        clientId: CLIENT_ID,
        page: page,
        'per-page': perPage
      }
    })
  },

  // Открытие игры
  openGame(gameId, token) {
    return apiClient.post(
      `/v2/casino/games/${gameId}/session`,
      {
        clientId: CLIENT_ID,
        currency: 'USD'
      },
      {
        params: {
          clientId: CLIENT_ID,
          auth: token
        }
      }
    )
  }
}
