import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";

const TEAM = [
  { name: "Maxwell Odhiambo", role: "Founder & Lead Cinematographer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Priya Kamau", role: "Senior Wedding Photographer", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&q=80" },
  { name: "Daniel Otieno", role: "Music & Events Director", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
  { name: "Faith Wanjiku", role: "Post-Production Lead", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

const TESTIMONIALS = [
  { name: "Amara Okonkwo", role: "Bride, 2024", quote: "Wise Media didn't just capture our wedding — they captured our entire love story. Every frame is a work of art.", rating: 5, img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80" },
  { name: "David Mwangi", role: "Event Director, Standard Group", quote: "Their team was unobtrusive yet captured every key moment of our annual gala perfectly. The final film exceeded all expectations.", rating: 5, img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Zara Kamau", role: "Recording Artist", quote: "The concert coverage they did for my album launch was phenomenal. They understand music and how to translate it visually.", rating: 5, img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80" },
  { name: "CEO, Andela Kenya", role: "Corporate Client", quote: "Our product launch visuals went viral. Wise Media delivered broadcast-quality content that positioned us as an industry leader.", rating: 5, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
];

const VALUES = [
  { title: "Artistic Excellence", desc: "We push creative boundaries to deliver visuals that transcend the ordinary." },
  { title: "Client First", desc: "Your vision drives everything. We listen, adapt, and exceed expectations." },
  { title: "Technical Mastery", desc: "Industry-leading equipment operated by trained professionals." },
  { title: "Timeless Quality", desc: "We create work that looks as stunning in 20 years as it does today." },
];

export default function About() {
  // SEO Meta Tags
  useSeoMetaTags({
    title: "About Us | Wise Media Production - Photography & Videography Eldoret",
    description: "Learn about Wise Media Production. Meet our team of professional photographers and videographers in Eldoret, Kenya. With 8+ years of experience, we capture moments with cinematic artistry.",
    keywords: "about wise media, photography team eldoret, videography team kenya, professional photographers, cinematographers eldoret, video production team",
    url: "https://wisemediaproduction.com/about",
    image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website"
  });

  return (
    <div className="bg-[#0d1a0f] min-h-screen">
      {/* PAGE HEADER */}
      <div className="px-6 pb-16 pt-14 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Our Story</span>
            <h1 className="font-playfair text-6xl md:text-7xl text-cream italic mt-4 leading-tight">
              Born From<br />A Passion<br />For Visuals
            </h1>
          </div>
          <div>
            <p className="font-source text-cream/60 text-lg leading-relaxed mb-6">
              Wise Media Production was founded in Nairobi with a singular mission: to create visual content so compelling that it stops people in their tracks.
            </p>
            <p className="font-source text-cream/50 leading-relaxed mb-6">
              Over 8 years, we've grown from a one-person studio to a full-service production house trusted by leading brands, artists, and families across East Africa and beyond.
            </p>
            <p className="font-source text-cream/50 leading-relaxed">
              Our philosophy is simple — every project we take on deserves the same level of care, creativity, and craftsmanship as the last. There is no B-team at Wise Media. Every client gets our best.
            </p>
          </div>
        </div>
      </div>

      {/* FULL WIDTH IMAGE */}
      <div className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1600&q=80"
          alt="Our Studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1a0f]/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-playfair italic text-white text-4xl md:text-6xl text-center px-6">
            "We don't take photos. <span className="text-red-500">We make art."</span>
          </p>
        </div>
      </div>

      {/* VALUES */}
      <div className="bg-[#0a140b] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center mb-16">
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">What Drives Us</span>
            <h2 className="font-playfair text-5xl text-cream italic mt-4">Our Values</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((v, i) => (
              <div key={i} className="group rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] p-7 transition-colors hover:border-[#d4392a]/40 sm:p-8">
                <span className="font-playfair text-5xl text-red-600/20 group-hover:text-red-600/40 font-bold transition-colors block mb-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-source font-bold text-cream text-base mb-4">{v.title}</h3>
                <p className="font-source text-cream/40 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TEAM */}
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center mb-16">
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">The Creatives</span>
            <h2 className="font-playfair text-5xl text-cream italic mt-4">Meet Our Team</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {TEAM.map((member, i) => (
              <div key={i} className="group relative overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-72 md:h-96 object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0f] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-playfair text-cream italic text-lg">{member.name}</p>
                  <p className="font-source text-red-500 text-xs tracking-widest uppercase mt-1">{member.role}</p>
                </div>
                <div className="mt-3 px-1 md:hidden">
                  <p className="font-source font-bold text-cream text-sm">{member.name}</p>
                  <p className="font-source text-red-500 text-xs">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div id="testimonials" className="py-24 px-6 bg-[#0a140b]">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center mb-16">
            <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Client Love</span>
            <h2 className="font-playfair text-5xl text-cream italic mt-4">Testimonials</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] p-6 transition-colors hover:border-[#d4392a]/35 sm:p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-red-600 text-red-600" />
                  ))}
                </div>
                <p className="font-playfair italic text-cream/80 text-xl leading-relaxed mb-8">"{t.quote}"</p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover grayscale" />
                  <div>
                    <p className="font-source font-bold text-cream text-sm">{t.name}</p>
                    <p className="font-source text-cream/40 text-xs tracking-widest uppercase">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 py-20 text-center sm:px-10">
        <h2 className="font-playfair text-5xl md:text-6xl text-cream italic mb-6">Work With Us</h2>
        <p className="font-source text-cream/50 mb-10 max-w-lg mx-auto">Join hundreds of satisfied clients who trust Wise Media Production to capture their most important moments.</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-10 py-5 transition-colors"
        >
          Get In Touch <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
