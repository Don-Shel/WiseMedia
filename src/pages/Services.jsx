import { Link } from "react-router-dom";
import { Check, ArrowRight, Camera, Heart, Music2, Aperture } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { SERVICES } from "@/lib/service-data";

const PROCESS = [
  { step: "01", title: "Initial Consultation", desc: "We begin with a deep dive into your vision, goals, timeline, and creative brief." },
  { step: "02", title: "Pre-Production Planning", desc: "Detailed shot lists, location scouting, equipment setup and team briefing." },
  { step: "03", title: "Production Day", desc: "Our team executes with precision, artistry and the flexibility to capture the unexpected." },
  { step: "04", title: "Post-Production", desc: "Expert editing, color grading, and sound design to create the final masterpiece." },
  { step: "05", title: "Delivery & Review", desc: "Final delivery via private online gallery with unlimited revisions until you're thrilled." },
];
const ICONS = [PartyIcon, Heart, Music2, Camera];
function PartyIcon(props) { return <Aperture {...props} />; }

export default function Services() {
  useSeoMetaTags({
    title: "Services | Wise Media Production - Professional Photography & Videography",
    description: "Discover our professional photography and videography services including event coverage, wedding films, music video production, and corporate videography in Eldoret, Kenya.",
    keywords: "photography services eldoret, videography services kenya, wedding videography, event videography, music video production, corporate videography, professional photographer",
    url: "https://wisemediaproduction.com/services", image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png", type: "website"
  });
  return <div className="min-h-screen bg-[#0d1a0f]">
    <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-14 sm:px-10 sm:pt-20 lg:px-16"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">What We Offer</span><h1 className="mt-3 font-playfair text-5xl font-medium text-[#e8dcc8] sm:text-6xl">Services</h1><p className="mt-4 max-w-2xl leading-7 text-[#e8dcc8]/60">World-class visual production services tailored for brands, couples, artists, and organizations who demand excellence.</p></section>
    <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-16"><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{SERVICES.map((service, index) => { const Icon = ICONS[index % ICONS.length]; return <article key={service.slug} className="overflow-hidden rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] transition hover:-translate-y-1 hover:border-[#d4392a]/50 hover:shadow-xl hover:shadow-black/20"><Link to={`/services/${service.slug}`} aria-label={`Learn about ${service.title}`} className="group block"><div className="relative aspect-[4/3] overflow-hidden"><img src={service.img} alt={service.title} className="size-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" /><span className="absolute left-4 top-4 rounded-full bg-[#0d1a0f]/75 p-2.5 text-[#e8dcc8] backdrop-blur"><Icon className="size-4" /></span></div><div className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-[#d4392a]">Service {service.num}</p><h2 className="mt-2 font-playfair text-xl text-[#e8dcc8]">{service.title}</h2><p className="mt-2 text-sm leading-6 text-[#e8dcc8]/60">{service.desc}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8]">Service details <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span></div></Link><ul className="flex flex-col gap-2 border-t border-[#e8dcc8]/10 px-5 py-4">{service.features.slice(0, 3).map(feature => <li key={feature} className="flex items-center gap-2 text-xs text-[#e8dcc8]/60"><Check className="size-3.5 shrink-0 text-[#d4392a]" />{feature}</li>)}</ul><Link to="/contact" className="mx-5 mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4392a]/50 px-4 py-2 text-sm font-semibold text-[#e8dcc8] transition hover:bg-[#d4392a] hover:text-white">Enquire now <ArrowRight className="size-4" /></Link></article>; })}</div></section>
    <section className="bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16"><div className="mx-auto max-w-[1440px]"><div className="mb-10 max-w-xl"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">How We Work</span><h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Our Process</h2></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{PROCESS.map(({ step, title, desc }) => <article key={step} className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] p-5"><span className="inline-grid size-10 place-items-center rounded-full bg-[#d4392a]/10 text-sm font-semibold text-[#d4392a]">{step}</span><h3 className="mt-5 font-sans text-base font-semibold text-[#e8dcc8]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#e8dcc8]/55">{desc}</p></article>)}</div></div></section>
    <section className="px-6 py-20 text-center sm:px-10"><h2 className="font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Ready to Begin?</h2><p className="mx-auto mt-4 max-w-lg leading-7 text-[#e8dcc8]/60">Let&apos;s discuss your project and create something extraordinary together.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b52e20]">Get a Quote <ArrowRight className="size-4" /></Link></section>
  </div>;
}
