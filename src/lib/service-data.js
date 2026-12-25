export const SERVICE_PREVIEWS = [
  {
    slug: "event-coverage",
    num: "01",
    title: "Event Coverage",
    desc: "Photography and film coverage planned around your occasion.",
    deliverables: ["Scope confirmed in quote"],
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    slug: "wedding-films-photography",
    num: "02",
    title: "Wedding Films & Photography",
    desc: "Candid photography and a cinematic film for your wedding.",
    deliverables: ["Coverage and deliverables confirmed in quote"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    slug: "music-performance-visuals",
    num: "03",
    title: "Music Performance Visuals",
    desc: "Live performance, music and interview coverage.",
    deliverables: ["Format confirmed in quote"],
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80",
  },
  {
    slug: "portrait-brand-photography",
    num: "04",
    title: "Portrait & Brand Photography",
    desc: "[Needs Verification] Portrait and brand-session scope.",
    deliverables: ["Service scope pending owner confirmation"],
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=900&q=80",
  },
];

export const SERVICES = [
  {
    slug: "event-coverage",
    num: "01",
    title: "Event Coverage",
    desc: "We photograph and film selected ceremonies and events. The coverage format, location, setup, edits and delivery plan are confirmed in a tailored quote.",
    features: ["Photography coverage", "Videography coverage", "Drone coverage — where suitable and permitted", "Occasion-specific edit scope", "Quote-based delivery timeline", "[Needs Verification] package details"],
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    slug: "wedding-films-photography",
    num: "02",
    title: "Wedding Films & Photography",
    desc: "Weddings, pre-weddings and relationship ceremonies can be covered through photography and/or film. Coverage choices and deliverables are agreed before booking.",
    features: ["Photography and/or film", "Wedding, pre-wedding or engagement coverage", "Quote-based edit and gallery options", "Quote-based delivery timeline", "[Needs Verification] album and print options", "[Needs Verification] package pricing"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    slug: "music-performance-visuals",
    num: "03",
    title: "Music Performance Visuals",
    desc: "Video coverage of live performances, interviews and artist features, based on the agreed format and site conditions.",
    features: ["Live performance coverage", "Interview coverage", "Artist feature coverage", "[Needs Verification] social media edits", "[Needs Verification] audio mix and masters", "Quote-based delivery plan"],
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80",
  },
  {
    slug: "portrait-brand-photography",
    num: "04",
    title: "Portrait & Brand Photography",
    desc: "[Needs Verification] This website-only category may include portrait or brand sessions after the owner confirms the scope.",
    features: ["[Needs Verification] portrait sessions", "[Needs Verification] location or studio options", "[Needs Verification] brand imagery", "[Needs Verification] retouching", "[Needs Verification] commercial licensing", "Quote required"],
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=900&q=80",
  },
];

export function findServiceBySlug(slug) {
  return SERVICES.find(service => service.slug === slug);
}
