<script setup lang="ts">
import { practitioner, trainings, experiences, publications } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: 'Parcours & formations',
  description: "Ostéopathe D.O. diplômée en 2020 à l'ISOGM-IFBO. Spécialisée nourrissons, femmes enceintes et ostéopathie animale.",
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
          {{ practitioner.name }}
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(120)"
          class="text-xl text-stone-600"
        >
          {{ practitioner.title }}
        </p>
      </div>
    </section>

    <!-- Diplôme -->
    <section class="py-20">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Formation initiale
        </h2>
        <div
          v-motion
          v-bind="fadeUpItem(100)"
          class="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm max-w-lg"
        >
          <p class="font-semibold text-stone-900">{{ practitioner.diploma.label }}</p>
          <p class="text-stone-600 mt-1">{{ practitioner.diploma.school }}</p>
          <p class="text-stone-400 text-sm mt-1">{{ practitioner.diploma.year }} — {{ practitioner.diploma.city }}</p>
        </div>
      </div>
    </section>

    <!-- Formations complémentaires -->
    <section class="py-16 bg-stone-50">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Formations complémentaires
        </h2>
        <ol class="relative border-l-2 border-sage-200 space-y-6 ml-3 mt-6" role="list">
          <li
            v-for="(training, i) in trainings"
            :key="`${training.year}-${training.label}`"
            v-motion
            v-bind="fadeUpItem(i * 80)"
            class="relative ml-6 pl-2"
          >
            <!-- Dot sur la ligne -->
            <span
              class="absolute -left-[1.85rem] top-1 w-3.5 h-3.5 bg-sage-400 rounded-full border-2 border-white ring-2 ring-sage-200"
              aria-hidden="true"
            />
            <!-- Contenu -->
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <time class="shrink-0 inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                {{ training.year }}
              </time>
              <p class="font-medium text-stone-900">{{ training.label }}</p>
            </div>
            <p class="text-sm text-stone-500 mt-0.5">{{ training.org }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Expériences -->
    <section class="py-20">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Expériences professionnelles
        </h2>
        <ul class="space-y-4 mt-2" role="list">
          <li
            v-for="(exp, i) in experiences"
            :key="`${exp.from}-${exp.location}`"
            v-motion
            v-bind="fadeUpItem(i * 80)"
            class="flex gap-4 items-start"
          >
            <span class="text-sm text-stone-400 w-24 shrink-0 pt-0.5">
              {{ exp.from }}{{ exp.to ? `–${exp.to}` : ' – auj.' }}
            </span>
            <div>
              <p class="font-medium text-stone-900">{{ exp.role }}</p>
              <p class="text-sm text-stone-500">{{ exp.location }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Publication -->
    <section class="py-16 bg-stone-50">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Publication
        </h2>
        <ul class="space-y-4" role="list">
          <li
            v-for="pub in publications"
            :key="pub.title"
            v-motion
            v-bind="fadeInItem(100)"
            class="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm"
          >
            <span class="text-xs font-semibold text-sage-600 uppercase tracking-wide">{{ pub.type }} — {{ pub.year }}</span>
            <p class="font-medium text-stone-900 mt-2 leading-snug">{{ pub.title }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Langues -->
    <section class="py-16">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Langues
        </h2>
        <ul class="flex gap-3" role="list">
          <li
            v-for="(lang, i) in practitioner.languages"
            :key="lang"
            v-motion
            v-bind="fadeInItem(i * 80)"
            class="bg-sage-100 text-sage-700 px-4 py-2 rounded-full text-sm font-medium"
          >
            {{ lang }}
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
