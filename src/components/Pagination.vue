<template>
  <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 px-4">
    <!-- Кнопка "Предыдущая" -->
    <button
      :disabled="currentPage === 1"
      class="w-full sm:w-auto px-4 py-2 bg-dark-card text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 text-sm sm:text-base"
      @click="$emit('prev')"
    >
      <span class="hidden sm:inline">← Предыдущая</span>
      <span class="sm:hidden">←</span>
    </button>

    <!-- Информация о странице -->
    <div class="flex flex-col sm:flex-row items-center gap-2 text-sm sm:text-base">
      <div class="flex items-center gap-2">
        <span class="text-gray-400">Страница</span>
        <input
          :max="totalPages"
          :value="currentPage"
          class="w-14 sm:w-16 px-2 py-1 bg-dark-card text-white text-center rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          min="1"
          type="number"
          @change="handlePageInput"
        />
        <span class="text-gray-400">из {{ totalPages }}</span>
      </div>
      <span class="text-gray-500 text-xs sm:text-sm">(всего: {{ totalCount }})</span>
    </div>

    <!-- Кнопка "Следующая" -->
    <button
      :disabled="currentPage === totalPages"
      class="w-full sm:w-auto px-4 py-2 bg-dark-card text-white rounded-lg hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200 text-sm sm:text-base"
      @click="$emit('next')"
    >
      <span class="hidden sm:inline">Следующая →</span>
      <span class="sm:hidden">→</span>
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  currentPage: {
    type: Number,
    required: true
  },
  totalPages: {
    type: Number,
    required: true
  },
  totalCount: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['prev', 'next', 'goToPage'])

const handlePageInput = event => {
  const page = parseInt(event.target.value)
  if (page >= 1 && page <= props.totalPages) {
    emit('goToPage', page)
  }
}
</script>
