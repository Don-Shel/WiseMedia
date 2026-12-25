import { useEffect } from 'react';

/**
 * SEO Meta Tags Component
 * Dynamically updates document meta tags for each page
 * Improves search engine optimization and social media sharing
 * 
 * @param {Object} config - SEO configuration object
 * @param {string} config.title - Page title (max 60 characters)
 * @param {string} config.description - Page description (max 160 characters)
 * @param {string} config.keywords - Comma-separated keywords
 * @param {string} config.url - Full page URL
 * @param {string} config.image - Social media image URL
 * @param {string} config.type - OpenGraph type (website, article, etc)
 * @param {string} config.author - Page author
 * @param {Object} config.schema - Structured data (LD+JSON)
 */
export const useSeoMetaTags = (config) => {
  useEffect(() => {
    const {
      title = 'Wise Media Production | Professional Photography & Videography in Eldoret, Kenya',
      description = 'Wise Media Production - Professional photography and videography in Eldoret, Kenya',
      keywords = 'photography eldoret, videography kenya, wise media production',
      url = '/',
      image = 'https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png',
      type = 'website',
      author = 'Wise Media Production',
      schema = null,
      robots = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
    } = config || {};

    // Update basic meta tags
    document.title = title;
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', author);
    updateMetaTag('robots', robots);
    const canonicalUrl = /^https?:\/\//i.test(url) ? url : `${window.location.origin}${url.startsWith('/') ? url : `/${url}`}`;
    updateCanonicalLink(canonicalUrl);

    // Update Open Graph tags
    updateMetaTag('og:title', title, 'property');
    updateMetaTag('og:description', description, 'property');
    updateMetaTag('og:url', canonicalUrl, 'property');
    updateMetaTag('og:type', type, 'property');
    updateMetaTag('og:image', image, 'property');
    updateMetaTag('og:locale', 'en_KE', 'property');
    updateMetaTag('og:site_name', 'Wise Media Production', 'property');

    // Update Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);

    // Update structured data if provided
    if (schema) {
      updateStructuredData(schema);
    }
  }, [
    config?.title,
    config?.description,
    config?.keywords,
    config?.url,
    config?.image,
    config?.type,
    config?.author,
    config?.robots,
    config?.schema
  ]);
};

/**
 * Update or create a meta tag
 */
const updateMetaTag = (name, content, type = 'name') => {
  if (!content) return;

  const attribute = type === 'property' ? 'property' : 'name';
  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

/**
 * Update or create canonical link
 */
const updateCanonicalLink = (url) => {
  let link = document.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  link.setAttribute('href', url);
};

/**
 * Update structured data (LD+JSON)
 */
const updateStructuredData = (schema) => {
  // Remove existing schema if present
  const existingSchema = document.querySelector('script[type="application/ld+json"][data-page-schema]');
  if (existingSchema) {
    existingSchema.remove();
  }

  // Add new schema
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-page-schema', 'true');
  script.innerHTML = JSON.stringify(schema);
  document.head.appendChild(script);
};

export default useSeoMetaTags;
