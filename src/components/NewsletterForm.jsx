import { useState } from "react";
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const subscribe = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: "Wise Media newsletter signup",
          from_email: email.trim(),
          phone: "Not provided",
          event_date: "Not specified",
          services: "Newsletter signup",
          message: `Please add ${email.trim()} to the Wise Media Production newsletter list.`,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("sent");
    } catch {
      setStatus("idle");
      setError("We couldn’t send that just now. Please try again shortly.");
    }
  };

  return <section aria-labelledby="newsletter-title" className="max-w-sm"><h2 id="newsletter-title" className="text-sm font-semibold text-[#e8dcc8]">Get the occasional update</h2><p className="mt-3 text-sm leading-6 text-[#e8dcc8]/55">Stories, highlights, and news from Wise Media Production.</p>{status === "sent" ? <p role="status" className="mt-4 flex items-center gap-2 text-sm text-[#e8dcc8]"><CheckCircle className="size-4 text-[#d4392a]" />Thanks — your signup request was sent.</p> : <form onSubmit={subscribe} className="mt-4 flex flex-col gap-2"><label htmlFor="newsletter-email" className="sr-only">Email address</label><div className="flex gap-2"><input id="newsletter-email" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Email address" className="min-w-0 flex-1 rounded-full border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-2.5 text-sm text-[#e8dcc8] outline-none placeholder:text-[#e8dcc8]/40 focus:border-[#d4392a]" /><button type="submit" disabled={status === "sending"} aria-label="Subscribe to newsletter" className="grid size-11 shrink-0 place-items-center rounded-full bg-[#d4392a] text-white transition hover:bg-[#b52e20] disabled:opacity-60">{status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}</button></div>{error && <p role="alert" className="text-xs text-red-300">{error}</p>}</form>}</section>;
}
