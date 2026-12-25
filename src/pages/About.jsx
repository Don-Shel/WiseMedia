import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

const VALUES = [
  { title: "Intentional Storytelling", desc: "Plan each shoot around the people, occasion and moments that matter." },
  { title: "Care for the Moment", desc: "Create a considered, respectful experience at weddings and family ceremonies." },
  { title: "Clear Collaboration", desc: "Confirm the scope, location, format and delivery plan before production." },
  { title: "Visual Craft", desc: "Approach photography and film with attention to framing, sound and editing." },
];

export default function About() {
  useSeoMetaTags({
    title: "About | Wise Media Production",
    description: "Meet Wise Media Production, an Eldoret, Kenya photography and videography business led by Kipngetich Campel, known as Mr Wise.",
    url: "/about",
  });

  return (
    <main className="min-h-screen bg-[#0d1a0f]">
      <section className="mx-auto grid max-w-[1280px] gap-10 px-6 pb-16 pt-14 sm:px-10 sm:pt-20 md:grid-cols-2 md:gap-16 lg:px-16">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4392a]">Eldoret, Kenya · Our Story</span>
          <h1 className="mt-4 font-playfair text-5xl leading-tight text-[#e8dcc8] sm:text-6xl">
            Led by Kipngetich<br />Campel · <em>Mr Wise</em>
          </h1>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-lg leading-8 text-[#e8dcc8]/70">
            Wise Media Production is an Eldoret-based photography, videography, drone-services and live-streaming business led by Kipngetich Campel, known as Mr Wise.
          </p>
          <p className="mt-5 leading-7 text-[#e8dcc8]/55">
            Its public work includes wedding and family-event coverage, music performances and interviews. The business approaches each booking through direct conversation about the occasion, location and required visual format.
          </p>
        </div>
      </section>

      <section className="border-y border-[#e8dcc8]/10 bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4392a]">Our values</span>
          <h2 className="mt-3 font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Keep It Wise.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((value, index) => (
              <article key={value.title} className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] p-6">
                <span className="font-playfair text-4xl text-[#d4392a]/70">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-semibold text-[#e8dcc8]">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#e8dcc8]/55">{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center sm:px-10 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#d4392a]">Founder-led · Eldoret</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-playfair text-4xl text-[#e8dcc8] sm:text-5xl">Tell us the moment you want to remember.</h2>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-7 py-3.5 text-sm font-semibold text-white">
          Start a project <ArrowRight className="size-4" />
        </Link>
      </section>
    </main>
  );
}
