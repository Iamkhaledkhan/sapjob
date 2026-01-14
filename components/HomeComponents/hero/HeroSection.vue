<template>
  <section
    class="relative min-h-[100vh] flex items-center bg-gradient-to-br from-primary via-primary to-secondary/80 overflow-hidden"
  >
    <!-- Abstract background shapes -->
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute top-1/2 -left-20 w-60 h-60 bg-secondary/30 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute bottom-20 right-1/4 w-40 h-40 bg-accent/10 rounded-full blur-2xl"
      ></div>
    </div>

    <!-- Dot pattern -->
    <div
      class="absolute inset-0 opacity-[0.03]"
      style="
        background-image: radial-gradient(circle, #fff 1px, transparent 1px);
        background-size: 24px 24px;
      "
    ></div>

    <div
      class="max-w-7xl mx-auto px-4 md:px-8 pt-32 pb-20 relative z-10 w-full"
    >
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left Content -->
        <div class="text-left">
          <!-- Badge -->
          <div
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded text-sm text-white/90 mb-6"
          >
            <span class="w-1.5 h-1.5 bg-accent rounded-full"></span>
            <span>#1 SAP Job Platform in India</span>
          </div>

          <!-- Headline -->
          <h1
            class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
          >
            Find Your Dream
            <span class="text-accent">SAP Career</span> Today
          </h1>

          <!-- Sub-text -->
          <p class="text-base md:text-lg text-white/75 mb-8 max-w-lg">
            Connect with top employers, access exclusive SAP training, and
            accelerate your career with India's most trusted SAP jobs platform.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-3 mb-10">
            <button class="btn-accent flex items-center gap-2">
              Find SAP Jobs
              <IconArrowRight class="w-4 h-4" />
            </button>
            <button
              class="px-6 py-3 rounded font-medium border border-white/30 text-white hover:bg-white/10 transition-colors"
            >
              Post a Job
            </button>
          </div>

          <!-- Quick Stats -->
          <div class="flex flex-wrap gap-6 text-white/80">
            <div class="flex items-center gap-2">
              <IconUsers class="w-4 h-4 text-accent" />
              <span class="text-sm">
                <strong class="text-white">{{ STATS.professionals }}</strong>
                Professionals
              </span>
            </div>
            <div class="flex items-center gap-2">
              <IconBuilding2 class="w-4 h-4 text-accent" />
              <span class="text-sm">
                <strong class="text-white">{{ STATS.companies }}</strong>
                Companies
              </span>
            </div>
            <div class="flex items-center gap-2">
              <IconTrendingUp class="w-4 h-4 text-accent" />
              <span class="text-sm">
                <strong class="text-white">{{ STATS.successRate }}</strong>
                Success Rate
              </span>
            </div>
          </div>
        </div>

        <!-- Right - Search Card -->
        <div class="relative">
          <div class="bg-white rounded-lg p-6 shadow-2xl">
            <h2 class="text-xl font-semibold text-foreground mb-5">
              Search SAP Jobs
            </h2>

            <div class="space-y-4">
              <!-- Skill/Module Input -->
              <div>
                <label
                  class="block text-sm font-medium text-muted-foreground mb-1.5"
                  >SAP Module / Skill</label
                >
                <div class="relative">
                  <IconBriefcase
                    class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"
                  />
                  <select
                    v-model="searchForm.module"
                    class="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-secondary appearance-none cursor-pointer"
                  >
                    <option value="">Select SAP Module</option>
                    <option value="fico">SAP FICO</option>
                    <option value="mm">SAP MM</option>
                    <option value="sd">SAP SD</option>
                    <option value="abap">SAP ABAP</option>
                    <option value="s4hana">SAP S/4HANA</option>
                    <option value="basis">SAP Basis</option>
                    <option value="hcm">SAP HCM</option>
                  </select>
                </div>
              </div>

              <!-- Location Input -->
              <div>
                <label
                  class="block text-sm font-medium text-muted-foreground mb-1.5"
                  >Location</label
                >
                <div class="relative">
                  <IconMapPin
                    class="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4"
                  />
                  <input
                    v-model="searchForm.location"
                    type="text"
                    placeholder="e.g., Mumbai, Bangalore, Hyderabad"
                    class="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>

              <!-- Experience -->
              <div>
                <label
                  class="block text-sm font-medium text-muted-foreground mb-1.5"
                  >Experience</label
                >
                <select
                  v-model="searchForm.experience"
                  class="w-full px-4 py-3 bg-muted/50 border border-border rounded text-foreground focus:outline-none focus:ring-2 focus:ring-secondary appearance-none cursor-pointer"
                >
                  <option value="">Select Experience</option>
                  <option value="fresher">Fresher</option>
                  <option value="1-3">1-3 Years</option>
                  <option value="3-5">3-5 Years</option>
                  <option value="5-10">5-10 Years</option>
                  <option value="10+">10+ Years</option>
                </select>
              </div>

              <!-- Search Button -->
              <button
                @click="handleSearch"
                class="btn-secondary w-full flex items-center justify-center gap-2 mt-2"
              >
                <IconSearch class="w-4 h-4" />
                <span>Search Jobs</span>
              </button>
            </div>
          </div>

          <!-- Floating elements -->
          <div
            class="absolute -top-4 -left-4 bg-accent text-white px-3 py-1.5 rounded text-sm font-medium shadow-lg hidden lg:block"
          >
            {{ STATS.activeJobs }} Jobs
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { STATS } from "~/utils/constants";

const searchForm = ref({
  module: "",
  location: "",
  experience: "",
});

const popularTags = ["SAP FICO", "S/4HANA", "SAP ABAP", "SAP MM"];

const handleSearch = () => {
  console.log("Search form:", searchForm.value);
};
</script>
