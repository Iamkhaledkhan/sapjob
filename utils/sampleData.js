/**
 * Sample data structures for SEO implementation
 * Use these as reference for your API responses
 */

// Example: Single Job Data (for /api/jobs/:id endpoint)
export const sampleJobData = {
  id: '123',
  title: 'SAP FICO Consultant',
  company: 'Tech Solutions Pvt Ltd',
  location: 'Mumbai, India',
  description: 'We are looking for an experienced SAP FICO consultant to join our team. The ideal candidate will have strong experience in Financial Accounting and Controlling modules, with expertise in S/4HANA implementation.',
  requirements: [
    '5+ years of SAP FICO experience',
    'S/4HANA certification preferred',
    'Strong communication skills',
    'Experience with end-to-end implementation'
  ],
  postedDate: '2026-01-10', // ISO format: YYYY-MM-DD
  expiryDate: '2026-02-10',
  employmentType: 'FULL_TIME', // FULL_TIME, PART_TIME, CONTRACTOR, etc.
  salary: '1200000', // Annual salary in INR
  module: 'SAP FICO',
  companyWebsite: 'https://techsolutions.com',
  companyLogo: 'https://techsolutions.com/logo.jpg'
}

// Example: Jobs List Data (for /api/jobs endpoint)
export const sampleJobsList = [
  {
    id: '123',
    title: 'SAP FICO Consultant',
    company: 'Tech Solutions Pvt Ltd',
    location: 'Mumbai, India',
    module: 'SAP FICO',
    salary: '1200000'
  },
  {
    id: '124',
    title: 'SAP MM Specialist',
    company: 'Manufacturing Corp',
    location: 'Delhi, India',
    module: 'SAP MM',
    salary: '1000000'
  },
  {
    id: '125',
    title: 'SAP ABAP Developer',
    company: 'IT Services Ltd',
    location: 'Bangalore, India',
    module: 'SAP ABAP',
    salary: '900000'
  }
]

// Example: Single Course Data (for /api/courses/:id endpoint)
export const sampleCourseData = {
  id: '456',
  title: 'SAP FICO Complete Training',
  module: 'SAP FICO',
  description: 'Comprehensive SAP FICO training covering all aspects of Financial Accounting and Controlling. This course includes hands-on practice, real-world scenarios, and certification preparation.',
  duration: '8 weeks',
  price: '25000', // Course fee in INR
  instructor: 'John Doe',
  code: 'FICO-101',
  mode: 'online', // online, offline, blended
  thumbnail: 'https://example.com/courses/fico-thumbnail.jpg',
  topics: [
    'Financial Accounting (FI)',
    'Controlling (CO)',
    'Asset Accounting',
    'Bank Accounting',
    'Accounts Payable & Receivable',
    'General Ledger Accounting'
  ]
}

// Example: Courses List Data (for /api/courses endpoint)
export const sampleCoursesList = [
  {
    id: '456',
    title: 'SAP FICO Complete Training',
    module: 'SAP FICO',
    duration: '8 weeks',
    price: '25000',
    thumbnail: 'https://example.com/courses/fico-thumbnail.jpg'
  },
  {
    id: '457',
    title: 'SAP S/4HANA Migration',
    module: 'SAP S/4HANA',
    duration: '6 weeks',
    price: '30000',
    thumbnail: 'https://example.com/courses/s4hana-thumbnail.jpg'
  },
  {
    id: '458',
    title: 'SAP ABAP Objects',
    module: 'SAP ABAP',
    duration: '10 weeks',
    price: '28000',
    thumbnail: 'https://example.com/courses/abap-thumbnail.jpg'
  }
]

// Example: Single Project Data (for /api/projects/:id endpoint)
export const sampleProjectData = {
  id: '789',
  title: 'SAP S/4HANA Migration Consultant Needed',
  module: 'SAP S/4HANA',
  description: 'We need an experienced consultant for our S/4HANA migration project. The project involves migrating from ECC 6.0 to S/4HANA 2022, including data migration, custom code remediation, and business process optimization.',
  location: 'Remote',
  budget: '500000', // Project budget in INR
  duration: '3 months',
  client: 'Confidential', // Can be company name or 'Confidential'
  postedDate: '2026-01-10',
  skills: [
    'SAP S/4HANA Migration',
    'ABAP Development',
    'Data Migration',
    'Project Management',
    'Business Process Analysis'
  ]
}

// Example: Projects List Data (for /api/projects endpoint)
export const sampleProjectsList = [
  {
    id: '789',
    title: 'SAP S/4HANA Migration Consultant',
    module: 'SAP S/4HANA',
    location: 'Remote',
    budget: '500000',
    duration: '3 months'
  },
  {
    id: '790',
    title: 'SAP FICO Implementation Support',
    module: 'SAP FICO',
    location: 'Pune, India',
    budget: '300000',
    duration: '2 months'
  },
  {
    id: '791',
    title: 'SAP BW Reporting Developer',
    module: 'SAP BW',
    location: 'Remote',
    budget: '400000',
    duration: '4 months'
  }
]

/**
 * Example API endpoint implementation (using Nuxt 3 server routes)
 * Create this file: server/api/jobs/[id].js
 */
export const exampleJobEndpoint = `
// server/api/jobs/[id].js
export default defineEventHandler((event) => {
  const id = event.context.params.id

  // Fetch from database or external API
  // For now, returning sample data
  return {
    id: id,
    title: 'SAP FICO Consultant',
    company: 'Tech Solutions Pvt Ltd',
    location: 'Mumbai, India',
    description: 'Job description here...',
    requirements: ['Requirement 1', 'Requirement 2'],
    postedDate: '2026-01-10',
    expiryDate: '2026-02-10',
    employmentType: 'FULL_TIME',
    salary: '1200000',
    module: 'SAP FICO',
    companyWebsite: 'https://company.com',
    companyLogo: 'https://company.com/logo.jpg'
  }
})
`

/**
 * Using the sample data in your components
 */
export const usageExample = `
<script setup>
import { getJobSeoConfig } from '~/utils/seoConfig'

// For development/testing, you can use sample data
import { sampleJobData } from '~/utils/sampleData'

// In production, replace with actual API call:
// const { data: job } = await useFetch(\`/api/jobs/\${jobId}\`)

const job = ref(sampleJobData)

// Apply SEO
if (job.value) {
  useSeo(getJobSeoConfig(job.value))
}
</script>
`
