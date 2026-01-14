<template>
  <section id="jobs" class="py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <span class="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
          Popular Categories
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured SAP Modules</h2>
        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore career opportunities across the most in-demand SAP modules
        </p>
      </div>

      <!-- Modules Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <a
          v-for="module in SAP_MODULES"
          :key="module.id"
          href="#"
          class="card-hover p-6 group cursor-pointer border border-border"
        >
          <div class="flex items-start gap-4">
            <div :class="`p-3 rounded-xl bg-${module.color}-500/10 text-${module.color}-600`">
              <component :is="getIconComponent(module.icon)" class="w-6 h-6" />
            </div>
            <div class="flex-1">
              <h3 class="text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">
                {{ module.name }}
              </h3>
              <p class="text-sm text-muted-foreground mt-1">{{ module.description }}</p>
              <div class="flex items-center gap-2 mt-3">
                <span class="text-sm font-medium text-accent">{{ module.jobs }} Jobs</span>
                <span class="text-xs text-muted-foreground">available</span>
              </div>
            </div>
          </div>
        </a>
      </div>

      <!-- View All Button -->
      <div class="text-center mt-10">
        <button class="btn-outline">View All Categories</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SAP_MODULES } from '~/utils/constants'

const getIconComponent = (iconName) => {
  const iconMap = {
    'bar-chart-3': 'IconBarChart3',
    database: 'IconDatabase',
    'shopping-cart': 'IconShoppingCart',
    code: 'IconCode',
    layers: 'IconLayers',
    settings: 'IconSettings',
  }
  return iconMap[iconName] || 'IconBriefcase'
}
</script>
