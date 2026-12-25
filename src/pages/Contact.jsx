import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle, Instagram, Youtube, Facebook, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

const SERVICES = ["Photography", "Videography", "Drone Services", "Live Streaming", "Portrait & Brand Photography — [Needs Verification]"];

export default function Contact() {
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", service: "", date: "", description: "" });
  useSeoMetaTags({ title: "Contact | Wise Media Production", description: "Send a project brief to Wise Media Production in Eldoret, Kenya.", url: "/contact" });

  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async event => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: `${form.firstName} ${form.lastName}`,
          from_email: form.email,
          phone: form.phone || "Not provided",
          event_date: form.date || "Not specified",
          services: form.service,
          message: form.description,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setSubmitted(true);
    } catch (sendError) {
      console.error("Contact send error:", sendError);
      setError("The form could not be sent. Try again or contact kipngetichcampel@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 sm:px-10 sm:pt-20 lg:px-16">
      <div className="mx-auto max-w-[1280px]">
        <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4392a]">Project brief</span>
        <h1 className="mt-3 font-playfair text-5xl text-[#e8dcc8] sm:text-6xl">Contact Us</h1>
        <p className="mt-4 max-w-xl leading-7 text-[#e8dcc8]/60">Tell us about the occasion or work you need. Availability, scope and pricing are confirmed by proposal.</p>

        <div className="mt-10 grid gap-8 md:grid-cols-[0.38fr_0.62fr]">
          <aside className="space-y-6">
            <a href="tel:+254721144292" className="flex items-start gap-4"><span className="grid size-12 place-items-center rounded-xl border border-[#e8dcc8]/10"><Phone className="size-4 text-[#d4392a]" /></span><span><small className="block text-[#e8dcc8]/40">Phone</small><strong className="mt-1 block text-sm text-[#e8dcc8]">+254 721 144 292</strong></span></a>
            <a href="mailto:kipngetichcampel@gmail.com" className="flex items-start gap-4"><span className="grid size-12 place-items-center rounded-xl border border-[#e8dcc8]/10"><Mail className="size-4 text-[#d4392a]" /></span><span><small className="block text-[#e8dcc8]/40">Email</small><strong className="mt-1 block text-sm text-[#e8dcc8]">kipngetichcampel@gmail.com</strong></span></a>
            <div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[#e8dcc8]/10"><MapPin className="size-4 text-[#d4392a]" /></span><span><small className="block text-[#e8dcc8]/40">Location</small><strong className="mt-1 block text-sm text-[#e8dcc8]">Eldoret, Kenya</strong><p className="mt-2 text-xs text-[#e8dcc8]/50">Street address and travel radius: [Needs Verification]</p></span></div>
            <div className="border-t border-[#e8dcc8]/10 pt-6"><p className="text-xs text-[#e8dcc8]/50">Studio hours: [Needs Verification]</p></div>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/61550474769093/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full border border-[#e8dcc8]/15 text-[#e8dcc8]/60"><Facebook className="size-4" /></a>
              <a href="https://www.instagram.com/wisemediaproductionke/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full border border-[#e8dcc8]/15 text-[#e8dcc8]/60"><Instagram className="size-4" /></a>
              <a href="https://www.youtube.com/@WiseMediaProduction1" target="_blank" rel="noreferrer" aria-label="YouTube" className="grid size-10 place-items-center rounded-full border border-[#e8dcc8]/15 text-[#e8dcc8]/60"><Youtube className="size-4" /></a>
            </div>
          </aside>

          <div className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-5 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center"><CheckCircle className="mx-auto size-12 text-[#d4392a]" /><h2 className="mt-5 font-playfair text-3xl text-[#e8dcc8]">Brief received</h2><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#e8dcc8]/60">The project details were submitted through the configured form handler. Follow-up timing is confirmed only after the request is received.</p><button type="button" onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", phone: "", service: "", date: "", description: "" }); }} className="mt-7 text-sm text-[#d4392a]">Send another brief</button></div>
            ) : (
              <form ref={formRef} onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                <label className="text-xs text-[#e8dcc8]/55">First name *<input name="firstName" value={form.firstName} onChange={update} required className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                <label className="text-xs text-[#e8dcc8]/55">Last name *<input name="lastName" value={form.lastName} onChange={update} required className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                <label className="text-xs text-[#e8dcc8]/55">Email *<input name="email" type="email" value={form.email} onChange={update} required className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                <label className="text-xs text-[#e8dcc8]/55">Phone<input name="phone" type="tel" value={form.phone} onChange={update} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                <label className="text-xs text-[#e8dcc8]/55 sm:col-span-2">Service required *<select name="service" value={form.service} onChange={update} required className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]"><option value="">Select a service</option>{SERVICES.map(service => <option key={service}>{service}</option>)}</select></label>
                <label className="text-xs text-[#e8dcc8]/55 sm:col-span-2">Event / project date<input name="date" type="date" value={form.date} onChange={update} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                <label className="text-xs text-[#e8dcc8]/55 sm:col-span-2">Project description *<textarea name="description" value={form.description} onChange={update} required rows={5} className="mt-2 w-full resize-y rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8]" /></label>
                {error && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
                <button type="submit" disabled={sending} className="flex items-center justify-center gap-2 rounded-full bg-[#d4392a] px-6 py-3 text-sm font-semibold text-white sm:col-span-2">{sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}{sending ? "Sending…" : "Send project brief"}</button>
                <p className="text-xs leading-5 text-[#e8dcc8]/40 sm:col-span-2">Form handling: [Needs Configuration] — submissions require a configured EmailJS or other verified endpoint. Do not send sensitive information.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
