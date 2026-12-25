import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Music2,
  PartyPopper,
  Play,
} from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { SERVICE_PREVIEWS } from "@/lib/service-data";
import FAQSection from "@/components/FAQSection";

const HERO_SLIDES = [
  { img: "https://img.youtube.com/vi/lCDVN6IqNeQ/maxresdefault.jpg", label: "Koito · Events", title: "Document the ceremony.", highlight: "Keep It Wise." },
  { img: "https://img.youtube.com/vi/enZbc8KJe8Q/maxresdefault.jpg", label: "Family events", title: "Preserve every", highlight: "meaningful moment." },
  { img: "https://img.youtube.com/vi/bvtSjv0Dgu0/maxresdefault.jpg", label: "Interviews · Music", title: "Let the story", highlight: "be heard." },
];

const FEATURED = [
  { title: "MC Jeremy Exclusive Interview · Part 1", cat: "Music · Interview", meta: "Verified public video · Featured with permission pending", img: "https://img.youtube.com/vi/bvtSjv0Dgu0/hqdefault.jpg", url: "https://www.youtube.com/watch?v=bvtSjv0Dgu0" },
  { title: "MC Jeremy · Part 2", cat: "Music · Interview", meta: "Verified public video · Featured with permission pending", img: "https://i.ytimg.com/vi/PB9t1HQOoio/hqdefault.jpg", url: "https://www.youtube.com/watch?v=PB9t1HQOoio" },
  { title: "VIV KOITO AK CHAIK", cat: "Weddings · Ceremony", meta: "Verified public video · Featured with permission pending", img: "https://img.youtube.com/vi/lCDVN6IqNeQ/hqdefault.jpg", url: "https://www.youtube.com/watch?v=lCDVN6IqNeQ" },
  { title: "Retirement & Thanksgiving Ceremony", cat: "Family event", meta: "Verified public video · Featured with permission pending", img: "https://img.youtube.com/vi/enZbc8KJe8Q/hqdefault.jpg", url: "https://www.youtube.com/watch?v=enZbc8KJe8Q" },
  { title: "Beautiful Engagement Ceremony", cat: "Weddings · Engagement", meta: "Verified public video · Featured with permission pending", img: "https://img.youtube.com/vi/PxEf8x4e-ds/hqdefault.jpg", url: "https://www.youtube.com/watch?v=PxEf8x4e-ds" },
];

const CATEGORY_LINKS = [
  { label: "Weddings", to: "/services/wedding-films-photography", Icon: Heart },
  { label: "Events", to: "/services/event-coverage", Icon: PartyPopper },
  { label: "Music", to: "/services/music-performance-visuals", Icon: Music2 },
  { label: "Portraits", to: "/services/portrait-brand-photography", Icon: Camera },
];

