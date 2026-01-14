/**
 * SEO Configuration for different pages
 * Contains meta data and JSON-LD schemas for each page type
 */

const siteUrl = 'https://yoursite.com' // Replace with your actual domain

export const seoConfig = {
  // Home Page SEO
  home: {
    title: 'SAP Jobs India | Find SAP Jobs, Training & Freelance Projects',
    description:
      "India's trusted platform for SAP professionals. Find verified SAP jobs, professional training courses, and freelance projects across FICO, MM, SD, ABAP, S/4HANA.",
    keywords:
      'SAP Jobs India, SAP FICO Jobs, SAP MM Jobs, SAP SD Jobs, SAP ABAP Jobs, SAP S/4HANA Jobs, SAP Training, SAP Freelance',
    image: `${siteUrl}/images/og-home.jpg`,
    url: siteUrl,
    type: 'website',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'SAP Jobs India',
      url: siteUrl,
      description:
        "India's trusted platform for SAP professionals. Find verified SAP jobs, training, and freelance projects.",
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  },

  // Jobs Listing Page SEO
  jobs: {
    title: 'SAP Jobs in India | Latest SAP Career Opportunities',
    description:
      'Browse latest SAP job openings across India. Find positions in SAP FICO, MM, SD, ABAP, S/4HANA, and more modules from top companies.',
    keywords: 'SAP Jobs, SAP Careers, SAP Job Openings, SAP Vacancies India',
    image: `${siteUrl}/images/og-jobs.jpg`,
    url: `${siteUrl}/jobs`,
    type: 'website',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'SAP Jobs in India',
      description: 'Browse latest SAP job openings across India',
      url: `${siteUrl}/jobs`,
    },
  },

  // Training Courses Page SEO
  training: {
    title: 'SAP Training Courses in India | Online & Classroom Learning',
    description:
      'Professional SAP training courses with certification. Learn SAP FICO, MM, SD, ABAP, S/4HANA from industry experts.',
    keywords:
      'SAP Training, SAP Courses, SAP Certification, SAP Online Training India',
    image: `${siteUrl}/images/og-training.jpg`,
    url: `${siteUrl}/training`,
    type: 'website',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'SAP Training Courses',
      description: 'Professional SAP training courses with certification',
      url: `${siteUrl}/training`,
    },
  },

  // Freelance Projects Page SEO
  freelance: {
    title: 'SAP Freelance Projects | Remote SAP Consultant Opportunities',
    description:
      'Find SAP freelance and consulting projects. Remote opportunities for experienced SAP professionals across all modules.',
    keywords:
      'SAP Freelance, SAP Projects, SAP Consulting, SAP Remote Work',
    image: `${siteUrl}/images/og-freelance.jpg`,
    url: `${siteUrl}/freelance`,
    type: 'website',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'SAP Freelance Projects',
      description: 'Remote SAP consulting and freelance opportunities',
      url: `${siteUrl}/freelance`,
    },
  },
}

/**
 * Generate SEO config for individual job posting
 * @param {Object} job - Job data object
 */
export const getJobSeoConfig = (job) => ({
  title: `${job.title} - ${job.company} | SAP Jobs India`,
  description: job.description.substring(0, 160) + '...',
  keywords: `${job.module}, SAP Jobs, ${job.location}, ${job.company}`,
  image: job.companyLogo || `${siteUrl}/images/og-job-default.jpg`,
  url: `${siteUrl}/jobs/${job.id}`,
  type: 'article',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.postedDate,
    validThrough: job.expiryDate,
    employmentType: job.employmentType || 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company,
      sameAs: job.companyWebsite,
      logo: job.companyLogo,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
        addressCountry: 'IN',
      },
    },
    baseSalary: job.salary
      ? {
          '@type': 'MonetaryAmount',
          currency: 'INR',
          value: {
            '@type': 'QuantitativeValue',
            value: job.salary,
            unitText: 'YEAR',
          },
        }
      : undefined,
  },
})

/**
 * Generate SEO config for training course
 * @param {Object} course - Course data object
 */
export const getCourseSeoConfig = (course) => ({
  title: `${course.title} - SAP Training Course | SAP Jobs India`,
  description: course.description.substring(0, 160) + '...',
  keywords: `${course.module}, SAP Training, SAP Course, SAP Certification`,
  image: course.thumbnail || `${siteUrl}/images/og-course-default.jpg`,
  url: `${siteUrl}/training/${course.id}`,
  type: 'article',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: course.instructor || 'SAP Jobs India',
    },
    courseCode: course.code,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: course.mode || 'online',
      duration: course.duration,
      instructor: {
        '@type': 'Person',
        name: course.instructor,
      },
    },
    offers: course.price
      ? {
          '@type': 'Offer',
          price: course.price,
          priceCurrency: 'INR',
        }
      : undefined,
  },
})

/**
 * Generate SEO config for freelance project
 * @param {Object} project - Project data object
 */
export const getProjectSeoConfig = (project) => ({
  title: `${project.title} - SAP Freelance Project | SAP Jobs India`,
  description: project.description.substring(0, 160) + '...',
  keywords: `${project.module}, SAP Freelance, SAP Project, ${project.location}`,
  image: `${siteUrl}/images/og-project-default.jpg`,
  url: `${siteUrl}/freelance/${project.id}`,
  type: 'article',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: project.title,
    description: project.description,
    datePosted: project.postedDate,
    employmentType: 'CONTRACTOR',
    hiringOrganization: {
      '@type': 'Organization',
      name: project.client || 'Confidential',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: project.location || 'Remote',
        addressCountry: 'IN',
      },
    },
  },
})
