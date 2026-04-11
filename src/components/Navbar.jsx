import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0d1510]/95 backdrop-blur border-b border-[#e8dcc8]/10" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="font-playfair font-bold text-white text-xl tracking-wide">WISE</span>
            <span className="bg-[#d4392a] text-white font-playfair font-bold text-xl px-2 tracking-wide">MEDIA</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`font-source text-sm tracking-widest uppercase transition-colors ${
                location.pathname === to
                  ? "text-[#d4392a]"
                  : "text-[#e8dcc8]/70 hover:text-white"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden md:block font-source font-semibold text-xs tracking-widest uppercase bg-[#d4392a] text-white px-6 py-2.5 hover:bg-[#b52e20] transition-colors"
        >
          Book Now
        </Link>

        <button className="md:hidden text-[#e8dcc8]" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0d1510] border-t border-[#e8dcc8]/10 px-6 py-6 flex flex-col gap-5">
          {LINKS.map(({ label, to }) => (
            <Link key={to} to={to} className={`font-source text-sm tracking-widest uppercase ${location.pathname === to ? "text-[#d4392a]" : "text-[#e8dcc8]/70"}`}>
              {label}
            </Link>
          ))}
          <Link to="/contact" className="font-source font-semibold text-xs tracking-widest uppercase bg-[#d4392a] text-white px-6 py-3 text-center mt-2">
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
}