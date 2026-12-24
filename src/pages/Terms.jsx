import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

export default function Terms() {
  // SEO Meta Tags
  useSeoMetaTags({
    title: "Terms of Service | Wise Media Production",
    description: "Review the terms of service for Wise Media Production. Understand the conditions for using our website and services.",
    keywords: "terms of service, terms and conditions, service agreement",
    url: "https://wisemediaproduction.com/terms",
    robots: "index, follow"
  });

  return (
    <div className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 text-[#e8dcc8] sm:px-10 sm:pt-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-6 sm:p-10">
        <h1 className="font-playfair text-5xl text-cream italic mb-6">Terms of Service</h1>
        <p className="font-source text-cream/60 leading-relaxed mb-6">
          These terms govern your use of the Wise Media Production website and services. Please read them carefully before contacting or booking work with us.
        </p>
        <section className="space-y-6">
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Use of the Website</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              You may browse our website for informational purposes only. All content, images, and videos are provided for your reference.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Booking and Services</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              Any booking request submitted through the website does not become a contract until we confirm availability and accept the terms of the service engagement.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Intellectual Property</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              All creative work showcased on this website is the intellectual property of Wise Media Production, unless otherwise noted.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Limitation of Liability</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              Wise Media Production is not responsible for indirect or consequential losses arising from use of the website or services, except as required by applicable law.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
