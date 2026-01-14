<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">SAP Training Courses</h1>

    <!-- Your training courses listing UI here -->
    <div v-if="courses" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="course in courses"
        :key="course.id"
        :to="`/training/${course.id}`"
        class="border p-4 rounded hover:shadow-lg"
      >
        <img
          v-if="course.thumbnail"
          :src="course.thumbnail"
          :alt="course.title"
          class="w-full h-40 object-cover mb-3 rounded"
        >
        <h2 class="text-xl font-semibold">{{ course.title }}</h2>
        <p class="text-gray-600">{{ course.duration }}</p>
        <p class="font-bold text-blue-600">₹{{ course.price }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { seoConfig } from '~/utils/seoConfig'

// Set SEO for training listing page
useSeo(seoConfig.training)

// Fetch courses data (replace with your actual API call)
const { data: courses } = await useFetch('/api/courses')
</script>
