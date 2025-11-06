<template>
  <div class="w-full max-w-md">
    <div class="bg-dark-card rounded-lg shadow-xl p-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-white mb-2">Poker Casino</h1>
        <p class="text-gray-400">Войдите в свой аккаунт</p>
      </div>

      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2" for="login"> Логин </label>
          <input
            id="login"
            v-model="formData.login"
            class="w-full px-4 py-3 bg-dark-bg border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Введите логин"
            required
            type="text"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2" for="password">
            Пароль
          </label>
          <input
            id="password"
            v-model="formData.password"
            class="w-full px-4 py-3 bg-dark-bg border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Введите пароль"
            required
            type="password"
          />
        </div>

        <div
          v-if="errorMessage"
          class="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg text-sm"
        >
          {{ errorMessage }}
        </div>

        <button
          :disabled="isLoading"
          class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center"
          type="submit"
        >
          <span v-if="!isLoading">Войти</span>
          <span v-else class="flex items-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                fill="currentColor"
              ></path>
            </svg>
            Вход...
          </span>
        </button>
      </form>

      <div class="mt-6 text-center text-sm text-gray-400">
        <p>Тестовые данные:</p>
        <p class="mt-1">Логин: <span class="text-white font-mono">richard</span></p>
        <p>Пароль: <span class="text-white font-mono">poker</span></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const formData = reactive({
  login: '',
  password: ''
})

const isLoading = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  isLoading.value = true
  errorMessage.value = ''

  const result = await authStore.login(formData.login, formData.password)

  if (result.success) {
    router.push('/home')
  } else {
    errorMessage.value = result.message
  }

  isLoading.value = false
}
</script>
