<script setup lang="ts">
import { practitioner, cabinet } from '~/data/practitioner'
</script>

<template>
  <footer class="bg-stone-900 text-stone-300 py-12 mt-auto">
    <div class="section-container">
      <div class="grid sm:grid-cols-3 gap-8">
        <!-- Identité -->
        <div>
          <p class="font-serif text-white text-lg font-semibold">{{ practitioner.name }}</p>
          <p class="text-sm mt-1">{{ practitioner.title }}</p>
          <p class="text-sm mt-4">N° RPPS : {{ practitioner.rpps }}</p>
        </div>

        <!-- Cabinet -->
        <div>
          <p class="text-white font-medium mb-2">Cabinet</p>
          <address class="not-italic text-sm space-y-1">
            <p>{{ cabinet.address }}</p>
            <p>{{ cabinet.zip }} {{ cabinet.city }}</p>
            <p>{{ cabinet.floor }}</p>
          </address>
        </div>

        <!-- Contact -->
        <div>
          <p class="text-white font-medium mb-2">Contact</p>
          <a
            :href="`tel:${practitioner.phoneE164}`"
            class="text-sm hover:text-white transition-colors block"
          >
            {{ practitioner.phone }}
          </a>
          <a
            :href="practitioner.doctolib"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm text-sage-400 hover:text-sage-300 transition-colors block mt-2"
          >
            Prendre rendez-vous →
          </a>
        </div>
      </div>

      <div class="border-t border-stone-700 mt-10 pt-6 text-xs text-stone-500 flex flex-wrap gap-4 justify-between">
        <p>&copy; {{ new Date().getFullYear() }} {{ practitioner.name }}. Tous droits réservés.</p>
        <p>Site réalisé à Le Crès, Hérault</p>
      </div>
    </div>
  </footer>
</template>
