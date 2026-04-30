# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# Site vitrine Pauline Dufour, Ostéopathe

## Commandes

```bash
npm install          # installer les dépendances
npm run dev          # serveur de développement (localhost:3000)
npm run generate     # build SSG → dossier .output/public/
npm run preview      # prévisualiser le build
npm run typecheck    # vérification TypeScript
npm run lint         # ESLint
```

---

## Vue d'ensemble du projet

Site vitrine statique pour **Pauline Dufour, ostéopathe D.O.** basée au Crès (34920), Hérault.
Objectif : présence web professionnelle, SEO maximal, prise de RDV via Doctolib.

---

## Stack technique

- **Framework** : Nuxt 3 (SSG — `nuxt generate`)
- **Langage** : TypeScript strict — zéro JavaScript, zéro backend
- **Styling** : Tailwind CSS v4
- **Animations** : @vueuse/motion (légères, purposeful)
- **Icons** : lucide-vue-next
- **Sitemap** : @nuxtjs/sitemap
- **SEO** : @nuxtjs/seo (useSeoMeta, useSchemaOrg)
- **Robots** : géré via @nuxtjs/robots (inclus dans @nuxtjs/seo)
- **Images** : @nuxt/image (optimisation automatique)
- **Fonts** : @nuxtjs/google-fonts

---

## Principes de développement

- **TypeScript strict** partout — pas de `any`, pas de `// @ts-ignore`
- **Zéro backend** — tout est statique, les données sont dans `/data/*.ts`
- **Split des responsabilités** :
  - `/data/` → données brutes typées (contenu, SEO, schema.org)
  - `/composables/` → logique réutilisable
  - `/components/` → UI pure, sans logique métier
  - `/pages/` → assemblage des composants, SEO par page
- **Composants atomiques** : un composant = une responsabilité
- **Pas de logique dans les templates** — tout dans les composables/computed
- **Accessibilité** : aria-labels, rôles sémantiques, contraste WCAG AA minimum
- Les données Doctolib sont la source de vérité — centralisées dans `/data/practitioner.ts`

---

## Données du praticien

### Identité

```ts
// /data/practitioner.ts
export const practitioner = {
  name: 'Pauline Dufour',
  title: 'Ostéopathe D.O.',
  rpps: '10010641297',
  diploma: {
    year: 2020,
    label: "Diplôme d'Ostéopathe (D.O.)",
    school: 'Institut Supérieur d\'Ostéopathie du Grand Montpellier (ISOGM-IFBO)',
    city: 'Béziers',
  },
  languages: ['Français', 'Anglais'],
  phone: '06 72 94 97 44',
  doctolib: 'https://www.doctolib.fr/osteopathe/le-cres/pauline-dufour',
}
```

### Cabinet

```ts
export const cabinet = {
  address: '5 Avenue des Chasseurs',
  zip: '34920',
  city: 'Le Crès',
  department: 'Hérault',
  region: 'Occitanie',
  floor: '1er étage avec ascenseur',
  access: {
    entrance: 'Entrée accessible',
    parking: 'Parking gratuit',
  },
  coordinates: {
    lat: 43.6357, // TODO: affiner
    lng: 3.9271,
  },
}
```

### Horaires

```ts
export const schedule = {
  monday:    { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  tuesday:   { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  wednesday: { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  thursday:  { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  friday:    { open: '08:00', close: '20:00', break: { from: '13:00', to: '14:00' } },
  saturday:  null, // TODO: confirmer avec Pauline
  sunday:    null,
}
```

### Tarifs

```ts
export const pricing = [
  { label: 'Consultation Adulte', price: 60, currency: 'EUR' },
  { label: 'Consultation Enfant (moins de 12 ans)', price: 50, currency: 'EUR' },
]

export const paymentMethods = ['Espèces', 'Chèques']
// Cartes bancaires non acceptées
// Non remboursé par l'Assurance Maladie
```

---

## Formations et expériences

```ts
export const trainings = [
  { year: 2022, label: 'De la naissance à la marche 2.0', org: 'Formation Berlioz' },
  { year: 2021, label: 'Orthoposturodontie', org: 'SOOF' },
  { year: 2020, label: 'Ostéopathie Périnatale Femme enceinte', org: 'IFFCO' },
  { year: 2020, label: 'Ostéopathie Équine / Canine', org: "Académie Européenne d'ostéopathie équine et canine" },
  { year: 2019, label: 'Ostéopathie du Nourrisson', org: 'IFFCO' },
]

export const experiences = [
  { from: 2020, to: null, role: 'Cabinet', location: 'Saint-Jean-de-Védas' },
  { from: 2021, to: 2022, role: 'Cabinet', location: 'Castelnau-le-Lez' },
  { from: 2019, to: 2020, role: 'Praticienne', location: 'Centre Hospitalier de Béziers' },
]

export const publications = [
  {
    year: 2020,
    type: 'Mémoire',
    title: "Apport de la rééducation des chaînes musculaires par l'oculo-céphalogyrie pour le traitement des cervicalgies",
  },
]
```

---

## Structure des pages

