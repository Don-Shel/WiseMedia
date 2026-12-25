import { Link } from "react-router-dom";
import { Youtube, Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080f09] border-t border-[#e8dcc8]/10 pt-20 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-1 mb-5">
            <span className="font-playfair font-bold text-white text-xl">WISE</span>
            <span className="bg-[#d4392a] text-white font-playfair font-bold text-xl px-2">MEDIA</span>
            <span className="font-playfair italic text-[#e8dcc8]/60 text-sm ml-1">Production</span>
          </div>
          <p className="font-source text-[#e8dcc8]/50 text-sm leading-relaxed max-w-xs mb-6">
            Capturing life's most significant moments with artistry, passion, and professional excellence. Based in Eldoret, Kenya.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href={[ "https://www.instagram.com/wisemediaproductionke/", "https://www.facebook.com/61550474769093/", "https://www.youtube.com/@WiseMediaProduction1"][i]} target="_blank" rel="noreferrer" className="w-9 h-9 border border-[#e8dcc8]/20 flex items-center justify-center text-[#e8dcc8]/50 hover:bg-[#d4392a] hover:border-[#d4392a] hover:text-white transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-source font-semibold text-xs tracking-[0.25em] uppercase text-[#e8dcc8]/40 mb-5">Navigation</h4>
          <ul className="space-y-3">
            {LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="font-source text-sm text-[#e8dcc8]/60 hover:text-[#d4392a] transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-source font-semibold text-xs tracking-[0.25em] uppercase text-[#e8dcc8]/40 mb-5">Contact</h4>
          <div className="space-y-4">
            <a href="tel:+254721144292" className="flex items-start gap-3 group">
              <Phone className="w-4 h-4 text-[#d4392a] mt-0.5 flex-shrink-0" />
              <span className="font-source text-sm text-[#e8dcc8]/60 group-hover:text-white transition-colors">0721 144 292</span>
            </a>
            <a href="mailto:kipngetichcampel@gmail.com" className="flex items-start gap-3 group">
              <Mail className="w-4 h-4 text-[#d4392a] mt-0.5 flex-shrink-0" />
              <span className="font-source text-sm text-[#e8dcc8]/60 group-hover:text-white transition-colors">kipngetichcampel@gmail.com</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#d4392a] mt-0.5 flex-shrink-0" />
              <span className="font-source text-sm text-[#e8dcc8]/60">Eldoret, Kenya</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-[#e8dcc8]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="font-source text-xs text-[#e8dcc8]/30">© {new Date().getFullYear()} Wise Media Production. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="font-source text-xs text-[#e8dcc8]/30 hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span className="font-source text-xs text-[#e8dcc8]/30 hover:text-white cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}