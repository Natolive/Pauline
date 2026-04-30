<script setup lang="ts">
import { practitioner, cabinet, pricing, paymentMethods, schedule, DAY_LABELS } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: 'Ostéopathe D.O. à Le Crès',
  description: 'Ostéopathe D.O. à Le Crès (34920). Adultes, nourrissons, femmes enceintes, sportifs. Prise de RDV sur Doctolib.',
})

const populations = [
  { label: 'Nourrissons & bébés', icon: '👶' },
  { label: 'Femmes enceintes', icon: '🤱' },
  { label: 'Sportifs', icon: '🏃' },
  { label: 'Adultes & seniors', icon: '🧘' },
  { label: 'Animaux', icon: '🐾' },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="bg-gradient-to-b from-sage-50 to-cream py-20 md:py-32">
      <div class="section-container text-center">
        <p
          v-motion
          v-bind="fadeUpHero(0)"
          class="text-sage-600 font-medium mb-4"
        >
          {{ cabinet.city }} — {{ cabinet.department }}
        </p>
        <h1
          v-motion
          v-bind="fadeUpHero(100)"
          class="font-serif text-4xl md:text-6xl font-semibold text-stone-900 mb-4"
        >
          {{ practitioner.name }}
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(200)"
          class="text-xl text-stone-600 mb-10"
        >
          {{ practitioner.title }}
        </p>
        <div
          v-motion
          v-bind="fadeUpHero(320)"
          class="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            :href="practitioner.doctolib"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-doctolib text-base px-8 py-4 shadow-md"
          >
            Prendre rendez-vous sur Doctolib
          </a>
          <a
            :href="`tel:${practitioner.phoneE164}`"
            class="inline-flex items-center justify-center gap-2 border border-stone-300 text-stone-700 hover:border-sage-400 hover:text-sage-700 font-medium px-8 py-4 rounded-xl transition-colors"
          >
            {{ practitioner.phone }}
          </a>
        </div>
      </div>
    </section>

    <!-- Approche -->
    <section class="py-20">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title text-center"
        >
          Une approche globale du corps
        </h2>
        <p
          v-motion
          v-bind="fadeUpItem(80)"
          class="text-stone-600 text-lg leading-relaxed text-center max-w-2xl mx-auto"
        >
          L'ostéopathie traite le corps dans sa globalité, en cherchant et corrigeant les restrictions
          de mobilité des structures anatomiques. Sans médicaments, cette médecine manuelle vise à
          rétablir l'équilibre naturel de l'organisme.
        </p>
        <div
          v-motion
          v-bind="fadeUpItem(160)"
          class="mt-6 text-center"
        >
          <NuxtLink to="/osteopathie" class="text-sage-600 hover:text-sage-700 font-medium underline-offset-4 hover:underline">
            En savoir plus sur l'ostéopathie →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Populations -->
    <section class="py-16 bg-stone-50">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title text-center"
        >
          Pour qui ?
        </h2>
        <ul class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mt-8" role="list">
          <li
            v-for="(pop, i) in populations"
            :key="pop.label"
            v-motion
            v-bind="fadeInItem(i * 70)"
            class="flex flex-col items-center gap-3 p-4 bg-white rounded-2xl shadow-sm"
          >
            <span class="text-4xl" aria-hidden="true">{{ pop.icon }}</span>
            <span class="text-sm text-center font-medium text-stone-700">{{ pop.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Tarifs & Horaires -->
    <section class="py-20">
      <div class="section-container grid md:grid-cols-2 gap-16">
        <!-- Tarifs -->
        <div>
          <h2
            v-motion
            v-bind="fadeUpItem(0)"
            class="section-title"
          >
            Tarifs
          </h2>
          <ul class="space-y-3" role="list">
            <li
              v-for="(item, i) in pricing"
              :key="item.label"
              v-motion
              v-bind="fadeUpItem(i * 80)"
              class="flex justify-between items-center py-3 border-b border-stone-100"
            >
              <span class="text-stone-700">{{ item.label }}</span>
              <span class="font-semibold text-stone-900">{{ item.price }} €</span>
            </li>
          </ul>
          <p
            v-motion
            v-bind="fadeUpItem(200)"
            class="text-sm text-stone-500 mt-4"
          >
            Paiement : {{ paymentMethods.join(', ') }}<br>
            Non remboursé par l'Assurance Maladie
          </p>
          <NuxtLink to="/tarifs" class="text-sage-600 hover:text-sage-700 text-sm font-medium mt-3 inline-block">
            En savoir plus →
          </NuxtLink>
        </div>

        <!-- Horaires -->
        <div>
          <h2
            v-motion
            v-bind="fadeUpItem(0)"
            class="section-title"
          >
            Horaires
          </h2>
          <dl class="space-y-2">
            <template v-for="(day, key) in schedule" :key="key">
              <div class="flex justify-between text-sm py-1.5 border-b border-stone-100">
                <dt class="font-medium text-stone-700">{{ DAY_LABELS[key] }}</dt>
                <dd v-if="day" class="text-stone-600">
                  {{ day.open }} – {{ day.close }}
                  <span v-if="day.break" class="text-stone-400">(pause {{ day.break.from }}–{{ day.break.to }})</span>
                </dd>
                <dd v-else class="text-stone-400 italic">Fermé</dd>
              </div>
            </template>
          </dl>
        </div>
      </div>
    </section>

    <!-- CTA final -->
    <section class="py-20 bg-sage-600 text-white text-center">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="font-serif text-3xl font-semibold mb-4"
        >
          Prêt(e) à consulter ?
        </h2>
        <p
          v-motion
          v-bind="fadeUpItem(80)"
          class="text-sage-100 mb-8 text-lg"
        >
          Prenez rendez-vous en ligne directement sur Doctolib, disponible 24h/24.
        </p>
        <a
          v-motion
          v-bind="fadeUpItem(160)"
          :href="practitioner.doctolib"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 bg-white text-sage-700 hover:bg-sage-50 font-semibold px-8 py-4 rounded-xl transition-colors shadow"
        >
          Prendre rendez-vous sur Doctolib
        </a>
      </div>
    </section>
  </div>
</template>
