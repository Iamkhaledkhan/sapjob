<template>
  <section id="training" class="py-16 md:py-24 px-4 md:px-8 bg-muted/30">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <span class="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
          Upskill Your Career
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-foreground mb-4">SAP Training & Courses</h2>
        <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
          Learn from industry experts and get certified in the most sought-after SAP modules
        </p>
      </div>

      <!-- Courses Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="course in TRAINING_COURSES"
          :key="course.id"
          :class="[
            'card-hover p-6 border',
            course.featured ? 'border-accent ring-2 ring-accent/20' : 'border-border',
          ]"
        >
          <div v-if="course.featured" class="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4">
            Most Popular
          </div>
          <h3 class="text-lg font-semibold text-foreground mb-3">{{ course.title }}</h3>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <IconClock class="w-4 h-4" />
              <span>{{ course.duration }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <IconVideo class="w-4 h-4" />
              <span>{{ course.format }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-muted-foreground">
              <IconUsers class="w-4 h-4" />
              <span>{{ course.enrolled }} enrolled</span>
            </div>
          </div>
          <div class="flex items-center gap-1 mb-4">
            <IconStar class="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span class="text-sm font-medium text-foreground">{{ course.rating }}</span>
          </div>
          <div class="flex items-center justify-between pt-4 border-t border-border">
            <span class="text-xl font-bold text-primary">{{ course.price }}</span>
            <button class="btn-accent text-sm py-2 px-4">Enroll Now</button>
          </div>
        </div>
      </div>

      <!-- View All -->
      <div class="text-center mt-10">
        <button class="btn-outline">Browse All Courses</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { TRAINING_COURSES } from '~/utils/constants'
</script>
