export const SERVICE_PREVIEWS = [
  {
    slug: "event-coverage",
    num: "01",
    title: "Event Coverage",
    desc: "From intimate gatherings to grand galas, we document your events with cinematic precision.",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    slug: "wedding-films-photography",
    num: "02",
    title: "Wedding Films & Photography",
    desc: "Your love story is unique — your wedding visuals should be too.",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    slug: "music-performance-visuals",
    num: "03",
    title: "Music Performance Visuals",
    desc: "We capture the raw energy and emotion of live performance with dynamic visuals.",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80",
  },
];

export const SERVICES = [
  {
    slug: "event-coverage",
    num: "01",
    title: "Event Coverage",
    desc: "From intimate gatherings to grand galas, we document your events with cinematic precision. Our team deploys multi-camera setups and professional lighting to ensure every moment is captured with broadcast-quality results.",
    features: ["Multi-camera production", "Same-day highlight reel", "4K resolution delivery", "Professional color grading", "Drone aerial coverage", "Dedicated project manager"],
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    slug: "wedding-films-photography",
    num: "02",
    title: "Wedding Films & Photography",
    desc: "Your love story is unique — your wedding visuals should be too. We blend documentary and fine-art photography to create a timeless visual narrative of your most cherished day.",
    features: ["8-10 hour coverage", "Cinematic wedding film", "400+ edited photos", "Engagement shoot included", "Online gallery delivery", "Premium album design"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    slug: "music-performance-visuals",
    num: "03",
    title: "Music Performance Visuals",
    desc: "We understand music. Our team captures the raw energy and emotion of live performance with dynamic multi-angle shooting, professional audio sync, and post-production that brings your artistry to life.",
    features: ["Live concert coverage", "Music video production", "Artist promo shoots", "Social media cuts", "Professional audio mix", "Distribution-ready masters"],
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80",
  },
  {
    slug: "portrait-brand-photography",
    num: "04",
    title: "Portrait & Brand Photography",
    desc: "Professional portraits that command attention. Whether for executive headshots, artist lookbooks, or brand campaigns, we craft imagery that tells your story with authority and elegance.",
    features: ["Studio & location sessions", "Executive headshots", "Brand campaign visuals", "Product photography", "Retouching included", "Commercial licensing"],
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=900&q=80",
  },
];

export function findServiceBySlug(slug) {
  return SERVICES.find(service => service.slug === slug);
}
