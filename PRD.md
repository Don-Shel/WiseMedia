# Product Requirements Document (PRD)

## Project Name
Wise Media Production Website

## Overview
Wise Media Production is a brand website for a Kenya-based photography and videography studio. The site presents the companys services, portfolio, company story, and a contact path for bookings and enquiries.

## Objectives
- Position Wise Media Production as a premium visual production studio in Kenya.
- Showcase services, portfolio, and creative capabilities with a polished, cinematic design.
- Generate leads through a contact form and direct booking call-to-action.
- Provide social proof and company information with a clean, mobile-first experience.

## Target Audience
- Couples planning weddings and events.
- Brands and businesses seeking event coverage or corporate videography.
- Artists and musicians looking for music video and performance production.
- Marketing teams needing portrait, brand, and campaign photography.

## Core Pages
1. Home
2. Portfolio
3. Services
4. About
5. Contact
6. Privacy
7. Terms

## Key Features
- Responsive navigation bar with mobile menu and sticky header.
- Hero carousel / slideshow on the home page with featured visuals.
- Service preview cards and detailed services pages.
- Portfolio section with tabbed browsing for photography and video content.
- YouTube video integration in portfolio when API keys are configured.
- Contact form powered by EmailJS for lead capture.
- Footer with social links, contact details, and policy links.
- SEO meta tags per page for better search visibility.

## Functional Requirements
### Navigation
- Main navigation should include: Home, Portfolio, Services, About, Contact.
- CTA button should link to Contact page for bookings.
- Mobile hamburger menu should open and close cleanly.

### Home Page
- Hero section with rotating background images, title, and call-to-action buttons.
- Stats summary section highlighting company metrics (events covered, weddings, artists worked with, years of excellence).
- About teaser with brand story and link to About page.
- Service preview cards linking to Services page.
- Featured portfolio grid linking to Portfolio.

### Portfolio Page
- Tab controls for photography and video content.
- Category filters for photography: All, Weddings, Events, Music, Portraits, Behind the Scenes.
- Lightbox-style photo preview for photography items.
- Video tab should fetch channel videos via YouTube API when configured.
- Search and pagination support for video results.

### Services Page
- Service detail panels for Event Coverage, Wedding Films & Photography, Music Performance Visuals, Portrait & Brand Photography.
- Each service should include features and imagery.
- Process timeline section describing consultation, planning, production, editing, and delivery.
- Final CTA to contact for a quote.

### About Page
- Company story, values, mission, and visual branding.
- Overview of experience and team approach.

### Contact Page
- Contact information including phone, email, and location.
- Contact form fields: first name, last name, email, phone, event/project date, message, and services required.
- Form submission triggers EmailJS email workflow.
- Social links to Instagram, YouTube, and Facebook.

### Legal Pages
- Privacy page with site privacy policy information.
- Terms page with terms of service details.

## Non-functional Requirements
- Use React + Vite + Tailwind CSS for the frontend.
- Mobile-first design with responsive layouts.
- Fast loading performance and optimized imagery.
- Accessible page semantics and keyboard-friendly navigation.
- Consistent brand styling with dark background and accent red tones.
- SEO enhancements using page-specific meta tags.

## Technical Stack
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- EmailJS for contact form integration
- YouTube Data API integration for portfolio videos
- Radix UI / custom components for UI elements
- `@tanstack/react-query` for data fetching state

## Success Metrics
- Increased contact form submissions / booking enquiries.
- Higher engagement on Portfolio and Services pages.
- Improved time-on-site for potential clients.
- Clear brand positioning and conversion-driven page layout.

## Assumptions
- Company contact and social details are current and accurate.
- YouTube API credentials may be configured for video content.
- Privacy and Terms pages are required for legal compliance.
- Images are placeholders until final branded photography is provided.

## Future Enhancements
- Add client testimonials and reviews.
- Add pricing packages or booking calendar.
- Add a blog or news section for recent projects.
- Add dynamic CMS-managed portfolio content.
