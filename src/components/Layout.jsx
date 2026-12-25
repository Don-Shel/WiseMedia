import { useState, useEffect, useRef } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Menu, X, Youtube, Instagram, Facebook, ArrowUpRight, MessageCircle } from "lucide-react";
import { PlaySquare } from "lucide-react";
import { FaTiktok } from 'react-icons/fa6';
import BookingFlow from "@/components/BookingFlow";
import NewsletterForm from "@/components/NewsletterForm";

const PRIMARY_LINKS = [
  { label: "Portfolio", path: "/portfolio" },
  { label: "Live", path: "/live" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
];
const MOBILE_LINKS = [
  ...PRIMARY_LINKS,
  { label: "Contact", path: "/contact" },
];
const FOOTER_LINKS = [
  { label: "Portfolio", path: "/portfolio" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
];
const SOCIALS = [
  { label: "YouTube", Icon: Youtube, href: "https://www.youtube.com/@WiseMediaProduction1" },
  { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/61550474769093/" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/wisemediaproductionke/" },
  { label: "TikTok", Icon: FaTiktok, href: "https://www.tiktok.com/@wisemediaproduction" },
  { label: "YouTube Events", Icon: PlaySquare, href: "https://www.youtube.com/@Wisemediaproduction1-t8v" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [chatBlocked, setChatBlocked] = useState(false);
  const footerRef = useRef(null);
  const chatRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const floatingNav = scrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    const scrollToHash = hash => {
      if (!hash) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const target = document.getElementById(hash.slice(1));
      if (!target) {
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }

      const scrollMargin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = window.scrollY + target.getBoundingClientRect().top - scrollMargin;
      window.scrollTo({ top, behavior: "instant" });
    };
    const handleHashChange = () => scrollToHash(window.location.hash);
    const frame = window.requestAnimationFrame(() => scrollToHash(location.hash));
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    }, { threshold: 0.01 });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = null;
    const checkChatOverlap = () => {
      if (frame !== null) return;

      frame = window.requestAnimationFrame(() => {
        frame = null;
        const chat = chatRef.current;
        if (!chat) return;

        const bounds = chat.getBoundingClientRect();
        const points = [
          [0.5, 0.5],
          [0.25, 0.5],
          [0.75, 0.5],
          [0.5, 0.25],
          [0.5, 0.75],
        ];
        const previousPointerEvents = chat.style.pointerEvents;
        chat.style.pointerEvents = "none";
        const overlapsAction = points.some(([x, y]) => {
          const element = document.elementFromPoint(
            bounds.left + bounds.width * x,
            bounds.top + bounds.height * y,
          );
          return element instanceof Element && Boolean(
            element.closest("a, button, summary, [role='button'], input, select, textarea"),
          );
        });
        chat.style.pointerEvents = previousPointerEvents;
        setChatBlocked(current => current === overlapsAction ? current : overlapsAction);
      });
    };

    window.addEventListener("scroll", checkChatOverlap, { passive: true });
    window.addEventListener("resize", checkChatOverlap);
    checkChatOverlap();

    return () => {
      window.removeEventListener("scroll", checkChatOverlap);
      window.removeEventListener("resize", checkChatOverlap);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1a0f] font-source text-cream">
      <header className={`fixed z-50 transition-all duration-300 ease-in-out ${floatingNav ? "left-4 right-4 top-3 mx-auto w-[calc(100%-2rem)] max-w-5xl rounded-full border border-white/20 bg-[#0d0f0e]/90 shadow-2xl backdrop-blur-md" : "inset-x-0 top-0 w-full max-w-none border-b border-white/10 bg-gradient-to-b from-[#0d0f0e]/55 to-transparent backdrop-blur-[2px]"}`}>
        <div className={`flex min-h-16 items-center justify-between gap-3 whitespace-nowrap px-4 transition-all duration-300 ease-in-out sm:px-5 ${floatingNav ? "py-2.5" : "py-3 sm:px-8"}`}>
          <Link to="/" aria-label="Wise Media Production home" className="flex shrink-0 items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
            <span className="font-playfair text-lg font-bold tracking-wide text-[#e8dcc8] sm:text-xl">WISE</span>
            <span className="rounded-full bg-[#d4392a] px-2.5 py-1 font-playfair text-lg font-bold tracking-wide text-white sm:text-xl">MEDIA</span>
          </Link>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {PRIMARY_LINKS.map(({ label, path }) => {
              const active = location.pathname === path || (path === "/services" && location.pathname.startsWith("/services/"));
              const linkClass = `whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"}`;

              return <Link key={label} to={path} aria-current={active ? "page" : undefined} className={linkClass}>{label}</Link>;
            })}
          </nav>
          <button type="button" onClick={() => setBookingOpen(true)} className="hidden shrink-0 items-center gap-2 rounded-full bg-[#d4392a] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 lg:inline-flex">Book a session <ArrowUpRight className="size-4" /></button>
          <button type="button" className="grid size-10 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-full mt-3 animate-in fade-in slide-in-from-top-2 duration-200 rounded-3xl border border-white/10 bg-[#0d0f0e]/95 p-3 shadow-2xl backdrop-blur-md lg:hidden">
            <div className="flex flex-col gap-1">
              {MOBILE_LINKS.map(({ label, path }) => {
                const active = location.pathname === path || (path === "/services" && location.pathname.startsWith("/services/"));
                return <Link key={label} to={path} aria-current={active ? "page" : undefined} className={`rounded-2xl px-4 py-3 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"}`}>{label}</Link>;
              })}
              <button type="button" onClick={() => { setMenuOpen(false); setBookingOpen(true); }} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
                Book a session <ArrowUpRight className="size-4" />
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className={isHome ? "" : "pt-24"}><Outlet /></main>
      <BookingFlow open={bookingOpen} onOpenChange={setBookingOpen} />
      <a
        ref={chatRef}
        href="https://wa.me/254721144292?text=Hi%20Wise%20Media%2C%20I%27d%20like%20to%20enquire%20about%20a%20shoot."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Wise Media on WhatsApp"
        aria-hidden={footerVisible || chatBlocked}
        tabIndex={footerVisible || chatBlocked ? -1 : 0}
        className={`fixed bottom-4 right-4 z-40 grid size-12 place-items-center rounded-full bg-[#d4392a] text-white shadow-xl shadow-black/35 transition hover:-translate-y-1 hover:bg-[#b52e20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8dcc8] sm:bottom-7 sm:right-7 sm:size-14 ${footerVisible || chatBlocked ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <MessageCircle className="size-5 sm:size-6" />
      </a>

      <footer ref={footerRef} className="border-t border-[#e8dcc8]/10 bg-[#0a140b] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-3 lg:gap-12">
          <div>
            <Link to="/" aria-label="Wise Media Production home" className="inline-flex items-center gap-1.5"><span className="font-playfair text-xl font-bold text-[#e8dcc8]">WISE</span><span className="rounded-md bg-[#d4392a] px-2 py-1 font-playfair text-xl font-bold text-white">MEDIA</span></Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#e8dcc8]/60">Capturing life&apos;s most significant moments with cinematic artistry and unwavering professional excellence.</p>
            <h2 className="mt-6 text-sm font-semibold text-[#e8dcc8]">Contact</h2>
            <ul className="mt-3 flex flex-col gap-3 text-sm text-[#e8dcc8]/60">
              <li><a className="transition hover:text-[#e8dcc8]" href="tel:+254721144292">+254 721 144 292</a></li>
              <li><a className="transition hover:text-[#e8dcc8]" href="mailto:kipngetichcampel@gmail.com">kipngetichcampel@gmail.com</a></li>
              <li>Eldoret, Kenya</li>
            </ul>
            <div className="mt-6 flex gap-2">{SOCIALS.map(({ label, Icon, href }) => <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="rounded-full border border-[#e8dcc8]/15 p-2.5 text-[#e8dcc8]/65 transition hover:border-[#d4392a] hover:text-[#d4392a]"><Icon className="size-4" /></a>)}</div>
          </div>
          <div><h2 className="text-sm font-semibold text-[#e8dcc8]">Navigation</h2><ul className="mt-4 flex flex-col gap-3">{FOOTER_LINKS.map(({ label, path }) => <li key={path}><Link to={path} className="text-sm text-[#e8dcc8]/60 transition hover:text-[#e8dcc8]">{label}</Link></li>)}</ul></div>
          <NewsletterForm />
        </div>
        <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-4 border-t border-[#e8dcc8]/10 pt-6 text-xs text-[#e8dcc8]/45 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Wise Media Production. All rights reserved.</p><div className="flex gap-5"><Link to="/privacy" className="hover:text-[#e8dcc8]">Privacy Policy</Link><Link to="/terms" className="hover:text-[#e8dcc8]">Terms of Service</Link></div></div>
      </footer>
    </div>
  );
}
