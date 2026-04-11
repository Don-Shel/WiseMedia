# Google Search Console - Action Plan for Wise Media Production

## 🎯 Immediate Actions (Do These First)

### 1. Set Up Google Search Console Account (5 minutes)
- [ ] Go to [Google Search Console](https://search.google.com/search-console)
- [ ] Sign in with your Google account
- [ ] Click "Start now"

### 2. Add Property to GSC (5 minutes)
- [ ] Click "Add Property"
- [ ] Select "URL prefix"
- [ ] Enter: `https://wisemediaproduction.com`
- [ ] Click "Continue"

### 3. Verify Website Ownership (5-10 minutes)
Choose one verification method:

**Option A: HTML File (Recommended)**
- [ ] Download the HTML verification file from GSC
- [ ] Upload to `/public/` directory as `google-site-verification-[code].html`
- [ ] Click "Verify" in GSC
- [ ] Wait for verification (usually instant)

**Option B: HTML Meta Tag**
- [ ] Copy the meta tag from GSC
- [ ] Add to `index.html` `<head>` section:
```html
<meta name="google-site-verification" content="[verification-code]" />
```
- [ ] Save and deploy
- [ ] Click "Verify" in GSC

**Option C: Google Analytics**
- [ ] Connect your Google Analytics account
- [ ] GSC will verify through Analytics tracking

### 4. Submit XML Sitemap (2 minutes)
- [ ] In GSC, go to "Sitemaps" (left menu)
- [ ] Click "Add/test sitemap"
- [ ] Enter: `sitemap.xml`
- [ ] Click "Submit"
- [ ] Monitor status on Sitemaps dashboard
- [ ] Expected: "Success" status within 24 hours

### 5. Request Indexing for Homepage (2 minutes)
- [ ] In GSC, go to "URL inspection" (top search box)
- [ ] Paste: `https://wisemediaproduction.com`
- [ ] Click "Request Indexing"
- [ ] Wait for "Inspection finished" message

### 6. Check Mobile Usability (2 minutes)
- [ ] Go to "Mobile Usability" report
- [ ] Verify "No issues found"
- [ ] If issues appear, fix them and request re-test

---

## 🔍 First Week Setup

### Day 1: Verification & Sitemap Submission
- [x] Create all SEO files (DONE - automated)
- [ ] Verify website in GSC
- [ ] Submit sitemap
- [ ] Request homepage indexing

### Day 2-3: Monitor Crawl stats
- [ ] Check "Crawl stats" dashboard
- [ ] Verify no crawl errors
- [ ] Check "Coverage" report
- [ ] Ensure all pages show as "Indexed"

### Day 4-5: Configure Settings
- [ ] Set preferred domain (www vs non-www)
- [ ] Configure crawl rate (leave as default: "Let Google Optimize")
- [ ] Verify all essential pages are crawled
- [ ] Check robots.txt in GSC Robots.txt tester

### Day 6-7: Monitor & Document
- [ ] Take baseline screenshots of all GSC reports
- [ ] Document current rankings (if any)
- [ ] Document current traffic
- [ ] Set up Google Analytics integration

---

## 📊 Ongoing Monitoring (Weekly)

### Every Monday
- [ ] Check GSC "Messages" for alerts
- [ ] Review "Coverage" report for new errors
- [ ] Check crawl error rate
- [ ] Verify no index issues

### Weekly Performance Review
- [ ] Check organic click count
- [ ] Check impressions
- [ ] Review pages with low CTR (< 2%)
- [ ] Note top performing keywords

---

## 🔧 Monthly Optimization Tasks

### Month 1: Foundation
- [ ] Complete all setup steps
- [ ] Verify sitemap indexed
- [ ] Ensure all pages indexed
- [ ] Submit 10 additional pages to index

### Month 2: Content Optimization
- [ ] Improve title tags for top pages
- [ ] Improve meta descriptions
- [ ] Add FAQ schema to Contact page
- [ ] Create blog or resource content

### Month 3: Link Building
- [ ] Research local Kenya photography directories
- [ ] Research Eldoret business directories
- [ ] Reach out for local citations
- [ ] Request backlinks from partners

---

## 📈 Performance Targets

### Baseline Expectations (Month 1-2)
- 0-10 keywords ranking
- 0-50 impressions/month
- 0-5 clicks/month

### Realistic Goals (Month 3-6)
- 50-200 keywords ranking
- 500-2000 impressions/month
- 10-50 clicks/month

### Growth Goals (Month 6-12)
- 300-800 keywords ranking
- 5000-15000 impressions/month
- 200-1000 clicks/month

### Long-term Goals (Year 1+)
- 1000+ keywords ranking
- 20000+ impressions/month
- 1000+ organic visitors/month
- Multiple top-3 rankings

---

## 🛠️ Troubleshooting Guide

### Issue: Sitemap not accepted
**Solution:**
- [ ] Verify sitemap.xml is accessible at `/sitemap.xml`
- [ ] Validate XML format at [XML Validator](https://www.xmlvalidation.com/)
- [ ] Check console error logs
- [ ] Rebuild project: `npm run build`
- [ ] Resubmit sitemap

### Issue: Pages not indexed
**Solution:**
- [ ] Check "Coverage" report for specific errors
- [ ] Verify page is accessible (no 404s)
- [ ] Check robots.txt allows indexing
- [ ] Verify no noindex meta tag
- [ ] Request indexing manually via URL Inspection

### Issue: Crawler can't access pages
**Solution:**
- [ ] Verify robots.txt allows all paths
- [ ] Check for authentication requirements
- [ ] Verify no JavaScript blocking crawlers
- [ ] Test mobile rendering
- [ ] Check for redirect loops

### Issue: Mobile usability issues
**Solution:**
- [ ] Test on multiple devices
- [ ] Check viewport meta tag
- [ ] Verify touch elements are clickable
- [ ] Check text is readable without zoom
- [ ] Fix any CSS issues on mobile

---

## 📝 Monitoring Checklist Template

Use this weekly to track progress:

```
Week of: _______________

GSC Status:
- [ ] No error messages
- [ ] Sitemap status: _________
- [ ] Total indexed pages: _________
- [ ] New errors: YES / NO

Performance:
- [ ] Total clicks: _________
- [ ] Total impressions: _________
- [ ] Average CTR: _________%
- [ ] Average position: _________

Top Keywords:
1. _______________ (Position: ___)
2. _______________ (Position: ___)
3. _______________ (Position: ___)

Actions Taken:
- [ ] _____________________
- [ ] _____________________
- [ ] _____________________

Next Week Goals:
- [ ] _____________________
- [ ] _____________________
```

---

## 🎯 Ranking Strategy for "Wise Media"

### Objective: Rank #1 for "Wise Media" searches

### Strategy:

1. **Brand Authority**
   - Ensure exact match domain ranking
   - Consistent brand mention across pages
   - Structured data with brand name

2. **Content Strategy**
   - Create unique, valuable content
   - Blog posts about photography/videography
   - Case studies and testimonials
   - Showcase distinctive services

3. **Link Building**
   - Get backlinks mentioning "Wise Media"
   - Local business citations
   - Photography directory listings
   - Industry partnerships

4. **Social Signals**
   - Active YouTube channel
   - Instagram presence
   - Facebook engagement
   - Social sharing of content

5. **Technical Excellence**
   - Fast page load
   - Mobile optimization
   - Schema markup
   - Security (HTTPS)

---

## 📞 Support & Resources

### If you get stuck:
1. Check [Google Search Console Help](https://support.google.com/webmasters/)
2. Review [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
3. Test with [Google Rich Results Test](https://search.google.com/test/rich-results)
4. Use [PageSpeed Insights](https://pagespeed.web.dev/)

---

**Created:** April 2026
**For:** Wise Media Production
**Domain:** wisemediaproduction.com
