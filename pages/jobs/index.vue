<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">SAP Jobs in India</h1>

    <!-- Your jobs listing UI here -->
    <div v-if="jobs" class="grid gap-4">
      <NuxtLink
        v-for="job in jobs"
        :key="job.id"
        :to="`/jobs/${job.id}`"
        class="border p-4 rounded hover:shadow-lg"
      >
        <h2 class="text-xl font-semibold">{{ job.title }}</h2>
        <p class="text-gray-600">{{ job.company }} - {{ job.location }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { seoConfig } from '~/utils/seoConfig'

// Set SEO for jobs listing page
useSeo(seoConfig.jobs)

// Fetch jobs data (replace with your actual API call)
const { data: jobs } = await useFetch('/api/jobs')
// Or use dummy data for now:
// const jobs = ref([...])
</script>
