import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

export default function Privacy() {
  useSeoMetaTags({ title: "Privacy Policy | Wise Media Production", description: "Draft privacy policy for Wise Media Production.", url: "/privacy" });
  return (
    <main className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 text-[#e8dcc8] sm:px-10 sm:pt-20">
      <article className="mx-auto max-w-4xl rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-6 sm:p-10">
        <div className="mb-8 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          [Draft — Requires Legal &amp; Owner Review]
        </div>
        <h1 className="font-playfair text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#e8dcc8]/55">Effective date: 24 December 2026 · Draft</p>
        <div className="mt-8 space-y-8 text-sm leading-7 text-[#e8dcc8]/65">
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Controller</h2><p className="mt-3">Wise Media Production, Eldoret, Kenya, is the controller for website-enquiry information submitted to it. [Street address and formal legal entity: Needs Verification.] Contact: <a className="underline" href="mailto:kipngetichcampel@gmail.com">kipngetichcampel@gmail.com</a>.</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Information collected</h2><p className="mt-3">A project brief may collect names, email address, phone number, event date, selected services and project details. Newsletter signup may collect an email address. [Submission vendor, account identity and retention period: Needs Verification.]</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Purpose and handling</h2><p className="mt-3">Information is used to respond to enquiries, assess availability, prepare quotes and manage agreed work. Do not submit sensitive information unless specifically requested for a confirmed project.</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Third-party services</h2><p className="mt-3">Forms and newsletter requests may use configured email or form services. [Third-party processors and analytics, including cookies, must be inventoried and disclosed before launch.]</p></section>
          <section><h2 className="text-xl font-semibold text-[#e8dcc8]">Choices and deletion</h2><p className="mt-3">You may ask to review or request deletion of personal information by emailing <a className="underline" href="mailto:kipngetichcampel@gmail.com">kipngetichcampel@gmail.com</a>. Legal retention and data-subject procedures require owner and legal confirmation.</p></section>
        </div>
      </article>
    </main>
  );
}
