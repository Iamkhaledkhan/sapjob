<template>
  <footer id="contact" class="bg-primary text-white">
    <!-- Main Footer -->
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <!-- Brand Column -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-2 mb-6">
            <div class="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <span class="text-white font-bold text-lg">S</span>
            </div>
            <span class="text-xl font-bold">sapjobsindia.com</span>
          </div>
          <p class="text-white/70 mb-6 max-w-sm">
            India's leading platform connecting SAP professionals with verified job opportunities, training programs,
            and freelance projects.
          </p>
          <div class="space-y-3">
            <a
              :href="`mailto:${CONTACT.supportEmail}`"
              class="flex items-center gap-3 text-white/70 hover:text-accent transition-colors"
            >
              <IconMail class="w-4 h-4" />
              <span>{{ CONTACT.supportEmail }}</span>
            </a>
            <a
              :href="`tel:${CONTACT.phone}`"
              class="flex items-center gap-3 text-white/70 hover:text-accent transition-colors"
            >
              <IconPhone class="w-4 h-4" />
              <span>{{ CONTACT.phone }}</span>
            </a>
            <div class="flex items-center gap-3 text-white/70">
              <IconMapPin class="w-4 h-4" />
              <span>{{ CONTACT.location }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="font-semibold text-lg mb-5">Quick Links</h4>
          <ul class="space-y-3">
            <li v-for="link in FOOTER_LINKS.quickLinks" :key="link.label">
              <a :href="link.href" class="text-white/70 hover:text-accent transition-colors">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- SAP Modules -->
        <div>
          <h4 class="font-semibold text-lg mb-5">SAP Modules</h4>
          <ul class="space-y-3">
            <li v-for="link in FOOTER_LINKS.sapModules" :key="link.label">
              <a :href="link.href" class="text-white/70 hover:text-accent transition-colors">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h4 class="font-semibold text-lg mb-5">Support</h4>
          <ul class="space-y-3">
            <li v-for="link in FOOTER_LINKS.support" :key="link.label">
              <a :href="link.href" class="text-white/70 hover:text-accent transition-colors">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm text-white/60">© 2026 SAPJobsIndia. All rights reserved.</p>

          <!-- Social Links -->
          <div class="flex items-center gap-4">
            <a
              v-for="social in SOCIAL_LINKS"
              :key="social.name"
              :href="social.href"
              :aria-label="social.name"
              class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all"
            >
              <component :is="`Icon${capitalizeFirst(social.icon)}`" class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { CONTACT, FOOTER_LINKS, SOCIAL_LINKS } from '~/utils/constants'

const capitalizeFirst = (str) => str.charAt(0).toUpperCase() + str.slice(1)
</script>
