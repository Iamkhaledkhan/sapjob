import {
  Menu,
  Search,
  Briefcase,
  MapPin,
  ArrowRight,
  Users,
  Building2,
  TrendingUp,
  BarChart3,
  Database,
  ShoppingCart,
  Code,
  Layers,
  Settings,
  Clock,
  Video,
  Star,
  Globe,
  Shield,
  Zap,
  CheckCircle,
  Quote,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
} from 'lucide-vue-next'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('IconMenu', Menu)
  nuxtApp.vueApp.component('IconSearch', Search)
  nuxtApp.vueApp.component('IconBriefcase', Briefcase)
  nuxtApp.vueApp.component('IconMapPin', MapPin)
  nuxtApp.vueApp.component('IconArrowRight', ArrowRight)
  nuxtApp.vueApp.component('IconUsers', Users)
  nuxtApp.vueApp.component('IconBuilding2', Building2)
  nuxtApp.vueApp.component('IconTrendingUp', TrendingUp)
  nuxtApp.vueApp.component('IconBarChart3', BarChart3)
  nuxtApp.vueApp.component('IconDatabase', Database)
  nuxtApp.vueApp.component('IconShoppingCart', ShoppingCart)
  nuxtApp.vueApp.component('IconCode', Code)
  nuxtApp.vueApp.component('IconLayers', Layers)
  nuxtApp.vueApp.component('IconSettings', Settings)
  nuxtApp.vueApp.component('IconClock', Clock)
  nuxtApp.vueApp.component('IconVideo', Video)
  nuxtApp.vueApp.component('IconStar', Star)
  nuxtApp.vueApp.component('IconGlobe', Globe)
  nuxtApp.vueApp.component('IconShield', Shield)
  nuxtApp.vueApp.component('IconZap', Zap)
  nuxtApp.vueApp.component('IconCheckCircle', CheckCircle)
  nuxtApp.vueApp.component('IconQuote', Quote)
  nuxtApp.vueApp.component('IconMail', Mail)
  nuxtApp.vueApp.component('IconPhone', Phone)
  nuxtApp.vueApp.component('IconLinkedin', Linkedin)
  nuxtApp.vueApp.component('IconTwitter', Twitter)
  nuxtApp.vueApp.component('IconFacebook', Facebook)
  nuxtApp.vueApp.component('IconYoutube', Youtube)
})
