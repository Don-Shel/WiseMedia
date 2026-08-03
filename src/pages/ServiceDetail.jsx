import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { findServiceBySlug } from "@/lib/service-data";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = findServiceBySlug(slug);

  useSeoMetaTags({
    title: service ? `${service.title} | Wise Media Production` : "Service | Wise Media Production",
    description: service ? service.desc : "Explore our professional photography and videography services.",
    keywords: service ? `${service.title.toLowerCase()}, photography services, videography services` : "services, photography, videography",
    url: `https://wisemediaproduction.com/services/${slug}`,
    image: service?.img,
    type: "website",
  });

  if (!service) {
    return (
      <div className="bg-[#0d1a0f] min-h-screen py-32 px-6 text-center">
        <h1 className="font-playfair text-5xl text-cream mb-6">Service not found</h1>
        <p className="font-source text-cream/50 mb-10">The requested service could not be found. Please browse our services list instead.</p>
        <Link
          to="/services"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors"
        >
          View Services <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#0d1a0f] min-h-screen">
      <div className="relative pt-36 pb-24 px-6 text-center overflow-hidden" style={{ backgroundImage: `url(${service.img})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-[#0d1a0f]/88" />
        <div className="relative z-10">
          <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Service Details</span>
          <h1 className="font-playfair text-6xl md:text-8xl text-cream italic mt-4">{service.title}</h1>
          <p className="font-source text-cream/50 mt-6 max-w-3xl mx-auto leading-relaxed">{service.desc}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-playfair text-4xl text-cream mb-8">What this service includes</h2>
          <ul className="space-y-4">
            {service.features.map(feature => (
              <li key={feature} className="flex items-start gap-3 text-cream/70 text-sm leading-relaxed">
                <Check className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#0a140b] border border-white/5 p-10">
          <h3 className="font-source font-bold text-cream text-xs tracking-[0.2em] uppercase mb-6">Ready to Book?</h3>
          <p className="font-source text-cream/50 leading-relaxed mb-8">
            If you'd like to talk about this service, tell us about your project and desired date. We'll follow up with a tailored proposal.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors"
          >
            Enquire Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
