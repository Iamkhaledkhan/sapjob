# Dynamic SEO Implementation Guide

This guide explains how to implement dynamic meta tags (Open Graph) and JSON-LD schema for SEO across your SAP Jobs Portal.

## 📁 Files Created

1. **`composables/useSeo.js`** - Main composable for setting SEO dynamically
2. **`utils/seoConfig.js`** - SEO configurations for all page types
3. **Example pages** - Jobs, Training, and Freelance pages with dynamic SEO

## 🚀 How to Use

### 1. For Static Pages (Home, About, Contact, etc.)

For pages with fixed content, use predefined configs from `seoConfig.js`:

```vue
<script setup>
import { seoConfig } from '~/utils/seoConfig'

// Use predefined config
useSeo(seoConfig.home)
</script>
```

### 2. For Dynamic Pages (Job Details, Course Details, etc.)

For pages with dynamic content, use the helper functions:

```vue
<script setup>
import { getJobSeoConfig } from '~/utils/seoConfig'

// Fetch your data
const { data: job } = await useFetch(`/api/jobs/${jobId}`)

// Generate and apply SEO
if (job.value) {
  useSeo(getJobSeoConfig(job.value))
}
</script>
```

### 3. Custom SEO Configuration

For unique pages, pass a custom config directly:

```vue
<script setup>
useSeo({
  title: 'Custom Page Title',
  description: 'Custom description',
  keywords: 'custom, keywords',
  image: 'https://yoursite.com/image.jpg',
  url: 'https://yoursite.com/custom-page',
  type: 'website',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Custom Page'
  }
})
</script>
```

## 🔧 Configuration

### Update Site URL

In `utils/seoConfig.js` and `composables/useSeo.js`, replace:

```javascript
const siteUrl = 'https://yoursite.com' // Replace with your actual domain
```

### Update Social Media Handles

In `composables/useSeo.js`, update:

```javascript
twitterSite: '@YourTwitterHandle',
twitterCreator: '@YourTwitterHandle',
```

## 📊 Schema Types Available

### 1. WebSite Schema (Home Page)
- Includes search action for search engines
- Best for main homepage

### 2. JobPosting Schema (Job Details)
Required fields:
- `title` - Job title
- `description` - Job description
- `datePosted` - Posted date (ISO format)
- `employmentType` - FULL_TIME, PART_TIME, CONTRACTOR, etc.
- `hiringOrganization` - Company details
- `jobLocation` - Location details
- `baseSalary` - Salary information (optional)

### 3. Course Schema (Training Courses)
Required fields:
- `name` - Course name
- `description` - Course description
- `provider` - Organization/instructor
- `courseMode` - online, offline, blended
- `hasCourseInstance` - Course details
- `offers` - Pricing (optional)

### 4. CollectionPage Schema (Listing Pages)
- Used for jobs listing, courses listing, etc.

## 📝 Data Structure Examples

### Job Data Structure
```javascript
{
  id: '123',
  title: 'SAP FICO Consultant',
  company: 'Tech Solutions Pvt Ltd',
  location: 'Mumbai, India',
  description: 'Full job description...',
  requirements: ['Requirement 1', 'Requirement 2'],
  postedDate: '2026-01-10',
  expiryDate: '2026-02-10',
  employmentType: 'FULL_TIME',
  salary: '1200000',
  module: 'SAP FICO',
  companyWebsite: 'https://company.com',
  companyLogo: 'https://company.com/logo.jpg'
}
```

### Course Data Structure
```javascript
{
  id: '456',
  title: 'SAP FICO Complete Training',
  module: 'SAP FICO',
  description: 'Course description...',
  duration: '8 weeks',
  price: '25000',
  instructor: 'John Doe',
  code: 'FICO-101',
  mode: 'online',
  thumbnail: 'https://example.com/thumbnail.jpg',
  topics: ['Topic 1', 'Topic 2']
}
```

### Project Data Structure
```javascript
{
  id: '789',
  title: 'SAP Migration Project',
  module: 'SAP S/4HANA',
  description: 'Project description...',
  location: 'Remote',
  budget: '500000',
  duration: '3 months',
  client: 'Company Name',
  postedDate: '2026-01-10',
  skills: ['Skill 1', 'Skill 2']
}
```

## 🎯 What Gets Generated

### Meta Tags (in `<head>`)
```html
<!-- Basic -->
<title>Page Title</title>
<meta name="description" content="Description">
<meta name="keywords" content="keywords">

<!-- Open Graph -->
<meta property="og:title" content="Page Title">
<meta property="og:description" content="Description">
<meta property="og:image" content="https://image.jpg">
<meta property="og:url" content="https://yoursite.com/page">
<meta property="og:type" content="website">

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Page Title">
<meta name="twitter:description" content="Description">
<meta name="twitter:image" content="https://image.jpg">

<!-- Canonical -->
<link rel="canonical" href="https://yoursite.com/page">
```

### JSON-LD Schema (in `<head>`)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Job Title",
  ...
}
</script>
```

## ✅ Testing Your SEO

### 1. Test Meta Tags
- **Facebook Debugger**: https://developers.facebook.com/tools/debug/
- **Twitter Card Validator**: https://cards-dev.twitter.com/validator
- **LinkedIn Post Inspector**: https://www.linkedin.com/post-inspector/

### 2. Test JSON-LD Schema
- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **Schema Markup Validator**: https://validator.schema.org/

### 3. View in Browser
Open DevTools (F12) → Elements tab → Check `<head>` section

## 🔍 Best Practices

1. **Image Sizes**
   - OG Image: 1200x630px (recommended)
   - Twitter Image: 1200x675px (recommended)

2. **Text Lengths**
   - Title: 50-60 characters
   - Description: 150-160 characters
   - Keywords: 5-10 relevant keywords

3. **Required Images**
   Create these default images:
   - `/public/images/og-default.jpg` - Default fallback
   - `/public/images/og-home.jpg` - Home page
   - `/public/images/og-jobs.jpg` - Jobs page
   - `/public/images/og-training.jpg` - Training page
   - `/public/images/og-freelance.jpg` - Freelance page
   - `/public/images/og-job-default.jpg` - Job detail fallback
   - `/public/images/og-course-default.jpg` - Course detail fallback
   - `/public/images/og-project-default.jpg` - Project detail fallback

4. **Date Formats**
   Use ISO 8601 format: `2026-01-10` or `2026-01-10T10:00:00Z`

5. **Employment Types**
   - FULL_TIME
   - PART_TIME
   - CONTRACTOR
   - TEMPORARY
   - INTERN
   - VOLUNTEER
   - PER_DIEM
   - OTHER

## 🚨 Common Issues

### Issue: SEO not updating
**Solution**: Clear browser cache or use incognito mode

### Issue: Schema validation errors
**Solution**: Verify all required fields are provided in your data

### Issue: Images not showing in social shares
**Solution**: Ensure images are publicly accessible and use absolute URLs

## 📚 Additional Resources

- [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Nuxt 3 SEO Docs](https://nuxt.com/docs/getting-started/seo-meta)
