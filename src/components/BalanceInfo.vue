<template>
  <div class="flex-1 space-y-4">
    <BalanceItem
      :currency="userStore.balance.currency"
      :value="userStore.balance.total"
      label="Total balance"
    />

    <BalanceItem
      :currency="userStore.balance.currency"
      :value="userStore.balance.real"
      label="Real balance"
    />
    <BalanceItem
      :currency="userStore.balance.currency"
      :value="userStore.balance.bonus"
      label="Bonus balance"
    />
    <BalanceItem :value="userStore.balance.freeSpins" currency="" label="Free spins" />
  </div>
</template>

<script setup>
import { useUserStore } from '@/stores/user'
import BalanceItem from '@/components/BalanceItem.vue'

const userStore = useUserStore()
</script>
