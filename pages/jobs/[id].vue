<template>
  <div v-if="job" class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-4">{{ job.title }}</h1>
    <div class="mb-4">
      <p class="text-xl text-gray-700">{{ job.company }}</p>
      <p class="text-gray-600">{{ job.location }}</p>
    </div>

    <div class="prose max-w-none">
      <h2>Job Description</h2>
      <p>{{ job.description }}</p>

      <h3>Requirements</h3>
      <ul>
        <li v-for="(req, index) in job.requirements" :key="index">{{ req }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { getJobSeoConfig } from '~/utils/seoConfig'

const route = useRoute()
const jobId = route.params.id

// Fetch single job data (replace with your actual API call)
const { data: job } = await useFetch(`/api/jobs/${jobId}`)

// Or use dummy data for demonstration:
/*
const job = ref({
  id: jobId,
  title: 'SAP FICO Consultant',
  company: 'Tech Solutions Pvt Ltd',
  location: 'Mumbai, India',
  description: 'We are looking for an experienced SAP FICO consultant...',
  requirements: [
    '5+ years of SAP FICO experience',
    'S/4HANA certification preferred',
    'Strong communication skills'
  ],
  postedDate: '2026-01-10',
  expiryDate: '2026-02-10',
  employmentType: 'FULL_TIME',
  salary: '1200000',
  module: 'SAP FICO',
  companyWebsite: 'https://company.com',
  companyLogo: 'https://company.com/logo.jpg'
})
*/

// Set dynamic SEO for this job
if (job.value) {
  useSeo(getJobSeoConfig(job.value))
}
</script>