### `/pages/index.vue` — Accueil
- Hero : nom, titre, CTA Doctolib
- Résumé de l'approche ostéopathique
- Populations traitées (nourrissons, femmes enceintes, sportifs, seniors…)
- Bloc tarifs + moyens de paiement
- Bloc horaires
- CTA Doctolib final

### `/pages/osteopathie.vue` — L'ostéopathie
- Définition et approche manuelle
- Indications : maux de dos, entorses, stress, migraines, règles douloureuses…
- Populations concernées
- Visée préventive et curative

### `/pages/pauline-dufour.vue` — À propos
- Parcours / diplôme
- Formations complémentaires (timeline)
- Expériences professionnelles
- Publication / mémoire
- Langues parlées

### `/pages/cabinet.vue` — Cabinet & accès
- Adresse complète
- Infos pratiques (ascenseur, parking, accessibilité)
- Horaires détaillés
- Carte (Google Maps embed ou alternative privacy-first)
- Téléphone

### `/pages/tarifs.vue` — Tarifs
- Grille tarifaire
- Moyens de paiement acceptés
- Mention remboursement Assurance Maladie
- Mention dépassements d'honoraires (mention légale)

### `/pages/contact.vue` — Contact & RDV
- CTA principal : bouton Doctolib
- Téléphone
- Adresse
- Urgences : SAMU 15

---

## SEO — règles par page

Chaque page définit ses propres meta via `useSeoMeta()` + `useSchemaOrg()`.

### Schema.org à implémenter

```ts
// pages/index.vue
useSchemaOrg([
  defineLocalBusiness({
    '@type': 'MedicalBusiness',
    name: 'Pauline Dufour — Ostéopathe',
    url: 'https://paulinedufour-osteopathe.fr', // TODO: domaine à confirmer
    telephone: '+33672949744',
    address: {
      streetAddress: '5 Avenue des Chasseurs',
      addressLocality: 'Le Crès',
      postalCode: '34920',
      addressCountry: 'FR',
    },
    openingHoursSpecification: [], // générer depuis schedule
    priceRange: '50€ – 60€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Cheque',
  }),
  definePerson({
    name: 'Pauline Dufour',
    jobTitle: 'Ostéopathe D.O.',
    hasCredential: "Diplôme d'Ostéopathe (D.O.) — ISOGM-IFBO Béziers, 2020",
    knowsLanguage: ['fr', 'en'],
    telephone: '+33672949744',
    worksFor: { name: 'Cabinet Pauline Dufour Ostéopathe' },
  }),
])
```

### Mots-clés SEO cibles (à répartir par page)

```
ostéopathe le crès
ostéopathe 34920
ostéopathe le crès pauline dufour
ostéopathe nourrisson le crès
ostéopathe femme enceinte montpellier
ostéopathe pédiatrique hérault
ostéopathe sportif le crès
ostéopathe dos migraine le crès
consultation ostéopathie 60€ le crès
```

---

## Sitemap & Robots

```ts
// nuxt.config.ts
sitemap: {
  hostname: 'https://paulinedufour-osteopathe.fr',
  routes: [
    '/',
    '/osteopathie',
    '/pauline-dufour',
    '/cabinet',
    '/tarifs',
    '/contact',
  ],
},
robots: {
  UserAgent: '*',
  Allow: '/',
  Sitemap: 'https://paulinedufour-osteopathe.fr/sitemap.xml',
},
```

---

## Design & UX

- **Palette** : tons naturels et apaisants — blanc cassé, vert sauge, beige, pierre
- **Typographie** : serif élégant pour les titres (ex. Playfair Display), sans-serif lisible pour le corps (ex. Inter)
- **Animations** : entrées au scroll (fade + translate Y léger), transitions de page fluides — jamais de mouvement parasite
- **CTA Doctolib** : sticky sur mobile, visible en permanence
- **Mobile-first** : breakpoints Tailwind standard
- **Pas de carousel** — contenu statique aéré
- **Zéro cookie banner** — pas de tracking, pas d'analytics tiers

---

## `nuxt.config.ts` — structure recommandée

```ts
export default defineNuxtConfig({
  ssr: true,
  nitro: { preset: 'static' },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/seo',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@vueuse/motion/nuxt',
  ],
  googleFonts: {
    families: { 'Playfair+Display': [400, 600], Inter: [400, 500] },
    display: 'swap',
  },
  site: {
    url: 'https://paulinedufour-osteopathe.fr',
    name: 'Pauline Dufour — Ostéopathe D.O. Le Crès',
    description:
      'Pauline Dufour, ostéopathe D.O. à Le Crès (34920). Consultations adultes, nourrissons, femmes enceintes et sportifs. Prise de rendez-vous en ligne sur Doctolib.',
    defaultLocale: 'fr',
  },
})
```

---

## À confirmer avec Pauline

- [ ] Domaine souhaité (ex. `paulinedufour-osteopathe.fr`)
- [ ] Horaires exacts du samedi / jours de fermeture
- [ ] Photo(s) professionnelle(s) pour le hero et la page À propos
- [ ] Texte de présentation personnalisé (au-delà du texte Doctolib générique)
- [ ] Couleurs / charte graphique préférée
