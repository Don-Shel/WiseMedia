import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/lib/cms-content";

const DEFAULT_FAQS = [
  { slug: "turnaround", question: "How long does it take to receive my photos or film?", answer: "Your proposal confirms delivery timing based on coverage and edits." },
  { slug: "deposits", question: "How do deposits and payment schedules work?", answer: "Your proposal lists any deposit, its amount, and payment window before booking." },
  { slug: "private-galleries", question: "Can you provide a private photo or video gallery?", answer: "Private galleries are available by arrangement; access is shared directly." },
  { slug: "raw-footage", question: "Can I receive RAW or unedited footage?", answer: "Request RAW footage before booking; availability and any added cost are confirmed." },
];

export default function FAQSection() {
  const questions = faqs.length ? faqs : DEFAULT_FAQS;
  return (
    <section id="faq" className="scroll-mt-28 bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">Good to know</span>
          <h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Frequently asked questions</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#e8dcc8]/60">
            A few helpful details before we start planning your shoot.
          </p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8] transition hover:text-[#d4392a]">
            Ask us something else <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="flex flex-col">
          {questions.map(item => (
            <details key={item.slug} className="group scroll-mt-28 border-b border-[#e8dcc8]/10 py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-semibold text-[#e8dcc8] marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8]">
                <span>{item.question}</span>
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-[#e8dcc8]/20 text-lg font-normal text-[#d4392a] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pt-4 text-sm leading-6 text-[#e8dcc8]/60">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
