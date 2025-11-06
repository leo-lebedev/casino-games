<template>
  <aside class="hidden lg:flex w-64 h-full bg-dark-sidebar text-white p-6 flex-col flex-shrink-0">
    <UserProfile />
    <BalanceInfo />
    <LogoutButton />
  </aside>
</template>

<script setup>
import UserProfile from '@/components/UserProfile.vue'
import BalanceInfo from '@/components/BalanceInfo.vue'
import LogoutButton from '@/components/LogoutButton.vue'
</script>
