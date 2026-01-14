# SEO Quick Reference

## 🎯 Common Use Cases

### 1. Static Page (Home, About, Contact)
```vue
<script setup>
import { seoConfig } from '~/utils/seoConfig'

useSeo(seoConfig.home)
// or seoConfig.jobs, seoConfig.training, seoConfig.freelance
</script>
```

### 2. Dynamic Single Item (Job, Course, Project)
```vue
<script setup>
import { getJobSeoConfig } from '~/utils/seoConfig'

const route = useRoute()
const { data: job } = await useFetch(`/api/jobs/${route.params.id}`)

if (job.value) {
  useSeo(getJobSeoConfig(job.value))
}
</script>
```

### 3. Custom Page
```vue
<script setup>
useSeo({
  title: 'Page Title',
  description: 'Page description',
  image: 'https://yoursite.com/image.jpg',
  url: 'https://yoursite.com/page',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page Name'
  }
})
</script>
```

## 📋 Required Fields by Page Type

### Job Posting
```javascript
{
  id, title, company, location, description,
  postedDate, employmentType, module
}
```

### Training Course
```javascript
{
  id, title, module, description,
  duration, price, instructor, mode
}
```

### Freelance Project
```javascript
{
  id, title, module, description,
  location, budget, duration, postedDate
}
```

## 🔧 Update Checklist

- [ ] Replace `https://yoursite.com` in `utils/seoConfig.js`
- [ ] Replace `https://yoursite.com` in `composables/useSeo.js`
- [ ] Update `@YourTwitterHandle` in `composables/useSeo.js`
- [ ] Create default OG images in `/public/images/`
- [ ] Test with Facebook Debugger & Google Rich Results

## 🖼️ Required Images

```
/public/images/
  ├── og-default.jpg (1200x630px)
  ├── og-home.jpg
  ├── og-jobs.jpg
  ├── og-training.jpg
  ├── og-freelance.jpg
  ├── og-job-default.jpg
  ├── og-course-default.jpg
  └── og-project-default.jpg
```

## 🧪 Testing URLs

- **Facebook**: https://developers.facebook.com/tools/debug/
- **Twitter**: https://cards-dev.twitter.com/validator
- **Google**: https://search.google.com/test/rich-results
- **LinkedIn**: https://www.linkedin.com/post-inspector/

## 📊 Schema Types

| Page Type | Schema Type |
|-----------|-------------|
| Home | WebSite |
| Job Detail | JobPosting |
| Course Detail | Course |
| Project Detail | JobPosting (CONTRACTOR) |
| Listing Pages | CollectionPage |

## ⚡ Quick Commands

### View Meta Tags in Page
```javascript
// In browser console
document.querySelectorAll('meta').forEach(meta =>
  console.log(meta.getAttribute('property') || meta.getAttribute('name'),
  meta.getAttribute('content'))
)
```

### View JSON-LD Schema
```javascript
// In browser console
document.querySelectorAll('script[type="application/ld+json"]')
  .forEach(s => console.log(JSON.parse(s.textContent)))
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Meta not updating | Clear cache / Use incognito |
| Image not showing | Check image URL is absolute & public |
| Schema errors | Verify required fields in data |
| Duplicate title tags | Remove static meta from nuxt.config.js |

## 💡 Pro Tips

1. Always use absolute URLs for images
2. Keep titles under 60 characters
3. Keep descriptions under 160 characters
4. Use ISO date format: `2026-01-10`
5. Test in multiple social platforms
6. Update sitemap after adding new pages
