import { useState, useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Menu, X, Youtube, Instagram, Facebook, Twitter, ArrowUpRight, MessageCircle } from "lucide-react";
import BookingFlow from "@/components/BookingFlow";
import NewsletterForm from "@/components/NewsletterForm";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Live", path: "/live" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];
const SOCIALS = [
  { label: "YouTube", Icon: Youtube, href: "https://www.youtube.com/@WiseMediaProduction1" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/wisemediaproduction" },
  { label: "Facebook", Icon: Facebook, href: "#" },
  { label: "Twitter", Icon: Twitter, href: "#" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0d1a0f] font-source text-cream">
      <header className={`sticky top-0 z-50 border-b border-[#e8dcc8]/10 transition-colors duration-300 ${scrolled ? "bg-[#0d1a0f]/95 backdrop-blur-xl shadow-lg shadow-black/10" : "bg-[#0d1a0f]"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
          <Link to="/" aria-label="Wise Media Production home" className="flex shrink-0 items-center gap-1.5">
            <span className="font-playfair text-lg font-bold tracking-wide text-[#e8dcc8] sm:text-xl">WISE</span>
            <span className="rounded-md bg-[#d4392a] px-2 py-1 font-playfair text-lg font-bold tracking-wide text-white sm:text-xl">MEDIA</span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-0 lg:flex">
            {NAV_LINKS.map(({ label, path }) => {
              const active = location.pathname === path || (path === "/services" && location.pathname.startsWith("/services/"));
              return <Link key={label} to={path} aria-current={active ? "page" : undefined} className={`relative rounded-full px-4 py-2 text-sm transition-colors hover:text-[#e8dcc8] ${active ? "text-[#e8dcc8] after:absolute after:inset-x-4 after:-bottom-[17px] after:h-0.5 after:rounded-full after:bg-[#d4392a]" : "text-[#e8dcc8]/65"}`}>{label}</Link>;
            })}
          </nav>
          <button type="button" onClick={() => setBookingOpen(true)} className="hidden items-center gap-2 rounded-full bg-[#d4392a] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b52e20] lg:inline-flex">Book a session <ArrowUpRight className="size-4" /></button>
          <button type="button" className="rounded-full p-2 text-[#e8dcc8] hover:bg-[#e8dcc8]/10 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && <nav aria-label="Mobile navigation" className="border-t border-[#e8dcc8]/10 bg-[#0d1a0f] px-5 py-4 lg:hidden"><div className="mx-auto flex max-w-[1440px] flex-col gap-1">{NAV_LINKS.map(({ label, path }) => <Link key={label} to={path} className={`rounded-xl px-4 py-3 text-base ${location.pathname === path ? "bg-[#d4392a]/10 text-[#d4392a]" : "text-[#e8dcc8]/80 hover:bg-[#e8dcc8]/5"}`}>{label}</Link>)}<button type="button" onClick={() => setBookingOpen(true)} className="mt-2 rounded-full bg-[#d4392a] px-5 py-3 text-center text-sm font-semibold text-white">Book a session</button></div></nav>}
      </header>

      <main><Outlet /></main>
      <BookingFlow open={bookingOpen} onOpenChange={setBookingOpen} />
      <a href="https://wa.me/254721144292?text=Hi%20Wise%20Media%2C%20I%27d%20like%20to%20enquire%20about%20a%20shoot." target="_blank" rel="noopener noreferrer" aria-label="Chat with Wise Media on WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#d4392a] text-white shadow-xl shadow-black/35 transition hover:-translate-y-1 hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8] sm:bottom-7 sm:right-7"><MessageCircle className="size-6" /></a>

      <footer className="border-t border-[#e8dcc8]/10 bg-[#0a140b] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1.2fr] lg:gap-12">
          <div>
            <Link to="/" aria-label="Wise Media Production home" className="inline-flex items-center gap-1.5"><span className="font-playfair text-xl font-bold text-[#e8dcc8]">WISE</span><span className="rounded-md bg-[#d4392a] px-2 py-1 font-playfair text-xl font-bold text-white">MEDIA</span></Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#e8dcc8]/60">Capturing life&apos;s most significant moments with cinematic artistry and unwavering professional excellence.</p>
            <div className="mt-6 flex gap-2">{SOCIALS.map(({ label, Icon, href }) => <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="rounded-full border border-[#e8dcc8]/15 p-2.5 text-[#e8dcc8]/65 transition hover:border-[#d4392a] hover:text-[#d4392a]"><Icon className="size-4" /></a>)}</div>
          </div>
          <div><h2 className="text-sm font-semibold text-[#e8dcc8]">Explore</h2><ul className="mt-4 flex flex-col gap-3">{NAV_LINKS.map(({ label, path }) => <li key={path}><Link to={path} className="text-sm text-[#e8dcc8]/60 transition hover:text-[#e8dcc8]">{label}</Link></li>)}</ul></div>
          <div><h2 className="text-sm font-semibold text-[#e8dcc8]">Get in touch</h2><ul className="mt-4 flex flex-col gap-3 text-sm text-[#e8dcc8]/60"><li><a className="transition hover:text-[#e8dcc8]" href="tel:0721144292">0721 144 292</a></li><li><a className="transition hover:text-[#e8dcc8]" href="mailto:info@wisemedia.co.ke">info@wisemedia.co.ke</a></li><li>Nairobi, Kenya</li></ul></div>
          <NewsletterForm />
        </div>
        <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-4 border-t border-[#e8dcc8]/10 pt-6 text-xs text-[#e8dcc8]/45 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Wise Media Production. All rights reserved.</p><div className="flex gap-5"><Link to="/privacy" className="hover:text-[#e8dcc8]">Privacy Policy</Link><Link to="/terms" className="hover:text-[#e8dcc8]">Terms of Service</Link></div></div>
      </footer>
    </div>
  );
}
