<script setup lang="ts">
import { practitioner, cabinet } from '~/data/practitioner'
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <!-- CTA Doctolib sticky mobile -->
    <div class="fixed bottom-4 left-0 right-0 flex justify-center z-50 sm:hidden px-4">
      <a
        :href="practitioner.doctolib"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-doctolib shadow-lg w-full max-w-xs justify-center"
        aria-label="Prendre rendez-vous sur Doctolib"
      >
        Prendre rendez-vous
      </a>
    </div>
  </div>
</template>
