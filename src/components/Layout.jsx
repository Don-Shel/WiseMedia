import { useState, useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Menu, X, Youtube, Instagram, Facebook, Twitter } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Services", path: "/services" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0d1a0f] font-source text-cream">
      {/* HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#0d1a0f]/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex items-center justify-between">
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="bg-black text-white font-bold font-playfair uppercase px-3 py-2 tracking-[0.25em] text-sm">WISE</span>
            <span className="bg-red-600 text-white font-bold font-playfair uppercase px-3 py-2 tracking-[0.25em] text-sm">MEDIA</span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                className={`text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-200 ${
                  location.pathname === path
                    ? "text-red-500 border-b border-red-500 pb-0.5"
                    : "text-cream/70 hover:text-cream"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/contact"
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-[0.15em] uppercase px-6 py-3 transition-colors duration-200"
            >
              Book Now
            </Link>
            <div className="w-8 h-6 flex flex-col justify-between cursor-pointer group">
              <span className="block h-px bg-cream/50 group-hover:bg-cream transition-colors"></span>
              <span className="block h-px bg-cream/50 group-hover:bg-cream transition-colors w-2/3 ml-auto"></span>
            </div>
          </div>

          <button className="md:hidden text-cream" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden bg-[#0d1a0f] border-t border-white/10 px-6 py-8 flex flex-col gap-6">
            {NAV_LINKS.map(({ label, path }) => (
              <Link
                key={label}
                to={path}
                className={`font-playfair text-2xl italic transition-colors ${
                  location.pathname === path ? "text-red-500" : "text-cream/80 hover:text-cream"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link to="/contact" className="bg-red-600 text-white text-xs font-bold tracking-widest uppercase px-6 py-3 w-fit mt-2">
              Book Now
            </Link>
          </div>
        )}
      </header>

      {/* SOCIAL SIDEBAR */}
      <div className="fixed left-6 bottom-1/3 z-40 hidden lg:flex flex-col items-center gap-5">
        <div className="w-px h-16 bg-cream/20"></div>
        {[
          { Icon: Twitter, href: "#" },
          { Icon: Instagram, href: "#" },
          { Icon: Facebook, href: "#" },
          { Icon: Youtube, href: "#"}
        ].map(({ Icon, href }, i) => (
          <a key={i} href={href} className="text-cream/40 hover:text-red-500 transition-colors">
            <Icon className="w-4 h-4" />
          </a>
        ))}
        <div className="w-px h-16 bg-cream/20"></div>
      </div>

      <main>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-[#080f09] border-t border-white/5 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <span className="bg-black text-white font-bold font-playfair uppercase px-3 py-2 tracking-[0.25em] text-sm">WISE</span>
                <span className="bg-red-600 text-white font-bold font-playfair uppercase px-3 py-2 tracking-[0.25em] text-sm">MEDIA</span>
              </div>
              <p className="text-cream/50 text-sm leading-relaxed max-w-xs font-source">
                Capturing life's most significant moments with cinematic artistry and unwavering professional excellence.
              </p>
              <div className="flex gap-4 mt-6">
                {[Youtube, Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 border border-white/10 hover:border-red-600 flex items-center justify-center transition-colors group">
                    <Icon className="w-4 h-4 text-cream/40 group-hover:text-red-500 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-cream text-xs tracking-[0.2em] uppercase mb-5">Navigation</h4>
              <ul className="space-y-3">
                {NAV_LINKS.map(({ label, path }) => (
                  <li key={label}>
                    <Link to={path} className="text-cream/40 hover:text-red-500 text-sm transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cream text-xs tracking-[0.2em] uppercase mb-5">Contact</h4>
              <ul className="space-y-3 text-cream/40 text-sm">
                <li><a href="tel:0721144292" className="hover:text-red-500 transition-colors">0721 144 292</a></li>
                <li><a href="mailto:info@wisemedia.co.ke" className="hover:text-red-500 transition-colors">info@wisemedia.co.ke</a></li>
                <li>Nairobi, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-cream/25 text-xs font-source">
            <p>© {new Date().getFullYear()} Wise Media Production. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-cream/50 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-cream/50 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}