const EVENT_TYPES = [
  {
    type: "Wedding",
    recommendation: "Wedding Films & Photography",
    turnaround: "Photo and film timing is confirmed in your quote.",
  },
  {
    type: "Concert",
    recommendation: "Music Performance Visuals",
    turnaround: "Highlight and full-film timing is set around the edit scope.",
  },
  {
    type: "Corporate",
    recommendation: "Event Coverage",
    turnaround: "Delivery timing is confirmed with your coverage and review needs.",
  },
  {
    type: "Portrait",
    recommendation: "Portrait & Brand Photography",
    turnaround: "Gallery timing is confirmed with the retouching scope.",
  },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [expandedService, setExpandedService] = useState(null);
  const [eventType, setEventType] = useState("Wedding");

  useSeoMetaTags({
    title: "Wise Media Production | Professional Photography & Videography in Eldoret, Kenya",
    description:
      "Wise Media Production is Eldoret's photography and videography studio. We capture weddings, corporate events, music performances, and brand shoots with cinematic artistry.",
    keywords:
      "photography eldoret, videography kenya, wedding photographer eldoret, event coverage kenya, music video production, corporate videography, wise media production",
    url: "https://wisemediaproduction.com",
    image:
      "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website",
  });

  useEffect(() => {
    const timer = setInterval(
      () => setSlide(current => (current + 1) % HERO_SLIDES.length),
      6500,
    );
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slide];
  const selectedEvent = EVENT_TYPES.find(item => item.type === eventType);
  const prev = () => setSlide(currentSlide => (currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setSlide(currentSlide => (currentSlide + 1) % HERO_SLIDES.length);

  return (
    <div className="overflow-x-hidden bg-[#0d1a0f]">
      <section id="home" className="relative h-[100svh] w-screen scroll-mt-28 overflow-hidden">
        {HERO_SLIDES.map((item, index) => (
          <div
            key={item.label}
            aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ${index === slide ? "opacity-100" : "opacity-0"}`}
          >
            <img src={item.img} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080d09]/95 via-[#0d1a0f]/70 to-[#0d1a0f]/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0f]/70 via-transparent to-[#0d1a0f]/15" />
          </div>
        ))}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-center px-6 pb-28 pt-12 sm:px-10 lg:px-16">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#e8dcc8]/25 bg-[#0d1a0f]/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#e8dcc8]">
            {current.label}
          </span>
          <p className="max-w-2xl text-base font-medium tracking-wide text-[#e8dcc8]/80 sm:text-xl">
            {current.title}
          </p>
          <h1 className="mt-1 max-w-4xl font-playfair text-6xl font-medium leading-[1.02] tracking-tight text-[#e8dcc8] sm:text-7xl md:text-8xl lg:text-[104px]">
            {current.highlight}
          </h1>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4392a] px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
            >
              Book a Session <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/portfolio?tab=videos"
              className="inline-flex items-center justify-center rounded-full border border-[#e8dcc8]/40 bg-[#0d1a0f]/25 px-7 py-3.5 text-sm font-semibold text-[#e8dcc8] transition hover:bg-[#e8dcc8]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
            >
              Explore our work
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8dcc8]/30 bg-[#0d1a0f]/30 text-[#e8dcc8] backdrop-blur-sm transition hover:bg-[#0d1a0f]/70 sm:flex"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#e8dcc8]/30 bg-[#0d1a0f]/30 text-[#e8dcc8] backdrop-blur-sm transition hover:bg-[#0d1a0f]/70 sm:flex"
        >
          <ChevronRight className="size-5" />
        </button>
        <div className="absolute bottom-20 right-6 z-20 flex items-center gap-3 sm:bottom-9 sm:right-10">
          <span className="text-xs text-[#e8dcc8]/75">
            {String(slide + 1).padStart(2, "0")}{" "}
            <span className="text-[#e8dcc8]/40">/ {String(HERO_SLIDES.length).padStart(2, "0")}</span>
          </span>
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-label={`Show ${item.label} slide`}
                aria-current={index === slide ? "true" : undefined}
                onClick={() => setSlide(index)}
                className={`h-1 rounded-full transition-all ${index === slide ? "w-8 bg-[#d4392a]" : "w-3 bg-[#e8dcc8]/45 hover:bg-[#e8dcc8]"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="collections"
        className="relative z-20 mx-auto -mt-8 max-w-5xl scroll-mt-28 px-4 sm:px-8"
        aria-label="Explore our services by category"
      >
        <nav className="overflow-hidden rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] shadow-2xl shadow-black/30 sm:rounded-3xl" aria-label="Explore services">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {CATEGORY_LINKS.map(({ label, to, Icon }) => (
              <Link
                key={label}
                to={to}
                className="group flex min-h-16 items-center gap-2.5 border-b border-r border-[#e8dcc8]/10 p-3 transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e8dcc8] sm:min-h-20 sm:p-4"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#e8dcc8]/15 text-[#d4392a] transition-colors group-hover:border-[#d4392a]/50 group-hover:bg-[#d4392a]/10">
                  <Icon className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-[#e8dcc8]">
                  {label}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-[#e8dcc8]/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d4392a]" />
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <section id="live" className="mx-auto max-w-[1440px] scroll-mt-28 px-6 pt-8 sm:px-10 lg:px-16">
        <Link
          to="/live"
          className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#d4392a]/25 bg-[#0a140b] p-5 transition hover:border-[#d4392a]/60 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#d4392a]/10 text-[#d4392a]">
              <Play className="size-5 fill-current" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">Weddings · Parties · Concerts</p>
              <p className="mt-1 font-playfair text-xl text-[#e8dcc8]">Join the story, live.</p>
              <p className="mt-1 text-sm text-[#e8dcc8]/55">Watch live coverage and catch the replay.</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8]">
            Explore live coverage <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </span>
        </Link>
      </section>

      <section id="stats" className="mx-auto max-w-[1440px] scroll-mt-28 px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Based in Eldoret", "Photography · Film · Drone · Live Streaming"],
            ["Founder-led", "Kipngetich Campel · Mr Wise"],
            ["Public work", "Weddings · ceremonies · music · interviews"],
          ].map(([title, detail]) => (
            <div key={title} className="border-l border-[#d4392a]/70 pl-5">
              <p className="font-playfair text-xl text-[#e8dcc8]">{title}</p>
              <p className="mt-1 text-xs leading-5 text-[#e8dcc8]/50">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-28 bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <img
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1100&q=85"
              alt="Camera and production equipment used for visual storytelling"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">Eldoret, Kenya · Our Story</span>
            <h2 className="mt-4 font-playfair text-4xl leading-tight text-[#e8dcc8] sm:text-5xl">
              We Tell Stories<br /><em>Through Visuals</em>
            </h2>
            <p className="mt-6 leading-7 text-[#e8dcc8]/65">
              Wise Media Production is an Eldoret-based photography, videography, drone-services and live-streaming business led by Kipngetich Campel, known as Mr Wise.
            </p>
            <p className="mt-4 leading-7 text-[#e8dcc8]/65">
              Its public work includes wedding and family-event coverage, music performances and interviews.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8] transition hover:text-[#d4392a]"
            >
              Discover our story <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-5 flex items-end justify-between gap-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">What We Do</span>
              <h2 className="mt-2 font-playfair text-3xl text-[#e8dcc8] sm:text-4xl">Our Services</h2>
            </div>
            <Link
              to="/services"
              className="hidden items-center gap-2 pb-1 text-sm text-[#e8dcc8]/65 transition hover:text-[#d4392a] sm:inline-flex"
            >
              View all services <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
            {SERVICE_PREVIEWS.map(service => {
              const isExpanded = expandedService === service.slug;
              return (
                <article
                  key={service.slug}
                  className="group flex min-h-36 min-w-[260px] flex-1 snap-start flex-col rounded-xl border border-[#e8dcc8]/10 bg-[#0a140b] p-3.5 transition duration-300 hover:border-[#d4392a]/50 hover:shadow-lg hover:shadow-black/20"
                >
                  <Link to={`/services/${service.slug}`} className="flex flex-1 flex-col">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d4392a]">{service.num} / Wise Media</p>
                    <h3 className="mt-1.5 truncate font-playfair text-base leading-tight text-[#e8dcc8]" title={service.title}>{service.title}</h3>
                    <p className="mt-1.5 line-clamp-1 text-xs leading-5 text-[#e8dcc8]/55">{service.desc}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-semibold text-[#e8dcc8]">
                      Explore service <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                  <div className="pt-2">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`deliverables-${service.slug}`}
                      onClick={() => setExpandedService(isExpanded ? null : service.slug)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e8dcc8]/55 transition hover:text-[#e8dcc8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
                    >
                      {isExpanded ? "Hide deliverables" : "See deliverables"}
                      <ChevronDown className={`size-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                    <div
                      id={`deliverables-${service.slug}`}
                      aria-label={`${service.title} deliverables`}
                      className={`mt-2 flex flex-wrap gap-1.5 ${isExpanded ? "" : "hidden"}`}
                    >
                      {service.deliverables.map(item => (
                        <span key={item} className="rounded-full border border-[#e8dcc8]/15 bg-[#0d1a0f] px-2.5 py-1 text-[10px] text-[#e8dcc8]/75">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <Link to="/services" className="mt-6 inline-flex items-center gap-2 text-sm text-[#e8dcc8]/70 sm:hidden">
            View all services <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section id="portfolio" className="scroll-mt-28 bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-9 flex items-end justify-between gap-5 sm:mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">Featured Work</span>
              <h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Latest Projects</h2>
            </div>
            <Link
              to="/portfolio?tab=videos"
              className="inline-flex items-center gap-2 pb-1 text-sm text-[#e8dcc8]/65 transition hover:text-[#d4392a]"
            >
              View full portfolio <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {FEATURED.map(item => (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                key={item.title}
                aria-label={`View ${item.title} case study`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0d1a0f]">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      View case study <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-semibold text-[#e8dcc8] sm:text-base">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#d4392a]">{item.cat}</p>
                  <p className="mt-1 text-xs text-[#e8dcc8]/50">{item.meta}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />

      <section
        id="booking-cta"
        className="relative scroll-mt-28 overflow-hidden px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1800&q=85"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1a0f]/85" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e8dcc8]/70">Your vision. Our lens.</span>
          <h2 className="mt-4 font-playfair text-4xl leading-tight text-[#e8dcc8] sm:text-6xl">
            Let&apos;s Create Something <span className="text-[#d4392a]">Extraordinary</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#e8dcc8]/70">
            Start with the occasion. We&apos;ll shape a coverage plan around your story.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose an event type">
            {EVENT_TYPES.map(item => (
              <button
                key={item.type}
                type="button"
                aria-pressed={eventType === item.type}
                onClick={() => setEventType(item.type)}
                className={`rounded-full border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8] ${eventType === item.type ? "border-[#d4392a] bg-[#d4392a] text-white" : "border-[#e8dcc8]/25 bg-[#0d1a0f]/50 text-[#e8dcc8]/75 hover:border-[#e8dcc8]/50 hover:text-white"}`}
              >
                {item.type}
              </button>
            ))}
          </div>

          <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-[#e8dcc8]/15 bg-[#0d1a0f]/70 p-4 text-left backdrop-blur-sm" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4392a]">Suggested package</p>
            <p className="mt-1 font-semibold text-[#e8dcc8]">{selectedEvent.recommendation}</p>
            <p className="mt-2 text-sm leading-6 text-[#e8dcc8]/65">
              Turnaround: {selectedEvent.turnaround}
            </p>
          </div>

          <div className="mt-7 flex flex-col items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
            >
              Plan your shoot <ArrowRight className="size-4" />
            </Link>
            <p className="text-xs text-[#e8dcc8]/65">Private gallery on request · Delivery plan confirmed before booking</p>
          </div>
        </div>
      </section>
    </div>
  );
}
