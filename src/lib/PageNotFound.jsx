import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeoMetaTags } from '@/hooks/use-seo-meta-tags';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);
  useSeoMetaTags({ title: 'Page Not Found | Wise Media Production', description: 'The requested page could not be found.', robots: 'noindex, nofollow' });

  return (
    <div className="min-h-screen bg-[#0d1a0f] flex items-center justify-center px-6">
      {/* Dot pattern overlay */}
      <div
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 text-center max-w-lg">
        <span className="text-red-500 font-source text-xs font-bold tracking-[0.3em] uppercase">Lost?</span>
        <h1 className="font-playfair italic text-[120px] md:text-[160px] text-cream/10 leading-none select-none">
          404
        </h1>
        <h2 className="font-playfair text-4xl text-cream italic -mt-6 mb-6">
          Page Not Found
        </h2>
        {pageName && (
          <p className="font-source text-cream/40 text-sm mb-8">
            The page <span className="text-cream/60">"{pageName}"</span> doesn't exist.
          </p>
        )}
        <p className="font-source text-cream/40 text-sm mb-10 leading-relaxed">
          Looks like this frame is out of focus. Let's get you back to the main story.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
