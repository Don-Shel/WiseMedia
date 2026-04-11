# SEO & Google Search Console Setup Guide for Wise Media Production

## Overview

This guide provides comprehensive instructions for setting up and optimizing Wise Media Production's website for Google Search Console and search engine visibility.

## ✅ Implemented SEO Optimizations

### 1. **Technical SEO Foundation**

#### robots.txt
- ✅ Created `/public/robots.txt` with proper crawling directives
- Allows Googlebot with no crawl delay
- Blocks low-quality bots (MJ12bot, AhrefsBot, SemrushBot)
- Includes sitemap location
- **Location:** `public/robots.txt`

#### Dynamic Sitemap Generation
- ✅ Created Node.js script for dynamic sitemap generation
- Includes all website routes with priority and change frequency
- Automatically generated during build process
- Updated dynamically as pages change
- **Script Location:** `scripts/generate-sitemap.js`

### 2. **Meta Tags Optimization**

#### Enhanced HTML Header (`index.html`)
- ✅ Comprehensive meta tags for all pages
- OpenGraph tags for social media sharing
- Twitter Card tags for enhanced social previews
- Complete LocalBusiness schema.org markup
- Organization schema markup
- Geographic location meta tags (Eldoret, Kenya)
- Performance preconnects and DNS prefetches

### 3. **Page-Specific SEO**

#### SEO Hook System (`use-seo-meta-tags.js`)
- ✅ Dynamic meta tag management per page
- Automatic title and description updates
- Canonical URLs for each page
- Structured data (LD+JSON) support
- Twitter card and OpenGraph tag updates
- Automatic scroll-to-top on navigation

#### Page Optimizations Applied To:
- ✅ **Home** - Homepage title and description
- ✅ **Portfolio** - Portfolio showcase optimization
- ✅ **Services** - Service offerings SEO
- ✅ **About** - Company information SEO
- ✅ **Contact** - Contact page SEO with CTA
- ✅ **Privacy** - Privacy policy SEO
- ✅ **Terms** - Terms of service SEO

### 4. **Structured Data (Schema.org)**

#### LocalBusiness Schema
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Wise Media Production",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Eldoret",
    "addressCountry": "KE"
  },
  "telephone": "+254721144292",
  "email": "info@wisemedia.co.ke",
  "openingHoursSpecification": [...]
}
```

#### Service Schema
- Event Coverage
- Wedding Photography
- Music Video Production
- Corporate Videography

## 📋 Google Search Console Setup Steps

### Step 1: Verify Website Ownership

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Click "Add Property"
3. Choose "URL Prefix" method
4. Enter: `https://wisemediaproduction.com`
5. Verify using one of these methods:
   - **Recommended:** HTML file upload
   - Alternative: HTML tag in `<head>`
   - Alternative: Google Analytics

### Step 2: Submit Sitemap

1. In Google Search Console, go to "Sitemaps"
2. Click "Add/Test Sitemap"
3. Enter: `sitemap.xml`
4. Google will validate and index the sitemap
5. Monitor status on the Sitemaps page

### Step 3: Verify robots.txt

1. Go to "Settings" → "Crawl stats"
2. Ensure Google can crawl the website
3. Go to "Settings" → "Robots.txt tester"
4. Verify robots.txt is properly configured
5. Check that important pages are allowed

### Step 4: Monitor Indexation

1. Go to "Coverage" report
2. Ensure all pages are:
   - ✅ "Submitted and indexed"
   - No "Excluded" pages unless intentional
3. Check for any "Error" statuses
4. Request indexing for any missing pages

### Step 5: Monitor Search Performance

1. Go to "Performance" dashboard
2. Monitor:
   - **Total Clicks**: Traffic to website
   - **Impressions**: Search results visibility
   - **Average CTR**: Click-through rate
   - **Average Position**: Search ranking position
3. Identify top pages and keywords
4. Fix any pages with high impressions but low CTR

### Step 6: Check Mobile Usability

1. Go to "Mobile Usability" report
2. Ensure no issues reported
3. Fix any mobile rendering issues
4. Test on multiple devices

## 🚀 SEO Best Practices Already Implemented

### ✅ On-Page SEO
- Optimized page titles (keyword + brand)
- Meta descriptions (150-160 characters)
- Keywords research integrated
- Strategic keyword placement
- Proper heading hierarchy (H1, H2, H3)
- Internal linking possibilities

### ✅ Technical SEO
- Mobile-responsive design
- Fast page load times (Vite optimized)
- Clean, semantic HTML
- Proper URL structure
- No duplicate content
- HTTPS security
- Structured data (schema.org)
- Open Graph tags
- Twitter Card tags

