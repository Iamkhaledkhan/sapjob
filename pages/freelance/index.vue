<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">SAP Freelance Projects</h1>

    <!-- Your freelance projects listing UI here -->
    <div v-if="projects" class="grid gap-4">
      <NuxtLink
        v-for="project in projects"
        :key="project.id"
        :to="`/freelance/${project.id}`"
        class="border p-4 rounded hover:shadow-lg"
      >
        <h2 class="text-xl font-semibold">{{ project.title }}</h2>
        <p class="text-gray-600">{{ project.module }} - {{ project.location }}</p>
        <p class="text-sm text-gray-500">Budget: ₹{{ project.budget }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { seoConfig } from '~/utils/seoConfig'

// Set SEO for freelance listing page
useSeo(seoConfig.freelance)

// Fetch projects data (replace with your actual API call)
const { data: projects } = await useFetch('/api/projects')
</script>
