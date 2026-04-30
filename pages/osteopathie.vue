<script setup lang="ts">
import { practitioner } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: "L'ostéopathie",
  description: "Définition, indications et populations concernées par l'ostéopathie. Cabinet à Le Crès (34920).",
})

const indications = [
  'Maux de dos, lombalgies, cervicalgies',
  'Entorses, traumatismes sportifs',
  'Migraines, céphalées',
  'Stress, troubles du sommeil',
  'Règles douloureuses',
  'Troubles digestifs',
  'Suivi grossesse & post-partum',
  'Coliques du nourrisson, plagiocéphalie',
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-sage-50 py-20">
      <div class="section-container">
        <h1
          v-motion
          v-bind="fadeUpHero(0)"
          class="font-serif text-4xl md:text-5xl font-semibold text-stone-900 mb-6"
        >
          L'ostéopathie
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(120)"
          class="text-xl text-stone-600 max-w-2xl leading-relaxed"
        >
          Une médecine manuelle qui traite le corps dans sa globalité, sans médicaments.
        </p>
      </div>
    </section>

    <!-- Définition -->
    <section class="py-20">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Qu'est-ce que l'ostéopathie ?
        </h2>
        <div class="space-y-4 text-stone-600 leading-relaxed">
          <p
            v-motion
            v-bind="fadeUpItem(80)"
          >
            L'ostéopathie est une discipline de santé manuelle qui considère le corps humain comme
            un tout indissociable. L'ostéopathe cherche et corrige les restrictions de mobilité des
            structures anatomiques (os, muscles, organes, fascias) susceptibles d'entraîner des
            dysfonctionnements.
          </p>
          <p
            v-motion
            v-bind="fadeUpItem(160)"
          >
            Cette approche globale vise à rétablir l'équilibre naturel de l'organisme et à
            favoriser sa capacité d'auto-guérison. Elle s'inscrit dans une démarche à la fois
            préventive et curative.
          </p>
        </div>
      </div>
    </section>

    <!-- Indications -->
    <section class="py-16 bg-stone-50">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Indications
        </h2>
        <ul class="grid sm:grid-cols-2 gap-3 mt-2" role="list">
          <li
            v-for="(indication, i) in indications"
            :key="indication"
            v-motion
            v-bind="fadeInItem(i * 60)"
            class="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm"
          >
            <span class="text-sage-500 mt-0.5" aria-hidden="true">✓</span>
            <span class="text-stone-700">{{ indication }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 text-center">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Besoin d'une consultation ?
        </h2>
        <a
          v-motion
          v-bind="fadeUpItem(100)"
          :href="practitioner.doctolib"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-doctolib text-base px-8 py-4"
        >
          Prendre rendez-vous sur Doctolib
        </a>
      </div>
    </section>
  </div>
</template>
