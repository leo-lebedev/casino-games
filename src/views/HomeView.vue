<template>
  <div class="h-screen bg-dark-bg flex overflow-hidden">
    <MobileMenu />
    <Sidebar />
    <main class="flex-1 overflow-y-auto p-6 pt-16 lg:pt-6">
      <GamesGrid />
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import MobileMenu from '@/components/MobileMenu.vue'
import Sidebar from '@/components/Sidebar.vue'
import GamesGrid from '@/components/GamesGrid.vue'
import { useUserStore } from '@/stores/user'
import { useGamesStore } from '@/stores/games'

const userStore = useUserStore()
const gamesStore = useGamesStore()

onMounted(() => {
  // Запускаем обновление баланса
  userStore.startBalanceUpdate()

  // Загружаем список игр
  gamesStore.fetchGames()
})

onUnmounted(() => {
  // Останавливаем обновление баланса при уходе со страницы
  userStore.stopBalanceUpdate()
})
</script>
