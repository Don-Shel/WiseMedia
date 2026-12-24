import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/lib/cms-content";

const DEFAULT_FAQS = [
  { slug: "turnaround", question: "How long does it take to receive my photos or film?", answer: "Turnaround depends on the kind of coverage and the edit requested. We’ll include an expected delivery timeline in your quote before you confirm the booking." },
  { slug: "deposits", question: "How do deposits and payment schedules work?", answer: "Your proposal outlines any deposit and payment schedule before you confirm the booking. Get in touch and we’ll include the details in your quote." },
  { slug: "private-galleries", question: "Can you provide a private photo or video gallery?", answer: "Yes. We can arrange private delivery for your photos and films, with access details shared directly with you." },
];

export default function FAQSection() {
  const questions = faqs.length ? faqs : DEFAULT_FAQS;
  return <section className="bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16"><div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"><div><span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">Good to know</span><h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Frequently asked questions</h2><p className="mt-4 max-w-sm text-sm leading-6 text-[#e8dcc8]/60">A few helpful details before we start planning your shoot.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8] transition hover:text-[#d4392a]">Ask us something else <ArrowRight className="size-4" /></Link></div><div className="flex flex-col">{questions.map(item => <details key={item.slug} className="group border-b border-[#e8dcc8]/10 py-5 first:border-t"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-[#e8dcc8] marker:hidden"><span>{item.question}</span><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-[#e8dcc8]/20 text-lg font-normal text-[#d4392a] transition group-open:rotate-45">+</span></summary><p className="max-w-2xl pt-4 text-sm leading-6 text-[#e8dcc8]/60">{item.answer}</p></details>)}</div></div></section>;
}
