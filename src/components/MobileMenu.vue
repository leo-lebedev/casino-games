<template>
  <div>
    <!-- Кнопка открытия меню (только на мобильных) -->
    <button
      class="lg:hidden fixed top-4 left-4 z-40 p-2 bg-dark-sidebar text-white rounded-lg shadow-lg"
      @click="isOpen = true"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M4 6h16M4 12h16M4 18h16"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
        />
      </svg>
    </button>

    <!-- Overlay -->
    <div
      v-if="isOpen"
      class="lg:hidden fixed inset-0 bg-black/50 z-40"
      @click="isOpen = false"
    ></div>

    <!-- Sidebar для мобильных -->
    <transition
      enter-active-class="transition-transform duration-300"
      enter-from-class="-translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition-transform duration-300"
      leave-from-class="translate-x-0"
      leave-to-class="-translate-x-full"
    >
      <aside
        v-if="isOpen"
        class="lg:hidden fixed left-0 top-0 h-full w-64 bg-dark-sidebar text-white p-6 flex flex-col z-50 overflow-y-auto"
      >
        <!-- Кнопка закрытия -->
        <button class="self-end mb-4 p-2 hover:bg-gray-700 rounded-lg" @click="isOpen = false">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              d="M6 18L18 6M6 6l12 12"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
        </button>

        <UserProfile />
        <BalanceInfo />
        <LogoutButton @click="isOpen = false" />
      </aside>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UserProfile from '@/components/UserProfile.vue'
import BalanceInfo from '@/components/BalanceInfo.vue'
import LogoutButton from '@/components/LogoutButton.vue'

const isOpen = ref(false)
</script>
