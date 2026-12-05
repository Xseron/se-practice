<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <footer class="py-6 px-6 border-t border-border-custom">
    <div class="max-w-5xl mx-auto text-center">
      <p class="font-grotesk text-text-muted text-xs">{{ t('footer.copyright') }}</p>
    </div>
  </footer>
</template>
