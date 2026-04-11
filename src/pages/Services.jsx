import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

const SERVICES = [
  {
    num: "01",
    title: "Event Coverage",
    desc: "From intimate gatherings to grand galas, we document your events with cinematic precision. Our team deploys multi-camera setups and professional lighting to ensure every moment is captured with broadcast-quality results.",
    features: ["Multi-camera production", "Same-day highlight reel", "4K resolution delivery", "Professional color grading", "Drone aerial coverage", "Dedicated project manager"],
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80",
  },
  {
    num: "02",
    title: "Wedding Films & Photography",
    desc: "Your love story is unique — your wedding visuals should be too. We blend documentary and fine-art photography to create a timeless visual narrative of your most cherished day.",
    features: ["8-10 hour coverage", "Cinematic wedding film", "400+ edited photos", "Engagement shoot included", "Online gallery delivery", "Premium album design"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80",
  },
  {
    num: "03",
    title: "Music Performance Visuals",
    desc: "We understand music. Our team captures the raw energy and emotion of live performance with dynamic multi-angle shooting, professional audio sync, and post-production that brings your artistry to life.",
    features: ["Live concert coverage", "Music video production", "Artist promo shoots", "Social media cuts", "Professional audio mix", "Distribution-ready masters"],
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=80",
  },
  {
    num: "04",
    title: "Portrait & Brand Photography",
    desc: "Professional portraits that command attention. Whether for executive headshots, artist lookbooks, or brand campaigns, we craft imagery that tells your story with authority and elegance.",
    features: ["Studio & location sessions", "Executive headshots", "Brand campaign visuals", "Product photography", "Retouching included", "Commercial licensing"],
    img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=900&q=80",
  },
];

const PROCESS = [
  { step: "01", title: "Initial Consultation", desc: "We begin with a deep dive into your vision, goals, timeline, and creative brief." },
  { step: "02", title: "Pre-Production Planning", desc: "Detailed shot lists, location scouting, equipment setup and team briefing." },
  { step: "03", title: "Production Day", desc: "Our team executes with precision, artistry and the flexibility to capture the unexpected." },
  { step: "04", title: "Post-Production", desc: "Expert editing, color grading, and sound design to create the final masterpiece." },
  { step: "05", title: "Delivery & Review", desc: "Final delivery via private online gallery with unlimited revisions until you're thrilled." },
];

export default function Services() {
  // SEO Meta Tags
  useSeoMetaTags({
    title: "Services | Wise Media Production - Professional Photography & Videography",
    description: "Discover our professional photography and videography services including event coverage, wedding films, music video production, and corporate videography in Eldoret, Kenya.",
    keywords: "photography services eldoret, videography services kenya, wedding videography, event videography, music video production, corporate videography, professional photographer",
    url: "https://wisemediaproduction.com/services",
    image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website"
  });

  return (
    <div className="bg-[#0d1a0f] min-h-screen">
      {/* PAGE HEADER */}
      <div
        className="relative pt-36 pb-24 px-6 text-center overflow-hidden"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1600&q=80)", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-[#0d1a0f]/88" />
        <div className="relative z-10">
          <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">What We Offer</span>
          <h1 className="font-playfair text-6xl md:text-8xl text-cream italic mt-4">Services</h1>
          <p className="font-source text-cream/50 mt-6 max-w-xl mx-auto leading-relaxed">
            World-class visual production services tailored for brands, couples, artists, and organizations who demand excellence.
          </p>
        </div>
      </div>

      {/* SERVICES LIST */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        {SERVICES.map((s, i) => (
          <div
            key={i}
            className={`grid md:grid-cols-2 gap-12 items-center mb-28 ${i % 2 === 1 ? "md:grid-flow-dense" : ""}`}
          >
            <div className={`relative ${i % 2 === 1 ? "md:col-start-2" : ""}`}>
              <img src={s.img} alt={s.title} className="w-full h-[480px] object-cover" />
              <div className="absolute -bottom-4 -left-4 bg-red-600 px-5 py-3">
                <span className="font-playfair text-white text-4xl font-bold italic">{s.num}</span>
              </div>
            </div>
            <div className={i % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}>
              <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Service {s.num}</span>
              <h2 className="font-playfair text-4xl md:text-5xl text-cream mt-4 mb-6 leading-tight italic">{s.title}</h2>
              <p className="font-source text-cream/60 leading-relaxed mb-8">{s.desc}</p>
              <ul className="grid grid-cols-2 gap-3 mb-10">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2 font-source text-sm text-cream/70">
                    <Check className="w-4 h-4 text-red-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors"
              >
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* PROCESS */}
      <div className="bg-[#0a140b] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">How We Work</span>
            <h2 className="font-playfair text-5xl text-cream italic mt-4">Our Process</h2>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {PROCESS.map(({ step, title, desc }) => (
              <div key={step} className="text-center group">
                <div className="w-16 h-16 border border-red-600/40 group-hover:border-red-600 group-hover:bg-red-600/10 flex items-center justify-center mx-auto mb-5 transition-colors">
                  <span className="font-playfair text-red-500 text-xl font-bold">{step}</span>
                </div>
                <h3 className="font-source font-bold text-cream text-sm tracking-wide mb-3">{title}</h3>
                <p className="font-source text-cream/40 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 px-6 text-center">
        <h2 className="font-playfair text-5xl md:text-6xl text-cream italic mb-6">Ready to Begin?</h2>
        <p className="font-source text-cream/50 mb-10 max-w-lg mx-auto">Let's discuss your project and create something extraordinary together.</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-10 py-5 transition-colors"
        >
          Get a Quote <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}