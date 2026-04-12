import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

const HERO_SLIDES = [
  {
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=90",
    label: "Wedding",
    title: "Creating More Than Just",
    highlight: "memories.",
  },
  {
    img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1800&q=90",
    label: "Music",
    title: "We Live For The",
    highlight: "moment.",
  },
  {
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1800&q=90",
    label: "Events",
    title: "Every Story Deserves To Be",
    highlight: "told.",
  },
];

const STATS = [
  { num: "200+", label: "Events Covered" },
  { num: "150+", label: "Weddings" },
  { num: "50+", label: "Artists Worked With" },
  { num: "8+", label: "Years of Excellence" },
];

const FEATURED = [
  { title: "Nairobi Fashion Week", cat: "Events", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80" },
  { title: "Sarah & James — Wedding", cat: "Weddings", img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80" },
  { title: "Album Launch Concert", cat: "Music", img: "https://images.unsplash.com/photo-1501386761578-eaa54b2cf648?w=600&q=80" },
  { title: "Garden Ceremony", cat: "Weddings", img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&q=80" },
];

const SERVICES_PREVIEW = [
  { title: "Event Coverage", desc: "Cinematic coverage of corporate galas, product launches, and cultural events.", img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=80" },
  { title: "Wedding Films", desc: "Timeless visual storytelling for your most cherished day.", img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&q=80" },
  { title: "Music Visuals", desc: "Electric performance coverage that captures energy and artistry.", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80" },
];

export default function Home() {
  const [slide, setSlide] = useState(0);

  // SEO Meta Tags
  useSeoMetaTags({
    title: "Wise Media Production | Professional Photography & Videography in Eldoret, Kenya",
    description: "Wise Media Production is Eldoret's premier photography and videography studio. We capture weddings, corporate events, music performances, and brand shoots with cinematic artistry. Book us today.",
    keywords: "photography eldoret, videography kenya, wedding photographer eldoret, event coverage kenya, music video production, corporate videography, wise media production",
    url: "https://wisemediaproduction.com",
    image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website"
  });

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setSlide(s => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setSlide(s => (s + 1) % HERO_SLIDES.length);

  const current = HERO_SLIDES[slide];

  return (
    <div className="bg-[#0d1a0f]">
      {/* HERO */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 z-10 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Slides */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`}
          >
            <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d1a0f]/90 via-[#0d1a0f]/60 to-[#0d1a0f]/30" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-center px-8 lg:px-20 max-w-7xl mx-auto">
          <span className="text-xs font-source font-semibold tracking-[0.3em] uppercase text-red-500 mb-4">{current.label}</span>
          <p className="font-source text-lg md:text-xl text-cream/70 tracking-widest uppercase mb-2">{current.title}</p>
          <h1 className="font-playfair italic text-6xl md:text-8xl lg:text-[110px] text-cream leading-none mb-10">
            {current.highlight}
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-cream border border-yellow/30 text-[#fffff] font-source font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-red-600 hover:text-white transition-colors duration-300"
            >
              Book a Session
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-3 border border-cream/30 text-cream font-source text-xs tracking-[0.2em] uppercase px-8 py-4 hover:border-cream transition-colors duration-300"
            >
              Explore <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Prev / Next */}
        <button
type="button"
onClick={prev}
onMouseDown={e => e.preventDefault()}
className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-cream/10 hover:bg-cream/20 border border-cream/20 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-cream" />
        </button>
        <button
type="button"
onClick={next}
onMouseDown={e => e.preventDefault()}
className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-cream/10 hover:bg-cream/20 border border-cream/20 flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-cream" />
        </button>

        {/* Slide counter */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
          <span className="font-source text-cream/60 text-sm">
            <span className="text-cream font-bold">{slide + 1}</span>
            <span className="text-cream/30 text-xs">/{HERO_SLIDES.length}</span>
          </span>
          <div className="flex gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onMouseDown={e => e.preventDefault()}
                onClick={() => setSlide(i)}
                className={`h-px transition-all duration-300 ${i === slide ? "w-12 bg-red-500" : "w-5 bg-cream/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-red-600 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(({ num, label }) => (
            <div key={label} className="text-center">
              <p className="font-playfair text-3xl md:text-4xl font-bold text-white">{num}</p>
              <p className="font-source text-xs tracking-[0.15em] uppercase text-white/70 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
              alt="Wise Media Team"
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute -bottom-5 -right-5 w-40 h-40 border-2 border-red-600 hidden md:block" />
            <div className="absolute top-6 -left-6 bg-red-600 text-white px-5 py-4 hidden md:block">
              <p className="font-playfair text-3xl font-bold">8+</p>
              <p className="font-source text-xs tracking-widest uppercase text-white/80">Years</p>
            </div>
          </div>
          <div>
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
            <h2 className="font-playfair text-5xl md:text-6xl text-cream leading-tight mt-4 mb-8">
              We Tell Stories<br /><em>Through Visuals</em>
            </h2>
            <p className="font-source text-cream/60 leading-relaxed mb-6">
              At Wise Media Production, we believe every moment deserves to be immortalized with artistry and intention. Founded with a passion for visual storytelling, we've become Nairobi's most trusted partner for events, weddings, and music production.
            </p>
            <p className="font-source text-cream/60 leading-relaxed mb-10">
              From the tender exchange of vows to the electric atmosphere of a live concert — we approach every project with meticulous attention to detail and cutting-edge cinematography.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 text-cream font-source text-xs font-bold tracking-[0.2em] uppercase border-b border-red-600 pb-1 hover:text-red-500 transition-colors"
            >
              Discover Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 px-6 bg-[#0a140b]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">What We Do</span>
              <h2 className="font-playfair text-5xl md:text-6xl text-cream mt-3 leading-tight">Our <em>Services</em></h2>
            </div>
            <Link
              to="/services"
              className="mt-6 md:mt-0 inline-flex items-center gap-3 text-cream/50 hover:text-red-500 font-source text-xs tracking-[0.2em] uppercase transition-colors"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-1">
            {SERVICES_PREVIEW.map((s, i) => (
              <div key={i} className="relative group overflow-hidden h-[420px]">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0f] via-[#0d1a0f]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-red-500 text-xs font-source tracking-[0.2em] uppercase">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-playfair text-2xl text-cream mt-2 mb-3">{s.title}</h3>
                  <p className="font-source text-cream/50 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Featured Work</span>
              <h2 className="font-playfair text-5xl md:text-6xl text-cream mt-3">Latest <em>Projects</em></h2>
            </div>
            <Link
              to="/portfolio"
              className="mt-6 md:mt-0 inline-flex items-center gap-3 text-cream/50 hover:text-red-500 font-source text-xs tracking-[0.2em] uppercase transition-colors"
            >
              View Full Portfolio <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
            {FEATURED.map((item, i) => (
              <Link
                to="/portfolio"
                key={i}
                className="relative group overflow-hidden h-[280px] md:h-[380px]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-[#0d1a0f]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 border border-cream/50 flex items-center justify-center mx-auto mb-3">
                      <Play className="w-4 h-4 text-cream ml-0.5" />
                    </div>
                    <p className="font-playfair text-cream italic text-lg">{item.title}</p>
                    <p className="font-source text-red-500 text-xs tracking-widest uppercase mt-1">{item.cat}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 px-6 bg-[#0a140b]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Client Love</span>
          <blockquote className="font-playfair italic text-3xl md:text-5xl text-cream leading-relaxed mt-8 mb-8">
            "Wise Media didn't just capture our wedding — they captured our entire love story. Every frame is a work of art."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80"
              alt="Amara Okonkwo"
              className="w-12 h-12 rounded-full object-cover border-2 border-red-600"
            />
            <div className="text-left">
              <p className="font-source font-bold text-cream text-sm">Amara Okonkwo</p>
              <p className="font-source text-cream/40 text-xs tracking-widest uppercase">Bride, 2024</p>
            </div>
          </div>
          <Link to="/about#testimonials" className="inline-flex items-center gap-3 mt-10 text-cream/50 hover:text-red-500 font-source text-xs tracking-[0.2em] uppercase transition-colors">
            Read All Testimonials <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* CTA BAND */}
      <section
        className="relative py-32 px-6 overflow-hidden"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80)", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-[#0d1a0f]/85" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-playfair text-5xl md:text-7xl text-cream italic mb-6">
            Let's Create Something <span className="text-red-500">Extraordinary</span>
          </h2>
          <p className="font-source text-cream/60 text-lg mb-10 leading-relaxed">
            Your vision. Our lens. Together, we make history.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-10 py-5 transition-colors duration-300"
          >
            Start Your Project <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}