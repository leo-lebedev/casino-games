<template>
  <div>
    <h1 class="text-3xl font-bold text-white mb-6">Игры казино</h1>

    <!-- Загрузка -->
    <div v-if="gamesStore.loading" class="flex items-center justify-center py-20">
      <div class="text-center">
        <svg
          class="animate-spin h-12 w-12 text-blue-500 mx-auto mb-4"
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
        <p class="text-gray-400">Загрузка игр...</p>
      </div>
    </div>

    <!-- Ошибка -->
    <div
      v-else-if="gamesStore.error"
      class="bg-red-500/10 border border-red-500 text-red-500 px-6 py-4 rounded-lg"
    >
      {{ gamesStore.error }}
    </div>

    <!-- Сетка игр -->
    <div v-else>
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6"
      >
        <GameCard v-for="game in gamesStore.games" :key="game.id" :game="game" />
      </div>

      <!-- Пагинация -->
      <Pagination
        :current-page="gamesStore.currentPage"
        :total-count="gamesStore.totalCount"
        :total-pages="gamesStore.totalPages"
        @next="gamesStore.nextPage"
        @prev="gamesStore.prevPage"
        @go-to-page="gamesStore.goToPage"
      />
    </div>
  </div>
</template>

<script setup>
import { useGamesStore } from '@/stores/games'
import GameCard from '@/components/GameCard.vue'
import Pagination from '@/components/Pagination.vue'

const gamesStore = useGamesStore()
</script>
