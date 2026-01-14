<template>
  <div v-if="project" class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-4">{{ project.title }}</h1>

    <div class="mb-6">
      <span class="px-3 py-1 bg-green-100 text-green-800 rounded mr-2">{{ project.module }}</span>
      <span class="text-gray-600">{{ project.location }}</span>
    </div>

    <div class="mb-4">
      <p class="text-xl font-semibold">Budget: ₹{{ project.budget }}</p>
      <p class="text-gray-600">Duration: {{ project.duration }}</p>
    </div>

    <div class="prose max-w-none">
      <h2>Project Description</h2>
      <p>{{ project.description }}</p>

      <h3>Required Skills</h3>
      <ul>
        <li v-for="(skill, index) in project.skills" :key="index">{{ skill }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { getProjectSeoConfig } from '~/utils/seoConfig'

const route = useRoute()
const projectId = route.params.id

// Fetch single project data (replace with your actual API call)
const { data: project } = await useFetch(`/api/projects/${projectId}`)

// Or use dummy data for demonstration:
/*
const project = ref({
  id: projectId,
  title: 'SAP S/4HANA Migration Consultant Needed',
  module: 'SAP S/4HANA',
  description: 'We need an experienced consultant for S/4HANA migration project...',
  location: 'Remote',
  budget: '500000',
  duration: '3 months',
  client: 'Confidential',
  postedDate: '2026-01-10',
  skills: [
    'SAP S/4HANA Migration',
    'ABAP Development',
    'Data Migration',
    'Project Management'
  ]
})
*/

// Set dynamic SEO for this project
if (project.value) {
  useSeo(getProjectSeoConfig(project.value))
}
</script>
