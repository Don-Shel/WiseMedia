import { Link } from "react-router-dom";
import { ArrowRight, Camera, Heart, Music2, Aperture } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { SERVICES } from "@/lib/service-data";

const PROCESS = [
  { step: "01", title: "Initial Consultation", desc: "Share the occasion, location, format and desired coverage." },
  { step: "02", title: "Scope Confirmation", desc: "Confirm the practical coverage plan and available setup." },
  { step: "03", title: "Production", desc: "Carry out the agreed photography or film scope." },
  { step: "04", title: "Post-Production", desc: "Edit or prepare the agreed deliverables; scope is confirmed in the quote." },
  { step: "05", title: "Delivery & Review", desc: "Delivery format and review options are stated in the proposal. [Needs Verification]" },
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
    <section className="mx-auto max-w-[1280px] px-6 pb-14 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">What We Offer</span>
      <h1 className="mt-3 font-playfair text-5xl font-medium text-[#e8dcc8] sm:text-6xl">Services</h1>
      <p className="mt-4 max-w-2xl leading-7 text-[#e8dcc8]/60">
        Photography, videography, drone services and live streaming for Eldoret occasions and creative projects. Specific deliverables and prices are confirmed by quote.
      </p>
    </section>
    <section className="mx-auto max-w-[1280px] px-6 pb-24 sm:px-10 lg:px-16">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[index % ICONS.length];
          const needsVerification = service.slug === "portrait-brand-photography";

          return (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              aria-label={`Learn about ${service.title}`}
              className="group overflow-hidden rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] transition duration-300 hover:-translate-y-1 hover:border-[#d4392a]/45 hover:shadow-xl hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]"
            >
              <div className="relative aspect-[16/8] overflow-hidden bg-[#101b13]">
                <img
                  src={service.img}
                  alt={`${service.title} service`}
                  className="size-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a140b]/55 to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#e8dcc8]/20 bg-[#0d1a0f]/80 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#e8dcc8] backdrop-blur">
                  <Icon className="size-4 text-[#d4392a]" />
                  Service {service.num}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <h2 className="font-playfair text-2xl leading-tight text-[#e8dcc8] sm:text-3xl">{service.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[#e8dcc8]/60">{service.desc}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8dcc8]/10 pt-5">
                  <span className={`text-xs font-medium ${needsVerification ? "text-amber-200" : "text-[#e8dcc8]/50"}`}>
                    {needsVerification ? "[Needs Verification] Owner confirmation required" : "Scope and deliverables confirmed by quote"}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8]">
                    Explore service <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
    <section className="bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">How We Work</span>
          <h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Our Process</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map(({ step, title, desc }) => (
            <article key={step} className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] p-6">
              <span className="inline-grid size-10 place-items-center rounded-full bg-[#d4392a]/10 text-sm font-semibold text-[#d4392a]">{step}</span>
              <h3 className="mt-5 font-sans text-base font-semibold text-[#e8dcc8]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#e8dcc8]/55">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="px-6 py-20 text-center sm:px-10"><h2 className="font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Ready to Begin?</h2><p className="mx-auto mt-4 max-w-lg leading-7 text-[#e8dcc8]/60">Let&apos;s discuss your project and create something extraordinary together.</p><Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b52e20]">Get a Quote <ArrowRight className="size-4" /></Link></section>
  </div>;
}
