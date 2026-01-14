/**
 * Dynamic SEO Composable for Meta Tags and JSON-LD Schema
 * @param {Object} config - SEO configuration object
 * @param {string} config.title - Page title
 * @param {string} config.description - Page description
 * @param {string} config.image - Open Graph image URL
 * @param {string} config.url - Canonical URL
 * @param {string} config.type - Open Graph type (website, article, etc.)
 * @param {Object} config.schema - JSON-LD schema object
 * @param {string} config.keywords - Meta keywords
 * @param {Object} config.twitter - Twitter-specific overrides
 */
export const useSeo = (config) => {
  const {
    title,
    description,
    image,
    url,
    type = 'website',
    schema,
    keywords,
    twitter = {},
  } = config

  const siteUrl = 'https://yoursite.com' // Replace with your actual domain
  const siteName = 'SAP Jobs India'
  const defaultImage = `${siteUrl}/images/og-default.jpg`

  // Set Meta Tags (Open Graph, Twitter, etc.)
  useSeoMeta({
    // Basic Meta
    title: title,
    description: description,
    keywords: keywords,

    // Open Graph
    ogTitle: title,
    ogDescription: description,
    ogImage: image || defaultImage,
    ogUrl: url || siteUrl,
    ogType: type,
    ogSiteName: siteName,

    // Twitter Card
    twitterCard: twitter.card || 'summary_large_image',
    twitterTitle: twitter.title || title,
    twitterDescription: twitter.description || description,
    twitterImage: twitter.image || image || defaultImage,
    twitterSite: twitter.site || '@YourTwitterHandle',
    twitterCreator: twitter.creator || '@YourTwitterHandle',
  })

  // Set Canonical URL and other head elements
  useHead({
    link: [
      {
        rel: 'canonical',
        href: url || siteUrl,
      },
    ],
  })

  // Set JSON-LD Schema if provided
  if (schema) {
    useHead({
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify(schema),
        },
      ],
    })
  }
}
