<script setup lang="ts">
import { practitioner } from '~/data/practitioner'

const navigation = [
  { label: 'Accueil', to: '/' },
  { label: "L'ostéopathie", to: '/osteopathie' },
  { label: 'Parcours & formations', to: '/parcours' },
  { label: 'Cabinet & accès', to: '/cabinet' },
  { label: 'Tarifs', to: '/tarifs' },
  { label: 'Contact', to: '/contact' },
]

const mobileMenuOpen = ref(false)
</script>

<template>
  <header class="bg-white/90 backdrop-blur-sm border-b border-stone-100 sticky top-0 z-40">
    <nav class="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20" aria-label="Navigation principale">
      <!-- Logo / Nom -->
      <NuxtLink to="/" class="font-serif text-lg font-semibold text-stone-900 hover:text-sage-600 transition-colors shrink-0">
        {{ practitioner.name }}
        <span class="block text-xs font-sans font-normal text-stone-500">{{ practitioner.title }}</span>
      </NuxtLink>

      <!-- Navigation desktop -->
      <ul class="hidden lg:flex items-center gap-2" role="list">
        <li v-for="item in navigation" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="relative text-sm text-stone-600 hover:text-sage-700 px-3 py-1.5 rounded-lg transition-colors hover:bg-sage-50"
            active-class="text-sage-700 font-medium bg-sage-100"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>

      <!-- CTA desktop -->
      <a
        :href="practitioner.doctolib"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-doctolib hidden lg:inline-flex text-sm py-2 px-5 shrink-0"
        aria-label="Prendre rendez-vous sur Doctolib"
      >
        Rendez-vous
      </a>

      <!-- Burger mobile -->
      <button
        class="lg:hidden p-2 text-stone-600"
        :aria-expanded="mobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Ouvrir le menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <span class="block w-5 h-0.5 bg-current mb-1 transition-all" :class="{ 'rotate-45 translate-y-1.5': mobileMenuOpen }" />
        <span class="block w-5 h-0.5 bg-current mb-1 transition-all" :class="{ 'opacity-0': mobileMenuOpen }" />
        <span class="block w-5 h-0.5 bg-current transition-all" :class="{ '-rotate-45 -translate-y-1.5': mobileMenuOpen }" />
      </button>
    </nav>

    <!-- Menu mobile -->
    <Transition
      enter-active-class="transition-all duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" id="mobile-menu" class="lg:hidden border-t border-stone-100 bg-white pb-4">
        <ul class="section-container pt-4 space-y-3" role="list">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="block text-stone-700 hover:text-sage-700 hover:bg-sage-50 px-3 py-2 rounded-lg transition-colors"
              active-class="text-sage-700 font-medium bg-sage-100"
              @click="mobileMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
