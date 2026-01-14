<template>
  <div v-if="course" class="container mx-auto px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <img
        v-if="course.thumbnail"
        :src="course.thumbnail"
        :alt="course.title"
        class="w-full h-64 object-cover mb-6 rounded-lg"
      >

      <h1 class="text-3xl font-bold mb-4">{{ course.title }}</h1>

      <div class="mb-6 flex gap-4">
        <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded">{{ course.module }}</span>
        <span class="text-gray-600">{{ course.duration }}</span>
        <span class="font-bold text-blue-600">₹{{ course.price }}</span>
      </div>

      <div class="prose max-w-none">
        <h2>Course Description</h2>
        <p>{{ course.description }}</p>

        <h3>What You'll Learn</h3>
        <ul>
          <li v-for="(topic, index) in course.topics" :key="index">{{ topic }}</li>
        </ul>

        <h3>Instructor</h3>
        <p>{{ course.instructor }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getCourseSeoConfig } from '~/utils/seoConfig'

const route = useRoute()
const courseId = route.params.id

// Fetch single course data (replace with your actual API call)
const { data: course } = await useFetch(`/api/courses/${courseId}`)

// Or use dummy data for demonstration:
/*
const course = ref({
  id: courseId,
  title: 'SAP FICO Complete Training',
  module: 'SAP FICO',
  description: 'Comprehensive SAP FICO training covering all aspects...',
  duration: '8 weeks',
  price: '25000',
  instructor: 'John Doe',
  code: 'FICO-101',
  mode: 'online',
  thumbnail: 'https://example.com/course-thumbnail.jpg',
  topics: [
    'Financial Accounting (FI)',
    'Controlling (CO)',
    'Asset Accounting',
    'Bank Accounting'
  ]
})
*/

// Set dynamic SEO for this course
if (course.value) {
  useSeo(getCourseSeoConfig(course.value))
}
</script>
