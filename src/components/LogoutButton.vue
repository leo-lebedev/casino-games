<template>
  <button
    class="mt-6 w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
    @click="handleLogout"
  >
    Выйти
  </button>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const authStore = useAuthStore()
const userStore = useUserStore()

const handleLogout = () => {
  userStore.reset()
  authStore.logout()
  router.push('/login')
}
</script>
