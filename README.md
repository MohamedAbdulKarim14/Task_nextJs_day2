# Next.js Posts App - Day 2 Project

A comprehensive Next.js (App Router) application demonstrating fetch caching strategies, ISR, and advanced rendering techniques.

## Features Implemented

### Core Requirements

- ✅ Posts list on main page with data fetching
- ✅ Dynamic details page for each post
- ✅ Custom loading.js and error.js components
- ✅ Multiple fetch caching strategies: force-cache, no-store, revalidate
- ✅ ISR (Incremental Static Regeneration) with on-demand revalidation

### Build & Production

- ✅ Development vs Production behavior handling
- ✅ Absolute URLs for API calls (JSONPlaceholder)
- ✅ No localhost usage in build process
- ✅ Environment variables for API configuration

### Bonus Features

- ✅ Refresh indicator UI with visual feedback
- ✅ Client-side search filter with real-time results
- ✅ Pagination simulation (5 posts per page)
- ✅ SSR vs Static rendering comparison page
- ✅ ISR revalidation testing page
- ✅ Inline UI explanations about caching behavior

### Code Quality

- ✅ ZERO comments in all code files
- ✅ MINIMAL Tailwind CSS (max 1 class per element)
- ✅ Clean, maintainable structure
- ✅ Production-ready configuration

## Project Structure

```
app/
├── layout.js                 (Root layout with header/footer)
├── page.js                   (Main posts feed)
├── loading.js                (Root loading UI)
├── error.js                  (Root error boundary)
├── globals.css               (Tailwind styles)
├── PostsListContainer.js     (Client component for search & pagination)
├── posts/
│   └── [id]/
│       ├── page.js           (Dynamic post detail page)
│       ├── loading.js        (Post detail loading UI)
│       └── error.js          (Post detail error boundary)
├── cache-strategies/
│   └── page.js               (Caching strategies explanation)
├── comparison/
│   └── page.js               (SSR vs Static rendering comparison)
└── isr-test/
    └── page.js               (ISR revalidation testing)

lib/
├── fetchStrategies.js        (Fetch helper functions)

package.json
next.config.js
tailwind.config.js
postcss.config.js
.env.local                     (API base URL)
```

## Fetch Caching Strategies Explained

### 1. force-cache

- **Use**: Static content
- **Behavior**: Cached until next deployment
- **Example**: Company info, footer content

### 2. no-store

- **Use**: Real-time data
- **Behavior**: Fresh fetch on every request
- **Example**: Comments, live feeds

### 3. revalidate (ISR)

- **Use**: Balanced freshness & performance
- **Behavior**: Cached, revalidates on-demand after interval
- **Example**: Posts list, product pages

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit http://localhost:3000 to see the app.

### Production Build

```bash
npm run build
npm start
```

## How to Test ISR

1. Navigate to the ISR Test page from the main menu
2. Refresh the page multiple times within 20 seconds - content stays same
3. Wait 20+ seconds and refresh - content regenerates
4. This demonstrates on-demand revalidation

## Environment Variables

The app uses external API (JSONPlaceholder) by default:

```
NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com
```

This is set in `.env.local` to ensure no localhost usage during builds.

## Key Technical Points

- **Dynamic Routes**: Uses `generateStaticParams` for pre-rendering
- **Metadata**: Dynamic metadata generation for SEO
- **Error Handling**: Custom error boundaries with reset capability
- **Loading States**: Skeleton UI for better UX
- **Client Components**: Search and pagination use 'use client'
- **Suspense**: Built-in with async components

## Page Revalidation Intervals

- Main page: 60 seconds
- Post details: 60 seconds
- Cache Strategies: 30 seconds
- SSR vs Static: 45 seconds
- ISR Test: 20 seconds
