# SAP Jobs India - Nuxt 3 Application

Enterprise-style Nuxt 3 application for India's leading SAP job portal platform.

## Tech Stack

- **Framework**: Nuxt 3
- **Language**: JavaScript (Composition API)
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **Icons**: Lucide Vue Next

## Project Structure

```
sap_jobs_app/
├── assets/
│   └── css/
│       └── main.css          # Custom Tailwind styles
├── components/
│   ├── hero/
│   │   └── HeroSection.vue
│   ├── layout/
│   │   ├── AppHeader.vue
│   │   └── AppFooter.vue
│   └── sections/
│       ├── FeaturedModules.vue
│       ├── TrainingCourses.vue
│       ├── FreelanceProjects.vue
│       ├── WhyChooseUs.vue
│       └── Testimonials.vue
├── composables/
│   └── useUi.js              # UI helper composable
├── layouts/
│   └── default.vue           # Default layout
├── pages/
│   └── index.vue             # Homepage
├── plugins/
│   └── lucide.client.js      # Lucide icons registration
├── public/
│   └── images/               # Static images
├── services/
│   └── api.js                # API service abstraction
├── store/
│   └── ui.js                 # Pinia UI store
├── utils/
│   └── constants.js          # App constants
├── nuxt.config.js            # Nuxt configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json              # Dependencies
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## Features

- Responsive design optimized for mobile, tablet, and desktop
- Mobile menu with Pinia state management
- Hero section with job search form
- Featured SAP modules showcase
- Training courses catalog
- Freelance projects section
- Why choose us features
- Customer testimonials
- SEO-optimized meta tags
- Inter font family integration
- Lucide icon system

## Design System

### Colors

- **Primary**: `hsl(227, 96%, 15%)` - Dark blue
- **Secondary**: `hsl(214, 90%, 44%)` - Blue
- **Accent**: `hsl(170, 100%, 37%)` - Teal
- **Background**: `hsl(216, 33%, 97%)` - Light gray
- **Foreground**: `hsl(220, 13%, 18%)` - Dark gray

### Button Styles

- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-accent` - Accent/highlight button
- `.btn-outline` - Outlined button

### Card Styles

- `.card-hover` - Interactive card with hover effect

## Customization

### Adding New SAP Modules

Edit `utils/constants.js` and add to the `SAP_MODULES` array:

```javascript
{
  id: 'new-module',
  name: 'SAP Module Name',
  description: 'Module description',
  jobs: '1,000+',
  icon: 'icon-name',
  color: 'blue'
}
```

### Adding New Training Courses

Edit `utils/constants.js` and add to the `TRAINING_COURSES` array.

### Modifying Navigation

Edit `utils/constants.js` and update the `NAV_LINKS` array.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Proprietary - All rights reserved
