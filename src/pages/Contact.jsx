import { useState, useRef } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, Loader2, Instagram, Youtube, Facebook } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

// -------------------------------------------------------------------
// Contact form configuration – messages are sent through EmailJS
// using EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY
// -------------------------------------------------------------------

const PACKAGES = [
  { label: "Event Coverage" },
  { label: "Wedding Film & Photography" },
  { label: "Music Performance Visuals" },
  { label: "Portrait / Brand Shoot" },
  { label: "Custom Package" },
];

const SOCIAL = [
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/wisemediaproduction" },
  { label: "YouTube",   Icon: Youtube,   href: "https://www.youtube.com/@WiseMediaProduction1" },
  { label: "Facebook",  Icon: Facebook,  href: "#" },
];

export default function Contact() {
  const formRef = useRef(null);
  const [submitted, setSubmitted]   = useState(false);
  const [sending, setSending]       = useState(false);
  const [sendError, setSendError]   = useState(/** @type {string | null} */ (null));
  const [formData, setFormData]     = useState(/** @type {{ firstName:string; lastName:string; email:string; phone:string; date:string; message:string; services:string[]; }} */ ({
    firstName: "", lastName: "", email: "", phone: "", date: "", message: "", services: [],
  }));

  // SEO Meta Tags
  useSeoMetaTags({
    title: "Contact Us | Wise Media Production - Book Your Session",
    description: "Get in touch with Wise Media Production. Contact us to book your photography or videography session in Eldoret, Kenya. Call +254721144292 or fill out our contact form.",
    keywords: "contact wise media, book photographer eldoret, hire videographer kenya, photography booking, videography booking eldoret",
    url: "https://wisemediaproduction.com/contact",
    image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website"
  });

  /** @param {any} e */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData(prev => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter(s => s !== value),
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  /** @param {import('react').FormEvent<HTMLFormElement>} e */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError(null);

    const templateParams = {
      from_name:     `${formData.firstName} ${formData.lastName}`,
      from_email:    formData.email,
      phone:         formData.phone  || "Not provided",
      event_date:    formData.date   || "Not specified",
      services:      formData.services.join(", ") || "Not specified",
      message:       formData.message,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch (err) {
      console.error("Contact send error:", err);
      setSendError("Unable to send your message right now. Please try again in a moment or contact us directly at info@wisemedia.co.ke.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[#0d1a0f] min-h-screen">
      {/* PAGE HEADER */}
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-14 sm:px-10 sm:pt-20 lg:px-16">
        <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Reach Out</span>
        <h1 className="font-playfair text-6xl md:text-8xl text-cream italic mt-4">Contact Us</h1>
        <p className="font-source text-cream/50 mt-6 max-w-xl mx-auto leading-relaxed">
          Ready to create something extraordinary? Tell us about your project and we'll be in touch within 24 hours.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-8 px-6 pb-20 sm:px-10 md:grid-cols-5 md:gap-10 lg:px-16">
        {/* CONTACT INFO */}
        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="font-source font-bold text-cream text-xs tracking-[0.2em] uppercase mb-6">Get In Touch</h3>
            <div className="space-y-6">
              <a href="tel:0721144292" className="flex items-start gap-5 group">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#e8dcc8]/10 transition-colors group-hover:border-[#d4392a]">
                  <Phone className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="font-source text-xs text-cream/40 tracking-widest uppercase mb-1">Phone</p>
                  <p className="font-source text-cream font-semibold">0721 144 292</p>
                </div>
              </a>
              <a href="mailto:info@wisemedia.co.ke" className="flex items-start gap-5 group">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#e8dcc8]/10 transition-colors group-hover:border-[#d4392a]">
                  <Mail className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="font-source text-xs text-cream/40 tracking-widest uppercase mb-1">Email</p>
                  <p className="font-source text-cream font-semibold">info@wisemedia.co.ke</p>
                </div>
              </a>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="font-source text-xs text-cream/40 tracking-widest uppercase mb-1">Location</p>
                  <p className="font-source text-cream font-semibold">Eldoret, Kenya</p>
                  <p className="font-source text-cream/50 text-sm mt-0.5">Available for travel worldwide</p>
                </div>
              </div>
            </div>
          </div>

          {/* STUDIO HOURS */}
          <div className="border-t border-[#e8dcc8]/10 pt-7">
            <h3 className="font-source font-bold text-cream text-xs tracking-[0.2em] uppercase mb-6">Studio Hours</h3>
            <div className="space-y-3 font-source text-sm">
              {[
                ["Monday – Friday", "8:00 AM – 7:00 PM"],
                ["Saturday",        "9:00 AM – 5:00 PM"],
                ["Sunday",          "By Appointment"],
              ].map(([day, time]) => (
                <div key={day} className="flex justify-between">
                  <span className="text-cream/50">{day}</span>
                  <span className="text-cream">{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SOCIAL */}
          <div className="border-t border-[#e8dcc8]/10 pt-7">
            <h3 className="font-source font-bold text-cream text-xs tracking-[0.2em] uppercase mb-5">Follow Us</h3>
            <div className="flex gap-3">
              {SOCIAL.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 border border-white/10 hover:border-red-600 flex items-center justify-center transition-colors group"
                >
                  <Icon className="w-4 h-4 text-cream/40 group-hover:text-red-500 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-[#e8dcc8]/10 pt-7">
            <p className="font-source text-cream/40 text-xs leading-relaxed">
              We respond to all enquiries within 24 hours. For urgent bookings, please call us directly.
            </p>
          </div>
        </div>

        {/* FORM */}
        <div className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] p-5 sm:p-8 md:col-span-3 lg:p-10">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <CheckCircle className="w-16 h-16 text-red-500 mb-6" />
              <h3 className="font-playfair text-3xl italic text-cream mb-4">Message Received</h3>
              <p className="font-source text-cream/50 leading-relaxed max-w-sm mx-auto mb-8">
                Thank you for reaching out. Our team will review your project brief and get back to you within 24 hours. #Keepitwise
              </p>
              <div className="max-w-xl w-full text-left bg-[#08130f] border border-white/10 rounded-3xl p-6 mb-8">
                <p className="font-source text-xs text-red-500 tracking-[0.2em] uppercase mb-3">Submission Summary</p>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-source text-cream/50 uppercase tracking-[0.2em] text-[11px]">Project Date</dt>
                    <dd className="font-source text-cream mt-1">{formData.date || "Not specified"}</dd>
                  </div>
                  <div>
                    <dt className="font-source text-cream/50 uppercase tracking-[0.2em] text-[11px]">Selected Services</dt>
                    <dd className="font-source text-cream mt-1">{formData.services.length > 0 ? formData.services.join(", ") : "None selected"}</dd>
                  </div>
                  <div>
                    <dt className="font-source text-cream/50 uppercase tracking-[0.2em] text-[11px]">Message</dt>
                    <dd className="font-source text-cream mt-1 whitespace-pre-line">{formData.message || "No message provided."}</dd>
                  </div>
                </dl>
              </div>
              <button
                onClick={() => { setSubmitted(false); setFormData({ firstName: "", lastName: "", email: "", phone: "", date: "", message: "", services: [] }); }}
                className="mt-8 font-source text-xs text-red-500 tracking-widest uppercase border-b border-red-600 pb-0.5 hover:text-red-400 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <h3 className="font-source font-bold text-cream text-xs tracking-[0.2em] uppercase mb-8">Project Brief</h3>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">First Name *</label>
                    <input
                      id="firstName" type="text" name="firstName" value={formData.firstName}
                      onChange={handleChange} required placeholder="John"
                      className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition placeholder:text-[#e8dcc8]/30 focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">Last Name *</label>
                    <input
                      id="lastName" type="text" name="lastName" value={formData.lastName}
                      onChange={handleChange} required placeholder="Doe"
                      className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition placeholder:text-[#e8dcc8]/30 focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">Email *</label>
                  <input
                    id="email" type="email" name="email" value={formData.email}
                    onChange={handleChange} required placeholder="john@example.com"
                    className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition placeholder:text-[#e8dcc8]/30 focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">Phone</label>
                  <input
                    id="phone" type="tel" name="phone" value={formData.phone}
                    onChange={handleChange} placeholder="+254 7XX XXX XXX"
                    className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition placeholder:text-[#e8dcc8]/30 focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                  />
                </div>
                <div>
                  <label className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-3">Service Required</label>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {PACKAGES.map(({ label }) => (
                      <label key={label} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox" value={label}
                          checked={formData.services.includes(label)}
                          onChange={handleChange}
                          className="size-4 accent-[#d4392a]"
                        />
                        <span className="font-source text-cream/60 text-xs group-hover:text-cream transition-colors">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="date" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">Event / Project Date</label>
                  <input
                    id="date" type="date" name="date" value={formData.date} onChange={handleChange}
                    className="w-full rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="font-source text-xs text-cream/50 tracking-widest uppercase block mb-2">Tell Us About Your Project *</label>
                  <textarea
                    id="message" name="message" value={formData.message} onChange={handleChange} required rows={4}
                    placeholder="Describe your vision, event type, expected guest count, location..."
                    className="w-full resize-none rounded-xl border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-3 text-sm text-[#e8dcc8] outline-none transition placeholder:text-[#e8dcc8]/30 focus:border-[#d4392a] focus:ring-2 focus:ring-[#d4392a]/20"
                  />
                </div>
                {sendError && (
                  <p className="font-source text-red-400 text-xs">{sendError}</p>
                )}
                <button
                  type="submit" disabled={sending}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#d4392a] py-4 text-sm font-semibold text-white transition-colors hover:bg-[#b52e20] disabled:opacity-60"
                >
                  {sending
                    ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                    : <>Send Project Brief <Send className="w-4 h-4" /></>
                  }
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
