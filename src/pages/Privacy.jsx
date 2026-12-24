import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

export default function Privacy() {
  // SEO Meta Tags
  useSeoMetaTags({
    title: "Privacy Policy | Wise Media Production",
    description: "Read our privacy policy to understand how Wise Media Production collects, uses, and protects your personal information.",
    keywords: "privacy policy, data protection, GDPR compliance",
    url: "https://wisemediaproduction.com/privacy",
    robots: "index, follow"
  });

  return (
    <div className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 text-[#e8dcc8] sm:px-10 sm:pt-20">
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-6 sm:p-10">
        <h1 className="font-playfair text-5xl text-cream italic mb-6">Privacy Policy</h1>
        <p className="font-source text-cream/60 leading-relaxed mb-6">
          Wise Media Production respects your privacy. This page explains how we collect, use, and protect the information you share when using our website.
        </p>
        <section className="space-y-6">
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Information We Collect</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              We may collect basic contact details when you reach out through our contact form, as well as any information you provide voluntarily when requesting a quote or booking a service.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">How We Use Your Data</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              We use your information to respond to inquiries, provide service details, and manage bookings. We do not sell your personal information to third parties.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Cookies and Analytics</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              Our website may use cookies to improve performance and user experience. We do not store sensitive personal information in cookies.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-cream text-2xl mb-3">Contact Us</h2>
            <p className="font-source text-cream/60 leading-relaxed">
              If you have questions about this policy, please get in touch at info@wisemedia.co.ke.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
