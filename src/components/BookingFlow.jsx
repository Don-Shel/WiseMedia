import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle, CircleCheck, Loader2, X } from "lucide-react";
import emailjs from "@emailjs/browser";
import { quoteRates } from "@/lib/cms-content";

const EVENT_TYPES = [
  { key: "Wedding", icon: "W", description: "Wedding films & photography" },
  { key: "Family Event", icon: "F", description: "Funerals, baby showers and family ceremonies" },
  { key: "Music", icon: "M", description: "Live performances and interviews" },
  { key: "Live Stream", icon: "L", description: "Selected remote event coverage" },
  { key: "Drone", icon: "D", description: "Aerial coverage where suitable and permitted" },
];
const money = (value, currency) => new Intl.NumberFormat("en-KE", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
const INITIAL_FORM = { eventType: "", eventDate: "", packageKey: "", addOns: [], firstName: "", lastName: "", email: "", phone: "", message: "" };

export default function BookingFlow({ open, onOpenChange }) {
  const dialogRef = useRef(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const rates = quoteRates.find(item => item.eventType === form.eventType);
  const packages = rates?.packages || [];
  const addOns = rates?.addOns || [];
  const selectedPackage = packages.find(item => item.key === form.packageKey);
  const selectedAddOns = addOns.filter(item => form.addOns.includes(item.key));
  const canEstimate = selectedPackage && typeof selectedPackage.rate === "number" && selectedAddOns.every(item => typeof item.rate === "number");
  const estimate = useMemo(() => canEstimate ? selectedPackage.rate + selectedAddOns.reduce((total, item) => total + item.rate, 0) : null, [canEstimate, selectedPackage, selectedAddOns]);

  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const toggleAddOn = (key) => setForm(current => ({ ...current, addOns: current.addOns.includes(key) ? current.addOns.filter(item => item !== key) : [...current.addOns, key] }));
  const reset = () => { setStep(1); setForm(INITIAL_FORM); setError(""); setSubmitted(false); };
  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    else { onOpenChange(false); reset(); }
  };

  const sendRequest = async (event) => {
    event.preventDefault();
    setSending(true);
    setError("");
    const summary = [
      `Event: ${form.eventType}`,
      `Date: ${form.eventDate}`,
      `Package: ${selectedPackage?.label || "Standard coverage"}`,
      `Add-ons: ${selectedAddOns.map(item => item.label).join(", ") || "None selected"}`,
      `Quote: ${estimate === null ? "Rate card unset — please provide a quote" : money(estimate, rates.currency)}`,
      `Project details: ${form.message || "Not provided"}`,
    ].join("\n");
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, {
        from_name: `${form.firstName} ${form.lastName}`.trim(),
        from_email: form.email,
        phone: form.phone || "Not provided",
        event_date: form.eventDate,
        services: `${form.eventType} — ${selectedPackage?.label || "Standard coverage"}; add-ons: ${selectedAddOns.map(item => item.label).join(", ") || "none"}`,
        message: summary,
      }, import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
      setSubmitted(true);
    } catch {
      setError("We couldn’t send your request. Please try again or contact kipngetichcampel@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return <dialog ref={dialogRef} onClose={() => { onOpenChange(false); reset(); }} aria-labelledby="booking-title" className="w-[min(94vw,720px)] max-h-[92vh] overflow-y-auto rounded-3xl border border-[#e8dcc8]/15 bg-[#0d1a0f] p-0 text-[#e8dcc8] shadow-2xl backdrop:bg-black/70"><div className="flex items-center justify-between border-b border-[#e8dcc8]/10 px-5 py-4 sm:px-7"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">Wise Media Production</p><h2 id="booking-title" className="mt-1 font-playfair text-xl">{submitted ? "Request received" : "Plan your shoot"}</h2></div><button type="button" aria-label="Close booking" onClick={close} className="rounded-full border border-[#e8dcc8]/15 p-2 text-[#e8dcc8]/70 hover:text-[#e8dcc8]"><X className="size-4" /></button></div>
    {submitted ? <div className="px-6 py-12 text-center sm:px-10"><span className="mx-auto grid size-14 place-items-center rounded-full bg-[#d4392a]/10 text-[#d4392a]"><CheckCircle className="size-7" /></span><h3 className="mt-5 font-playfair text-3xl">Thank you, {form.firstName}.</h3><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#e8dcc8]/65">Your booking request has been sent. We’ll follow up with availability and a tailored proposal. #Keepitwise</p><button type="button" onClick={close} className="mt-7 rounded-full bg-[#d4392a] px-6 py-3 text-sm font-semibold text-white">Done</button></div> : <><div className="flex items-center gap-2 px-5 pt-5 sm:px-7">{[1, 2, 3].map(item => <span key={item} className={`h-1 flex-1 rounded-full ${item <= step ? "bg-[#d4392a]" : "bg-[#e8dcc8]/15"}`} />)}</div><p className="px-5 pt-3 text-xs text-[#e8dcc8]/50 sm:px-7">Step {step} of 3</p>
      {step === 1 && <section className="px-5 pb-7 pt-4 sm:px-7"><h3 className="font-playfair text-2xl">What are we celebrating?</h3><p className="mt-2 text-sm text-[#e8dcc8]/60">Choose the event you&apos;d like us to capture.</p><div className="mt-5 grid gap-3 sm:grid-cols-3">{EVENT_TYPES.map(item => <button key={item.key} type="button" aria-pressed={form.eventType === item.key} onClick={() => setForm(current => ({ ...current, eventType: item.key, packageKey: "", addOns: [] }))} className={`rounded-2xl border p-4 text-left transition ${form.eventType === item.key ? "border-[#d4392a] bg-[#d4392a]/10" : "border-[#e8dcc8]/15 hover:border-[#e8dcc8]/35"}`}><span className="grid size-9 place-items-center rounded-full bg-[#e8dcc8]/5 font-playfair text-lg text-[#d4392a]">{item.icon}</span><span className="mt-3 block font-semibold">{item.key}</span><span className="mt-1 block text-xs text-[#e8dcc8]/55">{item.description}</span></button>)}</div><button type="button" disabled={!form.eventType} onClick={() => setStep(2)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-6 py-3 text-sm font-semibold text-white disabled:opacity-40">Choose date & package <ArrowRight className="size-4" /></button></section>}
      {step === 2 && <section className="px-5 pb-7 pt-4 sm:px-7"><h3 className="font-playfair text-2xl">Date and coverage</h3><p className="mt-2 text-sm text-[#e8dcc8]/60">Choose a date and build your quote from the current rate card.</p><div className="mt-5 grid gap-5 sm:grid-cols-2"><div><label htmlFor="booking-date" className="mb-2 block text-sm font-semibold">Event date</label><div className="relative"><CalendarDays className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#e8dcc8]/50" /><input id="booking-date" type="date" required min={new Date().toISOString().slice(0, 10)} value={form.eventDate} onChange={event => update("eventDate", event.target.value)} className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] py-3 pl-11 pr-4 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></div></div><div><label htmlFor="booking-package" className="mb-2 block text-sm font-semibold">Package</label><select id="booking-package" value={form.packageKey} onChange={event => update("packageKey", event.target.value)} className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]"><option value="">Choose a package</option>{packages.map(item => <option key={item.key} value={item.key}>{item.label}{typeof item.rate === "number" ? ` · ${money(item.rate, rates.currency)}` : " · quote required"}</option>)}</select></div></div>
        {packages.length === 0 && <p className="mt-3 text-xs leading-5 text-[#e8dcc8]/55">Packages are being configured. You can still send this request and we’ll prepare a tailored quote.</p>}
        {addOns.length > 0 && <fieldset className="mt-6"><legend className="text-sm font-semibold">Optional add-ons</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{addOns.map(item => <label key={item.key} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e8dcc8]/10 px-3 py-3 text-sm"><input type="checkbox" checked={form.addOns.includes(item.key)} onChange={() => toggleAddOn(item.key)} className="size-4 accent-[#d4392a]" /><span className="flex-1">{item.label}</span><span className="text-xs text-[#e8dcc8]/50">{typeof item.rate === "number" ? money(item.rate, rates.currency) : "price on request"}</span></label>)}</div></fieldset>}
        <div className="mt-6 rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-4"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#d4392a]">Estimate</p><p className="mt-2 font-playfair text-2xl">{estimate === null ? "Quote on request" : money(estimate, rates.currency)}</p><p className="mt-1 text-xs text-[#e8dcc8]/50">{estimate === null ? "Your selections are saved in the request. We’ll confirm pricing in your proposal." : "Indicative estimate from the configured rate card; final scope is confirmed in your proposal."}</p></div><div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-full border border-[#e8dcc8]/20 px-5 py-3 text-sm"><ArrowLeft className="size-4" />Back</button><button type="button" disabled={!form.eventDate || (packages.length > 0 && !form.packageKey)} onClick={() => setStep(3)} className="inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-6 py-3 text-sm font-semibold text-white disabled:opacity-40">Your details <ArrowRight className="size-4" /></button></div></section>}
      {step === 3 && <form onSubmit={sendRequest} className="px-5 pb-7 pt-4 sm:px-7"><h3 className="font-playfair text-2xl">Where can we reach you?</h3><p className="mt-2 text-sm text-[#e8dcc8]/60">We&apos;ll follow up to confirm availability and the final quote.</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><label className="text-sm">First name<input required autoComplete="given-name" value={form.firstName} onChange={event => update("firstName", event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></label><label className="text-sm">Last name<input required autoComplete="family-name" value={form.lastName} onChange={event => update("lastName", event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></label><label className="text-sm sm:col-span-2">Email address<input required type="email" autoComplete="email" value={form.email} onChange={event => update("email", event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></label><label className="text-sm sm:col-span-2">Phone (optional)<input type="tel" autoComplete="tel" value={form.phone} onChange={event => update("phone", event.target.value)} className="mt-2 w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></label><label className="text-sm sm:col-span-2">Tell us about your event<textarea rows={3} value={form.message} onChange={event => update("message", event.target.value)} className="mt-2 w-full resize-y rounded-xl border border-[#e8dcc8]/15 bg-[#0a140b] px-4 py-3 text-sm text-[#e8dcc8] outline-none focus:border-[#d4392a]" /></label></div>{error && <p role="alert" className="mt-4 text-sm text-red-300">{error}</p>}<div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-2 rounded-full border border-[#e8dcc8]/20 px-5 py-3 text-sm"><ArrowLeft className="size-4" />Back</button><button type="submit" disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">{sending ? <Loader2 className="size-4 animate-spin" /> : <CircleCheck className="size-4" />}{sending ? "Sending…" : "Send booking request"}</button></div></form>}
    </>}
  </dialog>;
}
