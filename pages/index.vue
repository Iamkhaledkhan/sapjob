<template>
  <main>
    <HeroSection />
    <FeaturedModules />
    <TrainingCourses />
    <FreelanceProjects />
    <WhyChooseUs />
    <Testimonials />
  </main>
</template>

<script setup>
import HeroSection from "~/components/homecomponents/hero/HeroSection.vue";
import FeaturedModules from "~/components/homecomponents/sections/FeaturedModules.vue";
import TrainingCourses from "~/components/homecomponents/sections/TrainingCourses.vue";
import FreelanceProjects from "~/components/homecomponents/sections/FreelanceProjects.vue";
import WhyChooseUs from "~/components/homecomponents/sections/WhyChooseUs.vue";
import Testimonials from "~/components/homecomponents/sections/Testimonials.vue";
import { seoConfig } from '~/utils/seoConfig'

// Set dynamic SEO for home page
useSeo(seoConfig.home)
</script>
