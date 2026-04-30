<script setup lang="ts">
import { practitioner, pricing, paymentMethods } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: 'Tarifs',
  description: `Consultation adulte 60 €, enfant 50 €. Paiement ${paymentMethods.join(', ')}. Non remboursé par l'Assurance Maladie.`,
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
          Tarifs
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(120)"
          class="text-xl text-stone-600"
        >
          Consultations d'ostéopathie au cabinet
        </p>
      </div>
    </section>

    <!-- Grille tarifaire -->
    <section class="py-20">
      <div class="section-container max-w-2xl">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Consultations
        </h2>
        <ul class="space-y-4" role="list">
          <li
            v-for="(item, i) in pricing"
            :key="item.label"
            v-motion
            v-bind="fadeInItem(i * 100)"
            class="flex justify-between items-center bg-white border border-stone-100 rounded-2xl px-6 py-5 shadow-sm"
          >
            <span class="font-medium text-stone-800">{{ item.label }}</span>
            <span class="font-semibold text-2xl text-stone-900">{{ item.price }} €</span>
          </li>
        </ul>

        <!-- Paiement -->
        <div
          v-motion
          v-bind="fadeUpItem(200)"
          class="mt-12"
        >
          <h2 class="text-xl font-serif font-semibold text-stone-900 mb-4">Moyens de paiement</h2>
          <ul class="flex gap-3 flex-wrap" role="list">
            <li
              v-for="(method, i) in paymentMethods"
              :key="method"
              v-motion
              v-bind="fadeInItem(i * 80)"
              class="bg-stone-100 text-stone-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {{ method }}
            </li>
          </ul>
          <p class="text-sm text-stone-500 mt-3">
            Les cartes bancaires ne sont pas acceptées.
          </p>
        </div>

        <!-- Mentions légales -->
        <div
          v-motion
          v-bind="fadeUpItem(280)"
          class="mt-12 space-y-4 text-sm text-stone-500 bg-stone-50 rounded-2xl p-6"
        >
          <p>
            <strong class="text-stone-700">Remboursement :</strong> Les consultations d'ostéopathie
            ne sont pas remboursées par l'Assurance Maladie. Certaines mutuelles prennent en charge
            tout ou partie des séances — renseignez-vous auprès de votre complémentaire santé.
          </p>
          <p>
            <strong class="text-stone-700">Dépassements d'honoraires :</strong> Les tarifs affichés
            sont les honoraires pratiqués. Il n'y a pas de dépassements d'honoraires au-delà de
            ces tarifs.
          </p>
        </div>

        <!-- CTA -->
        <div
          v-motion
          v-bind="fadeUpItem(360)"
          class="mt-12 text-center"
        >
          <a
            :href="practitioner.doctolib"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-doctolib text-base px-8 py-4"
          >
            Prendre rendez-vous sur Doctolib
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
