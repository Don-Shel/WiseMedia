import { Star } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  { name: "Amara & Kofi Okonkwo", role: "Wedding Clients", rating: 5, quote: "Wise Media Production captured every magical moment of our wedding. The photos are absolutely breathtaking — we revisit them every anniversary. Truly professional and so easy to work with. They anticipated moments we didn't even know were happening.", img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=200&q=80" },
  { name: "David Mwangi", role: "Corporate Event Director", rating: 5, quote: "We hired them for our annual corporate gala and were blown away. Their team was completely unobtrusive yet captured every key moment with stunning precision. The final video was cinematic quality — our board of directors was genuinely impressed.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { name: "Zara Kamau", role: "Music Artist", rating: 5, quote: "The concert coverage they did for my album launch was phenomenal. They understand music, energy, and how to translate raw emotion into powerful imagery. The photos from that night became my most shared content ever. Pure magic.", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&q=80" },
  { name: "Robert & Grace Njenga", role: "Wedding Clients", rating: 5, quote: "We had very specific ideas for our wedding photography — a mix of candid and editorial. Brian and his team delivered beyond our wildest expectations. The album they produced is something we will treasure for the rest of our lives.", img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=200&q=80" },
  { name: "Stella Wambua", role: "Brand Manager, TechKenya", rating: 5, quote: "Their event coverage for our product launch was nothing short of professional excellence. Fast turnaround, beautiful editing, and they truly understood our brand aesthetic. We'll be using them for all our future events.", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80" },
  { name: "MC Baraka", role: "Hip-Hop Artist", rating: 5, quote: "I've worked with many photographers for my music career but Wise Media stands apart. They don't just take photos — they tell stories. My press kit shots elevated my entire brand image overnight.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-[#111a12] font-source text-[#e8dcc8]">
      <NavBar />

      {/* Header */}
      <section className="relative pt-40 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, #e8dcc8 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <span className="text-[#d4392a] font-semibold text-xs tracking-[0.3em] uppercase">Client Stories</span>
        <h1 className="font-playfair text-5xl md:text-7xl text-white mt-4 mb-4">Testimonials</h1>
        <p className="font-source text-[#e8dcc8]/60 max-w-xl mx-auto">The voices of our clients are our greatest achievement. Here's what they say about working with Wise Media Production.</p>
      </section>

      {/* Rating Banner */}
      <div className="bg-[#0d1510] border-y border-[#e8dcc8]/10 py-8 px-6 mb-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="text-center">
            <p className="font-playfair text-6xl text-white font-bold">5.0</p>
            <div className="flex gap-1 justify-center mt-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-[#d4392a] text-[#d4392a]" />)}
            </div>
            <p className="font-source text-[#e8dcc8]/50 text-sm mt-2">Average Rating</p>
          </div>
          <div className="w-px h-16 bg-[#e8dcc8]/10 hidden md:block" />
          {[["500+", "Happy Clients"], ["98%", "Satisfaction Rate"], ["200+", "5-Star Reviews"]].map(([n, l]) => (
            <div key={l} className="text-center">
              <p className="font-playfair text-4xl text-[#d4392a] font-bold">{n}</p>
              <p className="font-source text-[#e8dcc8]/50 text-sm mt-2">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-28 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="border border-[#e8dcc8]/10 p-8 flex flex-col hover:border-[#d4392a]/40 transition-colors">
            <div className="flex gap-1 mb-5">
              {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-[#d4392a] text-[#d4392a]" />)}
            </div>
            <p className="font-source text-[#e8dcc8]/70 leading-relaxed italic flex-1 mb-6 text-sm">"{t.quote}"</p>
            <div className="flex items-center gap-4 border-t border-[#e8dcc8]/10 pt-5">
              <img src={t.img} alt={t.name} className="w-12 h-12 object-cover" />
              <div>
                <p className="font-playfair text-white">{t.name}</p>
                <p className="font-source text-[#d4392a] text-xs mt-0.5">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#0d1510] text-center">
        <h2 className="font-playfair text-4xl md:text-5xl italic text-white mb-4">Join Our Happy Clients</h2>
        <p className="font-source text-[#e8dcc8]/60 mb-8">Let us create something extraordinary for you.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 font-source font-semibold text-xs tracking-widest uppercase bg-[#d4392a] text-white px-10 py-4 hover:bg-[#b52e20] transition-colors">
          Book Now <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}