<script setup lang="ts">
import { practitioner, cabinet, schedule, DAY_LABELS } from '~/data/practitioner'
import { fadeUpHero, fadeUpItem, fadeInItem } from '~/composables/useMotionVariants'

useSeoMeta({
  title: 'Cabinet & accès',
  description: `Cabinet au ${cabinet.address}, ${cabinet.zip} ${cabinet.city}. ${cabinet.floor}. Parking gratuit.`,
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
          Cabinet & accès
        </h1>
        <p
          v-motion
          v-bind="fadeUpHero(120)"
          class="text-xl text-stone-600"
        >
          {{ cabinet.address }}, {{ cabinet.zip }} {{ cabinet.city }}
        </p>
      </div>
    </section>

    <!-- Infos pratiques -->
    <section class="py-20">
      <div class="section-container grid md:grid-cols-2 gap-16">
        <!-- Adresse & accès -->
        <div>
          <h2
            v-motion
            v-bind="fadeUpItem(0)"
            class="section-title"
          >
            Informations pratiques
          </h2>
          <address
            v-motion
            v-bind="fadeUpItem(80)"
            class="not-italic space-y-3 text-stone-700"
          >
            <p class="font-medium text-stone-900 text-lg">{{ practitioner.name }}</p>
            <p>{{ cabinet.address }}<br>{{ cabinet.zip }} {{ cabinet.city }}<br>{{ cabinet.department }}, {{ cabinet.region }}</p>
            <p class="flex items-center gap-2">
              <span aria-hidden="true">🏢</span>
              {{ cabinet.floor }}
            </p>
            <p class="flex items-center gap-2">
              <span aria-hidden="true">🅿️</span>
              {{ cabinet.access.parking }}
            </p>
            <p class="flex items-center gap-2">
              <span aria-hidden="true">♿</span>
              {{ cabinet.access.entrance }}
            </p>
          </address>

          <div
            v-motion
            v-bind="fadeUpItem(180)"
            class="mt-8 space-y-3"
          >
            <a
              :href="`tel:${practitioner.phoneE164}`"
              class="flex items-center gap-3 text-stone-700 hover:text-sage-600 transition-colors"
            >
              <span aria-hidden="true">📞</span>
              {{ practitioner.phone }}
            </a>
            <a
              :href="practitioner.doctolib"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-doctolib inline-flex mt-4"
            >
              Prendre rendez-vous
            </a>
          </div>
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
              <div class="flex justify-between text-sm py-2 border-b border-stone-100">
                <dt class="font-medium text-stone-700 w-32">{{ DAY_LABELS[key] }}</dt>
                <dd v-if="day" class="text-stone-600 text-right">
                  {{ day.open }} – {{ day.close }}
                  <span v-if="day.break" class="block text-xs text-stone-400">
                    Pause {{ day.break.from }}–{{ day.break.to }}
                  </span>
                </dd>
                <dd v-else class="text-stone-400 italic">Fermé</dd>
              </div>
            </template>
          </dl>
        </div>
      </div>
    </section>

    <!-- Carte -->
    <section class="py-16 bg-stone-50">
      <div class="section-container">
        <h2
          v-motion
          v-bind="fadeUpItem(0)"
          class="section-title"
        >
          Localisation
        </h2>
        <div
          v-motion
          v-bind="fadeInItem(100)"
          class="rounded-2xl overflow-hidden border border-stone-200 shadow-sm aspect-video"
        >
          <iframe
            :src="`https://www.openstreetmap.org/export/embed.html?bbox=${cabinet.coordinates.lng - 0.01},${cabinet.coordinates.lat - 0.005},${cabinet.coordinates.lng + 0.01},${cabinet.coordinates.lat + 0.005}&layer=mapnik&marker=${cabinet.coordinates.lat},${cabinet.coordinates.lng}`"
            class="w-full h-full"
            loading="lazy"
            :title="`Localisation du cabinet de ${practitioner.name} à ${cabinet.city}`"
            aria-label="Carte OpenStreetMap du cabinet"
          />
        </div>
        <p class="text-sm text-stone-500 mt-3 text-center">
          Carte OpenStreetMap — aucun cookie tiers
        </p>
      </div>
    </section>
  </div>
</template>
