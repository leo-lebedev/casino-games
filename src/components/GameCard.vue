<template>
  <div
    class="bg-dark-card rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
  >
    <div class="relative">
      <!-- Изображение игры -->
      <img
        :alt="game.title || game.name"
        :src="game.image || game.thumbnail || 'https://via.placeholder.com/300x200?text=Game'"
        class="w-full h-48 object-cover"
        @error="handleImageError"
      />

      <!-- Кнопка избранное -->
      <button
        class="absolute top-3 right-3 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors duration-200"
        @click="toggleFavorite"
      >
        <svg
          :class="isFavorite ? 'text-red-500 fill-red-500' : 'text-white'"
          class="w-6 h-6 transition-colors duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
          />
        </svg>
      </button>
    </div>

    <div class="p-4">
      <!-- Название игры -->
      <h3 class="text-white font-semibold text-lg mb-3 truncate">
        {{ game.title || game.name || 'Без названия' }}
      </h3>

      <!-- Кнопка Play -->
      <button
        :disabled="isLoading"
        class="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg transition duration-200 flex items-center justify-center"
        @click="handlePlay"
      >
        <span v-if="!isLoading" class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"
            />
          </svg>
          Play
        </span>
        <span v-else>
          <svg
            class="animate-spin h-5 w-5 text-white"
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
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGamesStore } from '@/stores/games'

const props = defineProps({
  game: {
    type: Object,
    required: true
  }
})

const gamesStore = useGamesStore()
const isLoading = ref(false)
const isFavorite = ref(false)

const handlePlay = async () => {
  isLoading.value = true

  const result = await gamesStore.openGame(props.game.id)

  if (!result.success) {
    alert(result.message)
  }

  isLoading.value = false
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const handleImageError = event => {
  event.target.src = 'https://via.placeholder.com/300x200?text=Game+Image'
}
</script>
