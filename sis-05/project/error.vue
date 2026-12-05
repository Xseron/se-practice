<script setup lang="ts">
defineProps<{
  error: {
    statusCode: number
    message: string
  }
}>()

function handleBack() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="bg-bg-primary min-h-screen flex items-center justify-center px-6">
    <div class="text-center">
      <h1 class="font-grotesk font-bold text-6xl text-white mb-4">{{ error.statusCode }}</h1>
      <p class="font-grotesk text-text-muted text-lg mb-8">Page not found / Страница не найдена</p>
      <button class="px-6 py-2.5 border border-white/30 rounded font-grotesk font-medium text-white hover:bg-white/10 transition-colors" @click="handleBack">← Back / На главную</button>
    </div>
  </div>
</template>
