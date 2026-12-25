import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

export default function Terms() {
  useSeoMetaTags({ title: "Terms of Service | Wise Media Production", description: "Draft terms of service for Wise Media Production.", url: "/terms" });
  return (
    <main className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 text-[#e8dcc8] sm:px-10 sm:pt-20">
      <article className="mx-auto max-w-4xl rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-6 sm:p-10">
        <div className="mb-8 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          [Draft — Requires Legal &amp; Owner Review]
        </div>
        <h1 className="font-playfair text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-[#e8dcc8]/55">Effective date: 24 December 2026 · Draft</p>
        <div className="mt-8 space-y-8 text-sm leading-7 text-[#e8dcc8]/65">
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Website use</h2><p className="mt-3">Website content is descriptive and subject to confirmation. No route, social post or public video constitutes a booking or guaranteed deliverable.</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Enquiries and bookings</h2><p className="mt-3">A submitted request is not a confirmed booking. Availability, scope, price, deposit, payment, cancellation and rescheduling terms must be stated in a written proposal or agreement before work begins. [Needs Verification]</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Delivery and edits</h2><p className="mt-3">Deliverables, formats, timelines, review rounds and revisions are quote-specific. [Needs Verification] RAW footage access, gallery access, album production and print rights require separate confirmation.</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Usage rights</h2><p className="mt-3">Client and commercial usage rights, licensing scope and portfolio permissions must be stated in the applicable agreement. [Needs Verification] Website presentation of a public work does not replace written licensing terms.</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Contact</h2><p className="mt-3">Questions: <a className="underline" href="mailto:kipngetichcampel@gmail.com">kipngetichcampel@gmail.com</a> or <a className="underline" href="tel:+254721144292">+254 721 144 292</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
