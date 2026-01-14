<template>
  <section class="py-16 md:py-24 px-4 md:px-8 bg-primary">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <span class="inline-block px-4 py-1.5 bg-accent/20 text-accent text-sm font-medium rounded-full mb-4">
          Our Promise
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose SAPJobsIndia?</h2>
        <p class="text-lg text-white/70 max-w-2xl mx-auto">
          We're committed to empowering SAP professionals with the best opportunities in India
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="feature in WHY_CHOOSE_US"
          :key="feature.title"
          class="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
        >
          <div
            class="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
          >
            <component :is="getIconComponent(feature.icon)" class="w-7 h-7 text-accent" />
          </div>
          <h3 class="text-lg font-semibold text-white mb-3">{{ feature.title }}</h3>
          <p class="text-white/70 text-sm leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>

      <!-- Trust Badges -->
      <div class="mt-16 text-center">
        <p class="text-white/60 text-sm mb-6">Trusted by leading companies</p>
        <div class="flex flex-wrap items-center justify-center gap-8 opacity-60">
          <span v-for="company in TRUSTED_COMPANIES" :key="company" class="text-lg font-semibold text-white">
            {{ company }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { WHY_CHOOSE_US, TRUSTED_COMPANIES } from '~/utils/constants'

const getIconComponent = (iconName) => {
  const iconMap = {
    shield: 'IconShield',
    zap: 'IconZap',
    users: 'IconUsers',
    'check-circle': 'IconCheckCircle',
  }
  return iconMap[iconName] || 'IconShield'
}
</script>
