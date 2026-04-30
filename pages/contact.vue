<script setup lang="ts">
import { practitioner, cabinet } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: 'Contact & RDV',
  description: `Rendez-vous en ligne sur Doctolib ou par téléphone au ${practitioner.phone}. Cabinet à Le Crès (34920).`,
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-sage-50 py-20">
      <div class="section-container">
        <h1
          v-motion
          v-bind="fadeUpHero(0)"
          class="font-serif text-4xl md:text-5xl font-semibold text-stone-900 mb-4"
        >
          Contact & rendez-vous
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(120)"
          class="text-xl text-stone-600"
        >
          Prenez rendez-vous facilement en ligne ou par téléphone.
        </p>
      </div>
    </section>

    <!-- Contact -->
    <section class="py-20">
      <div class="section-container max-w-xl">
        <!-- Doctolib CTA principal -->
        <div
          v-motion
          v-bind="fadeInItem(0)"
          class="bg-sage-600 text-white rounded-2xl p-8 text-center mb-10"
        >
          <p class="text-sage-100 mb-2">Disponible 24h/24, 7j/7</p>
          <h2 class="font-serif text-2xl font-semibold mb-6">Prendre rendez-vous en ligne</h2>
          <a
            :href="practitioner.doctolib"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 bg-white text-sage-700 hover:bg-sage-50 font-semibold px-8 py-4 rounded-xl transition-colors shadow"
          >
            Ouvrir Doctolib
          </a>
        </div>

        <!-- Téléphone -->
        <div
          v-motion
          v-bind="fadeUpItem(80)"
          class="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm mb-6"
        >
          <h2 class="font-semibold text-stone-900 mb-3">Par téléphone</h2>
          <a
            :href="`tel:${practitioner.phoneE164}`"
            class="text-2xl font-semibold text-stone-900 hover:text-sage-600 transition-colors"
          >
            {{ practitioner.phone }}
          </a>
        </div>

        <!-- Adresse -->
        <div
          v-motion
          v-bind="fadeUpItem(160)"
          class="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm mb-6"
        >
          <h2 class="font-semibold text-stone-900 mb-3">Cabinet</h2>
          <address class="not-italic text-stone-600 space-y-1">
            <p>{{ cabinet.address }}</p>
            <p>{{ cabinet.zip }} {{ cabinet.city }}</p>
            <p class="text-sm text-stone-400">{{ cabinet.floor }}</p>
          </address>
          <NuxtLink to="/cabinet" class="text-sage-600 hover:text-sage-700 text-sm font-medium mt-3 inline-block">
            Voir le plan d'accès →
          </NuxtLink>
        </div>

        <!-- Urgences -->
        <div
          v-motion
          v-bind="fadeUpItem(240)"
          class="bg-red-50 border border-red-100 rounded-2xl p-6 text-sm text-stone-700"
        >
          <p class="font-semibold text-red-700 mb-1">Urgences médicales</p>
          <p>
            En cas d'urgence médicale, appelez le <strong>SAMU : 15</strong>
            ou les pompiers : <strong>18</strong>.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
