<template>
  <div class="bg-dark-bg rounded-lg p-4 text-center">
    <p class="text-gray-400 text-sm mb-1">{{ label }}</p>
    <p class="text-2xl font-bold">{{ formattedValue }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  }
})

const formattedValue = computed(() => {
  // Если валюта не указана (например, для Free spins), просто форматируем число
  if (!props.currency) {
    // Форматируем с пробелами вместо запятых
    return new Intl.NumberFormat('ru-RU').format(props.value)
  }

  // Форматируем как валюту с пробелами
  const formatted = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: props.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(props.value)

  // Заменяем символ валюты на $ для USD
  return formatted.replace(/USD/g, '$').replace(/\u00A0/g, ' ')
})
</script>
