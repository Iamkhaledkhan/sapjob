<template>
  <section class="py-16 md:py-24 px-4 md:px-8 bg-muted/30">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <span class="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
          Success Stories
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Community Says</h2>
        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
          Join thousands of SAP professionals who transformed their careers with us
        </p>
      </div>

      <!-- Testimonials Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="testimonial in TESTIMONIALS"
          :key="testimonial.id"
          class="card-hover p-6 border border-border relative"
        >
          <IconQuote class="absolute top-6 right-6 w-10 h-10 text-muted/50" />
          <div class="flex gap-1 mb-4">
            <IconStar
              v-for="star in testimonial.rating"
              :key="star"
              class="w-4 h-4 fill-yellow-400 text-yellow-400"
            />
          </div>
          <p class="text-foreground mb-6 leading-relaxed">{{ testimonial.text }}</p>
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
              <span class="text-sm font-semibold text-secondary">{{ testimonial.initials }}</span>
            </div>
            <div>
              <div class="font-semibold text-foreground">{{ testimonial.name }}</div>
              <div class="text-sm text-muted-foreground">{{ testimonial.role }} • {{ testimonial.company }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center mt-12">
        <p class="text-muted-foreground mb-4">Ready to start your SAP journey?</p>
        <button class="btn-primary">Join 50,000+ Professionals</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { TESTIMONIALS } from '~/utils/constants'
</script>
