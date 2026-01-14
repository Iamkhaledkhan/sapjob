<template>
  <section id="freelance" class="py-16 md:py-24 px-4 md:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div>
          <span class="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
            For SAP Consultants
          </span>
          <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Freelance & Contract Projects
          </h2>
          <p class="text-lg text-muted-foreground mb-8">
            Join India's largest network of SAP freelancers. Access exclusive project opportunities from top companies
            and work on your terms with flexible engagement models.
          </p>

          <div class="space-y-4 mb-8">
            <div v-for="feature in FREELANCE_FEATURES" :key="feature.text" class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <component :is="getIconComponent(feature.icon)" class="w-5 h-5 text-accent" />
              </div>
              <span class="text-foreground">{{ feature.text }}</span>
            </div>
          </div>

          <button class="btn-secondary flex items-center gap-2">
            Join Freelancer Network
            <IconArrowRight class="w-4 h-4" />
          </button>
        </div>

        <!-- Stats Card -->
        <div class="relative">
          <div class="card-hover p-8 border border-border">
            <h3 class="text-xl font-semibold text-foreground mb-6">Why Freelance with Us?</h3>

            <div class="grid grid-cols-2 gap-6">
              <div
                v-for="stat in FREELANCE_STATS"
                :key="stat.label"
                class="text-center p-4 bg-muted/50 rounded-xl"
              >
                <div class="text-2xl font-bold text-secondary mb-1">{{ stat.value }}</div>
                <div class="text-sm text-muted-foreground">{{ stat.label }}</div>
              </div>
            </div>

            <div class="mt-8 p-4 bg-accent/10 rounded-xl">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span class="text-xl">🎯</span>
                </div>
                <div>
                  <div class="font-medium text-foreground">New Projects This Week</div>
                  <div class="text-2xl font-bold text-accent">127</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Decorative Elements -->
          <div class="absolute -top-4 -right-4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl"></div>
          <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { FREELANCE_FEATURES, FREELANCE_STATS } from '~/utils/constants'

const getIconComponent = (iconName) => {
  const iconMap = {
    briefcase: 'IconBriefcase',
    globe: 'IconGlobe',
    clock: 'IconClock',
  }
  return iconMap[iconName] || 'IconBriefcase'
}
</script>