### ✅ Site Architecture
- Clear site structure
- Logical URL hierarchy
- Easy navigation
- Internal linking opportunities
- XML sitemap
- robots.txt optimization

### ✅ Local SEO (Eldoret, Kenya)
- LocalBusiness schema
- Address and contact info
- Opening hours
- Service area specification
- Geo-targeted keywords
- Geographic meta tags

## 📊 Recommended Additional Optimizations

### 1. **Content Optimization**
- Add FAQ schema for common questions
- Create blog with fresh content
- Optimize image alt text
- Add more long-form content
- Create content clusters around key services

### 2. **Link Building**
- Get backlinks from local Ken directories
- Partner with Eldoret businesses
- Submit to photography directories
- Guest post opportunities
- Local citation building

### 3. **Local SEO Expansion**
- Google My Business optimization
- Local citation consistency (NAP)
- Local link building
- Local review generation
- Local schema markup

### 4. **Keyword Research & Targeting**
- Focus on local keywords: "photographer eldoret", "videographer eldoret"
- Long-tail keywords: "wedding photographer eldoret kenya"
- Service-specific keywords: "event videography eldoret"
- Competitor keywords analysis
- Keyword gap analysis

### 5. **Content Strategy**
- Blog posts on photography tips
- Showcase customer testimonials
- Create how-to guides
- Video embedded content
- FAQ section with schema

### 6. **Technical Enhancements**
- Core Web Vitals optimization
- Image optimization and lazy loading
- CSS/JS minification
- Caching strategy
- CDN implementation

## 🔍 Monitoring & Maintenance

### Weekly Tasks
- Check Google Search Console alerts
- Review crawl errors
- Monitor search console messages
- Check indexation status

### Monthly Tasks
- Analyze search performance trends
- Review top pages and keywords
- Check mobile usability
- Verify structured data

### Quarterly Tasks
- Conduct keyword research
- Analyze competitor strategies
- Update content
- Review technical SEO
- Build backlinks

## 📝 Key Metrics to Track

```
1. Organic Traffic: Total visitors from search engines
2. Keyword Rankings: Position for target keywords
3. CTR (Click-Through Rate): Percentage clicking search result
4. Impressions: Times website appears in search results
5. Crawl Budget: Pages Google crawls
6. Indexation Rate: Pages indexed vs total pages
7. Core Web Vitals: LCP, FID, CLS
8. Mobile Traffic: Visitors from mobile devices
9. Backlinks: Number and quality of links
10. Conversion Rate: Bookings from organic traffic
```

## 🎯 Target Keywords

### Primary Keywords (High Volume)
- photography eldoret
- videography kenya
- wedding photographer eldoret
- event videography eldoret

### Secondary Keywords (Medium Volume)
- music video production eldoret
- corporate videography kenya
- professional photographer eldoret
- video production services eldoret

### Long-Tail Keywords (Low Volume, High Intent)
- best wedding photographer eldoret kenya
- event videography services eldoret
- music video producer eldoret
- professional photography studio eldoret
- videography packages eldoret

## 🔧 Build & Deploy Instructions

### Building for Production
```bash
npm run build
# This automatically generates sitemap.xml
```

### Deploying to Production
1. Build: `npm run build`
2. Upload `dist` folder to hosting
3. Verify robots.txt is accessible
4. Verify sitemap.xml is accessible
5. Submit to Google Search Console

## ✅ Verification Checklist

- [x] robots.txt created and accessible
- [x] sitemap.xml generation script created
- [x] index.html enhanced with meta tags
- [x] Schema.org structured data added
- [x] SEO hook system implemented
- [x] All pages optimized with SEO hook
- [x] Open Graph tags configured
- [x] Twitter Card tags configured
- [x] Canonical URLs set
- [x] Performance optimizations added
- [ ] Google Search Console setup (manual step)
- [ ] Sitemap submitted to GSC (manual step)
- [ ] robots.txt verified in GSC (manual step)
- [ ] Mobile usability verified (manual step)
- [ ] Search performance monitoring setup (manual step)

---

## Quick Links

- [Google Search Console](https://search.google.com/search-console)
- [Google Analytics](https://analytics.google.com)
- [Lighthouse Audit](https://chrome.google.com/webstore/detail/lighthouse/blipmdconlkpombljlkpstvnztVTNyZe)
- [Schema.org Validator](https://validator.schema.org/)
- [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- [PageSpeed Insights](https://pagespeed.web.dev/)

---

**Last Updated:** April 2026
**Website:** wisemediaproduction.com
**SEO Level:** Complete Technical Foundation
