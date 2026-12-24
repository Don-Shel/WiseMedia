import { useState, useEffect } from "react";
import { X, Play, Youtube, Grid, Film, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { decodeHtmlEntities } from "@/utils/html-entities";
import { reels } from "@/lib/cms-content";
import { getSafeExternalUrl, getTikTokEmbedSource } from "@/lib/media-embeds";

// ── YouTube config ────────────────────────────────────────────────────────────
// Set VITE_YOUTUBE_CHANNEL_ID and VITE_YOUTUBE_API_KEY in your .env file.
const env = /** @type {any} */ (import.meta).env || {};
const CHANNEL_ID = env.VITE_YOUTUBE_CHANNEL_ID || "UCVj_Z7NlSCOY6OVWuonH7og";
const API_KEY    = env.VITE_YOUTUBE_API_KEY;
const HAS_API_KEY = typeof API_KEY === "string" && API_KEY.trim().length > 0;
const MAX_RESULTS_PER_PAGE = 50;
const MAX_PAGINATION_PAGES = 50;

async function fetchChannelVideosPage(pageToken = "") {
  if (!HAS_API_KEY) {
    throw new Error("YouTube API key is not configured.");
  }

  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.searchParams.set("key", API_KEY);
  url.searchParams.set("channelId", CHANNEL_ID);
  url.searchParams.set("part", "snippet,id");
  url.searchParams.set("order", "date");
  url.searchParams.set("type", "video");
  url.searchParams.set("maxResults", String(MAX_RESULTS_PER_PAGE));
  if (pageToken) url.searchParams.set("pageToken", pageToken);

  const res = await fetch(url.toString());
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  if (!Array.isArray(data.items)) {
    throw new Error("No videos found.");
  }
  return data;
}

async function fetchChannelVideos() {
  /** @type {any[]} */
  let allItems = [];
  let nextPageToken = "";
  let pageCount = 0;

  do {
    const data = await fetchChannelVideosPage(nextPageToken);
    allItems = [...allItems, ...(data.items || [])];
    nextPageToken = data.nextPageToken || "";
    pageCount += 1;
  } while (nextPageToken && pageCount < MAX_PAGINATION_PAGES);

  if (allItems.length === 0) {
    throw new Error("No videos found.");
  }

  return allItems.map(item => ({
    id:           item.id?.videoId || item.id,
    youtubeId:    item.id?.videoId || item.id,
    title:        decodeHtmlEntities(item.snippet?.title || "Untitled video"),
    desc:         decodeHtmlEntities(item.snippet?.description || ""),
    year:         item.snippet?.publishedAt ? new Date(item.snippet.publishedAt).getFullYear().toString() : "",
    cat:          "Video",
    thumb:        item.snippet?.thumbnails?.high?.url || `https://img.youtube.com/vi/${item.id.videoId}/hqdefault.jpg`,
  }));
}


// ── Photography grid ───────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Weddings", "Events", "Music", "Portraits", "Behind the Scenes"];

const WORK = [
  // Weddings
  { id: 1,  cat: "Weddings",           title: "Sarah & James",         sub: "Nairobi, 2024",      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80" },
  { id: 2,  cat: "Weddings",           title: "Emily & Michael",        sub: "Karen, 2024",         img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80" },
  { id: 3,  cat: "Weddings",           title: "Garden Ceremony",        sub: "Muthaiga, 2024",      img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80" },
  { id: 4,  cat: "Weddings",           title: "Rooftop Vows",           sub: "Nairobi CBD, 2023",   img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80" },
  { id: 5,  cat: "Weddings",           title: "Outdoor Celebration",    sub: "Naivasha, 2024",      img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80" },
  { id: 6,  cat: "Weddings",           title: "Sunset Reception",       sub: "Lake Elementaita, 2024", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80" },
  { id: 7,  cat: "Weddings",           title: "Chapel Wedding",         sub: "Westlands, 2023",     img: "https://images.unsplash.com/photo-1520854221256-17d83e3f0ebb?w=800&q=80" },
  // Events
  { id: 8,  cat: "Events",             title: "Corporate Gala",         sub: "KICC, 2024",          img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80" },
  { id: 9,  cat: "Events",             title: "Awards Night",           sub: "Hilton, 2023",        img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&q=80" },
  { id: 10, cat: "Events",             title: "Product Launch",         sub: "Serena, 2024",        img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80" },
  { id: 11, cat: "Events",             title: "Fashion Show",           sub: "Nairobi, 2024",       img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
  { id: 12, cat: "Events",             title: "Conference Summit",      sub: "Radisson, 2023",      img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80" },
  { id: 13, cat: "Events",             title: "Charity Gala",           sub: "Windsor, 2024",       img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80" },
  // Music
  { id: 14, cat: "Music",              title: "Live Concert",           sub: "Carnivore, 2024",     img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80" },
  { id: 15, cat: "Music",              title: "Music Festival",         sub: "Uhuru Gardens, 2023", img: "https://images.unsplash.com/photo-1501386761578-eaa54b2cf648?w=800&q=80" },
  { id: 16, cat: "Music",              title: "Studio Session",         sub: "Private Studio, 2024",img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80" },
  { id: 17, cat: "Music",              title: "Live Performance",       sub: "Alchemist, 2024",     img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80" },
  { id: 18, cat: "Music",              title: "DJ & Crowd",             sub: "Afro Nation KE, 2023",img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&q=80" },
  { id: 19, cat: "Music",              title: "Album Launch",           sub: "KICC, 2024",          img: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&q=80" },
  // Portraits
  { id: 20, cat: "Portraits",          title: "Executive Portraits",    sub: "Studio, 2024",        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
  { id: 21, cat: "Portraits",          title: "Artist Lookbook",        sub: "Studio, 2023",        img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&q=80" },
  { id: 22, cat: "Portraits",          title: "Brand Campaign",         sub: "Outdoor, 2024",       img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80" },
  { id: 23, cat: "Portraits",          title: "Professional Headshots", sub: "Studio, 2024",        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80" },
  { id: 24, cat: "Portraits",          title: "Creative Editorial",     sub: "Location, 2023",      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80" },
  // Behind the Scenes
  { id: 25, cat: "Behind the Scenes",  title: "On Set — Wedding Film",  sub: "2024",                img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80" },
  { id: 26, cat: "Behind the Scenes",  title: "Equipment Setup",        sub: "2024",                img: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=800&q=80" },
  { id: 27, cat: "Behind the Scenes",  title: "Drone Operations",       sub: "2023",                img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80" },
];

export default function Portfolio() {
  const [activeTab,     setActiveTab]     = useState("photos");
  const [activeFilter,  setActiveFilter]  = useState("All");
  const [lightbox,      setLightbox]      = useState(/** @type {any} */ (null));
  const [reelLightbox,  setReelLightbox]  = useState(null);
  const [reelEmbedFailed, setReelEmbedFailed] = useState(false);
  const [playingVideo,  setPlayingVideo]  = useState(/** @type {number | null} */ (null));
  const [videos,        setVideos]        = useState(/** @type {any[]} */ ([]));
  const [videosLoading, setVideosLoading] = useState(false);
  const [videosError,   setVideosError]   = useState("");
  const [liveData,      setLiveData]      = useState(false); // true when fetched from YouTube API
  const [visibleCount,  setVisibleCount]  = useState(6);
  const [searchQuery,   setSearchQuery]   = useState("");

  // SEO Meta Tags
  useSeoMetaTags({
    title: "Portfolio | Wise Media Production - Photography & Videography Eldoret",
    description: "View our portfolio of professional photography and videography work. Featuring weddings, events, music videos, and corporate content from Eldoret, Kenya.",
    keywords: "portfolio, photography eldoret, videography portfolio, wedding photography portfolio, event videography, music video portfolio, wise media production",
    url: "https://wisemediaproduction.com/portfolio",
    image: "https://media.base44.com/images/public/69d7f244c611720937580e69/9608a1dea_imgi_2_511022909_770830232071173_7690403344677507773_n.png",
    type: "website"
  });
  useEffect(() => {
    if (activeTab === "videos" && !liveData && HAS_API_KEY) {
      setVideosLoading(true);
      setVideosError("");
      fetchChannelVideos()
        .then(data => {
          if (data.length > 0) { setVideos(data); setLiveData(true); }
        })
        .catch(err => {
          console.warn("[Wise Media] YouTube API fetch failed:", err.message);
          setVideosError(err.message || "Unable to load videos.");
          setLiveData(false);
        })
        .finally(() => setVideosLoading(false));
    }
  }, [activeTab, liveData, HAS_API_KEY]);

  useEffect(() => {
    if (visibleCount > videos.length) {
      setVisibleCount(Math.min(6, videos.length));
    }
  }, [videos.length, visibleCount]);

  useEffect(() => {
    setVisibleCount(6);
  }, [searchQuery]);

  const filteredPhotos = activeFilter === "All"
    ? WORK
    : WORK.filter(w => w.cat === activeFilter);

  const currentLightboxIndex = lightbox ? filteredPhotos.findIndex(photo => photo.id === lightbox.id) : -1;
  const lightboxPhoto = currentLightboxIndex >= 0 ? filteredPhotos[currentLightboxIndex] : lightbox;

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const allVideoMatches = normalizedSearchQuery.length > 0
    ? videos.filter(video =>
        video.title.toLowerCase().includes(normalizedSearchQuery) ||
        video.desc.toLowerCase().includes(normalizedSearchQuery)
      )
    : videos;
  const visibleVideos = allVideoMatches.slice(0, visibleCount);

  const formatPublishDate = /** @param {string | null} publishedAt */ (publishedAt) => {
    if (!publishedAt) return null;
    const date = new Date(publishedAt);
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const showPreviousPhoto = () => {
    if (currentLightboxIndex < 0 || filteredPhotos.length === 0) return;
    const prevIndex = (currentLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightbox(filteredPhotos[prevIndex]);
  };

  const showNextPhoto = () => {
    if (currentLightboxIndex < 0 || filteredPhotos.length === 0) return;
    const nextIndex = (currentLightboxIndex + 1) % filteredPhotos.length;
    setLightbox(filteredPhotos[nextIndex]);
  };

  const currentReelIndex = reelLightbox ? reels.findIndex(reel => reel.slug === reelLightbox.slug) : -1;
  const showReel = direction => {
    if (currentReelIndex < 0 || reels.length === 0) return;
    const offset = direction === "next" ? 1 : -1;
    setReelEmbedFailed(false);
    setReelLightbox(reels[(currentReelIndex + offset + reels.length) % reels.length]);
  };

  useEffect(() => {
    if (!lightbox && !reelLightbox) return undefined;
    document.body.style.overflow = "hidden";
    const onKeyDown = event => {
      if (event.key === "Escape") { setLightbox(null); setReelLightbox(null); }
      if (lightbox && event.key === "ArrowLeft") showPreviousPhoto();
      if (lightbox && event.key === "ArrowRight") showNextPhoto();
      if (reelLightbox && event.key === "ArrowLeft") showReel("previous");
      if (reelLightbox && event.key === "ArrowRight") showReel("next");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, reelLightbox, currentLightboxIndex, currentReelIndex]);

  return (
    <div className="min-h-screen bg-[#0d1a0f]">
      {/* PAGE HEADER */}
      <div className="mx-auto max-w-[1440px] px-6 pb-9 pt-14 text-left sm:px-10 sm:pt-20 lg:px-16">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4392a]">Our Work</span>
        <h1 className="mt-3 font-playfair text-5xl font-medium text-[#e8dcc8] sm:text-6xl">Portfolio</h1>
        <p className="mt-4 max-w-xl leading-7 text-[#e8dcc8]/60">
          A curated collection of our finest visual work — each frame a testament to craftsmanship and passion.
        </p>
      </div>

      {/* TAB SWITCHER */}
      <div className="mx-auto mb-8 flex max-w-[1440px] justify-start px-6 sm:px-10 lg:px-16">
        <div className="flex rounded-full border border-[#e8dcc8]/15 bg-[#0a140b] p-1">
          <button
            onClick={() => { setActiveTab("photos"); setActiveFilter("All"); }}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors sm:px-6 ${
              activeTab === "photos" ? "bg-[#d4392a] text-white" : "text-[#e8dcc8]/60 hover:text-[#e8dcc8]"
            }`}
          >
            <Grid className="w-3.5 h-3.5" /> Photography
          </button>
          <button
            onClick={() => { setActiveTab("videos"); setPlayingVideo(null); setVisibleCount(6); }}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors sm:px-6 ${
              activeTab === "videos" ? "bg-[#d4392a] text-white" : "text-[#e8dcc8]/60 hover:text-[#e8dcc8]"
            }`}
          >
            <Film className="w-3.5 h-3.5" /> Video Films
          </button>
          <button
            onClick={() => { setActiveTab("reels"); setPlayingVideo(null); }}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors sm:px-6 ${
              activeTab === "reels" ? "bg-[#d4392a] text-white" : "text-[#e8dcc8]/60 hover:text-[#e8dcc8]"
            }`}
          >
            <Play className="w-3.5 h-3.5" /> TikTok / Reels
          </button>
        </div>
      </div>

      {/* ── PHOTOGRAPHY TAB ─────────────────────────────────────────────────── */}
      {activeTab === "photos" && (
        <>
          {/* Category Filters */}
          <div className="mx-auto mb-8 flex max-w-[1440px] gap-2 overflow-x-auto px-6 pb-2 sm:px-10 lg:px-16">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setActiveFilter(c)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors duration-200 ${
                  activeFilter === c
                    ? "border-[#d4392a] bg-[#d4392a] text-white"
                    : "border-[#e8dcc8]/15 text-[#e8dcc8]/65 hover:border-[#e8dcc8]/40 hover:text-[#e8dcc8]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
<div className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-16">
            {/* Counter */}
            <p className="font-source text-cream/30 text-xs tracking-widest uppercase mb-6 text-right">
              {filteredPhotos.length} {filteredPhotos.length === 1 ? "image" : "images"}
            </p>
            <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPhotos.map(item => (
                <div
                  key={item.id}
                  className="group cursor-pointer overflow-hidden rounded-2xl"
                  role="button"
                  tabIndex={0}
                  onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setLightbox(item); } }}
                  onClick={() => setLightbox(item)}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="pt-3">
                    <p className="text-xs font-medium text-[#d4392a]">{item.cat}</p>
                    <p className="mt-1 font-semibold text-[#e8dcc8]">{item.title}</p>
                    <p className="mt-1 text-sm text-[#e8dcc8]/55">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === "reels" && (
        <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-16" aria-label="TikTok and Instagram Reels">
          {reels.length === 0 ? (
            <div className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] px-6 py-14 text-center sm:px-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">Vertical stories</p>
              <h2 className="mt-3 font-playfair text-2xl text-[#e8dcc8]">Reels are coming soon</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#e8dcc8]/60">Follow Wise Media Production for behind-the-scenes moments, wedding highlights, and event films.</p>
              <a href="https://www.tiktok.com/@wisemediaproduction" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white">Visit TikTok <ArrowRight className="size-4" /></a>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {reels.map(reel => (
                <button key={reel.slug} type="button" onClick={() => { setReelEmbedFailed(false); setReelLightbox(reel); }} className="group text-left">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-[#0a140b]">
                    <img src={reel.poster} alt={reel.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0d1a0f]/80 px-3 py-1.5 text-xs font-semibold text-[#e8dcc8]">{reel.platform}</span>
                    <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-[#d4392a] text-white"><Play className="size-4 fill-current" /></span>
                  </div>
                  <span className="mt-3 block text-sm font-semibold text-[#e8dcc8]">{reel.title}</span>
                  <span className="mt-1 block text-xs text-[#e8dcc8]/55">{reel.category}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── VIDEO TAB ────────────────────────────────────────────────────────── */}
      {activeTab === "videos" && (
        <div className="max-w-7xl mx-auto px-4 pb-24">
          {/* YouTube Channel Banner */}
          <div className="mb-10 border border-red-600/30 bg-red-600/5 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Youtube className="w-6 h-6 text-red-500 flex-shrink-0" />
              <div>
                <p className="font-source font-bold text-cream text-sm">Wise Media Production on YouTube</p>
                <p className="font-source text-cream/40 text-xs mt-0.5">
                  {liveData ? "Live from our YouTube channel" : "Subscribe for the latest films, highlights & behind-the-scenes content"}
                </p>
              </div>
            </div>
            <a
              href={`https://www.youtube.com/channel/${CHANNEL_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-source font-bold text-xs tracking-[0.15em] uppercase px-6 py-3 transition-colors flex-shrink-0"
            >
              <Youtube className="w-4 h-4" /> Visit Channel
            </a>
          </div>

          {/* Loading indicator */}
          {videosLoading && (
            <div className="space-y-8 py-8">
              <div className="flex items-center justify-between text-cream/50 text-sm uppercase tracking-[0.18em]">
                <span>Loading latest videos…</span>
                <span>Loading all available channel content</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="overflow-hidden rounded-[2rem] bg-[#08130f] shadow-xl shadow-black/10">
                    <div className="h-52 bg-[#12221a]" />
                    <div className="space-y-3 p-4 animate-pulse">
                      <div className="h-4 w-3/5 rounded-full bg-[#1d2b24]" />
                      <div className="h-3 w-full rounded-full bg-[#1d2b24]" />
                      <div className="h-3 w-4/5 rounded-full bg-[#1d2b24]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(videosError || !HAS_API_KEY) && !videosLoading && (
            <div className="mb-6 rounded-lg border border-red-600/30 bg-red-600/5 px-5 py-4 text-sm">
              <p className="font-semibold text-white">We couldn’t load the latest videos.</p>
              <p className="mt-2 text-cream/80">
                {videosError
                  ? "This may be a network issue, a temporary service problem, or an internal error. Please try again later."
                  : "The video service isn’t set up yet."}
              </p>
              {!HAS_API_KEY && (
                <p className="mt-2 text-cream/60">
                  This site needs a YouTube API key to show videos. Add <span className="font-mono bg-white/10 px-1 py-0.5 rounded">VITE_YOUTUBE_API_KEY</span> to your <span className="font-mono bg-white/10 px-1 py-0.5 rounded">.env</span> file.
                </p>
              )}
            </div>
          )}

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <label htmlFor="video-search" className="sr-only">Search videos</label>
            <input
              id="video-search"
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search all videos..."
              className="w-full rounded-full border border-white/10 bg-[#08120e] px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20 sm:max-w-md"
            />
            <p className="text-cream/50 text-sm uppercase tracking-[0.18em]">
              {normalizedSearchQuery.length > 0 ? `${allVideoMatches.length} matching videos` : `Showing ${Math.min(visibleCount, videos.length)} of ${videos.length} videos`}
            </p>
          </div>

          {/* Video Grid */}
          {!videosLoading && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleVideos.map(video => (
                  <div key={video.id} className="group">
                    {/* Thumbnail / Embed */}
                    <div className="relative overflow-hidden bg-black aspect-video">
                      {playingVideo === video.id ? (
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <>
                          <img
                            src={video.thumb || `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            onError={e => {
                              const target = /** @type {HTMLImageElement} */ (e.target);
                              target.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                            }}
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-[#0d1a0f]/40 group-hover:bg-[#0d1a0f]/20 transition-colors" />
                          <button
                            onClick={() => setPlayingVideo(video.id)}
                            className="absolute inset-0 flex items-center justify-center"
                            aria-label={`Play ${video.title}`}
                          >
                            <div className="w-16 h-16 bg-red-600/90 hover:bg-red-600 flex items-center justify-center rounded-full transition-all group-hover:scale-110 shadow-lg shadow-red-900/40">
                              <Play className="w-6 h-6 text-white ml-1" fill="white" />
                            </div>
                          </button>
                          <div className="absolute top-3 left-3">
                            <span className="font-source text-xs font-bold tracking-widest uppercase bg-red-600/80 text-white px-3 py-1">
                              {video.cat}
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Info */}
                    <div className="mt-4 px-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-playfair italic text-cream text-lg leading-snug">{video.title}</h3>
                        <span className="font-source text-cream/30 text-xs flex-shrink-0 mt-1">{video.year}</span>
                      </div>
                      {video.desc && (
                        <p className="font-source text-cream/40 text-sm mt-2 leading-relaxed line-clamp-2">{video.desc}</p>
                      )}
                      <div className="mt-3 flex items-center gap-4">
                        <button
                          onClick={() => setPlayingVideo(playingVideo === video.id ? null : video.id)}
                          className="flex items-center gap-2 text-red-500 hover:text-red-400 font-source text-xs tracking-widest uppercase transition-colors"
                        >
                          <Youtube className="w-3.5 h-3.5" />
                          {playingVideo === video.id ? "Close" : "Watch Film"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {allVideoMatches.length > visibleCount && (
                <div className="mt-10 flex flex-col items-center gap-4">
                  <button
                    onClick={() => setVisibleCount(prev => Math.min(prev + 6, allVideoMatches.length))}
                    className="inline-flex items-center justify-center rounded-full border border-red-600 bg-red-600 px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-red-700"
                  >
                    Load More
                  </button>
                  <p className="font-source text-cream/50 text-xs uppercase tracking-[0.25em]">
                    Showing {Math.min(visibleCount, allVideoMatches.length)} of {allVideoMatches.length} videos
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {reelLightbox && (
        <div role="dialog" aria-modal="true" aria-label={`${reelLightbox.title} reel`} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setReelLightbox(null)}>
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#e8dcc8]/10 bg-[#0d1a0f] md:flex-row" onClick={event => event.stopPropagation()}>
            <button type="button" aria-label="Close reel" onClick={() => setReelLightbox(null)} className="absolute right-3 top-3 z-30 rounded-full bg-[#0d1a0f]/80 p-2 text-[#e8dcc8]"><X className="size-5" /></button>
            <div className="flex h-[min(55vh,480px)] w-full min-h-0 items-center justify-center bg-black md:h-[82vh] md:flex-1">
              {getTikTokEmbedSource(reelLightbox.postUrl) && !reelEmbedFailed ? (
                <iframe src={getTikTokEmbedSource(reelLightbox.postUrl)} title={reelLightbox.title} onError={() => setReelEmbedFailed(true)} className="aspect-[9/16] h-full max-h-full w-auto max-w-full" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
              ) : <img src={reelLightbox.poster} alt={reelLightbox.title} className="aspect-[9/16] h-full max-h-full w-auto object-cover" />}
            </div>
            <div className="flex flex-col justify-center gap-4 overflow-y-auto p-6 md:w-80 md:p-8"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">{reelLightbox.platform} · {reelLightbox.category}</span><h2 className="font-playfair text-2xl text-[#e8dcc8]">{reelLightbox.title}</h2>{reelLightbox.description && <p className="text-sm leading-6 text-[#e8dcc8]/65">{reelLightbox.description}</p>}<p className="text-xs leading-5 text-[#e8dcc8]/45">If the embed is unavailable, use the poster or open the original post.</p>{getTikTokEmbedSource(reelLightbox.postUrl) && <button type="button" onClick={() => setReelEmbedFailed(!reelEmbedFailed)} className="w-fit text-sm font-semibold text-[#e8dcc8]/70 underline underline-offset-4 hover:text-[#e8dcc8]">{reelEmbedFailed ? "Retry embed" : "Use poster image"}</button>}<a href={getSafeExternalUrl(reelLightbox.postUrl) || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white">Open on {reelLightbox.platform} <ArrowRight className="size-4" /></a><div className="mt-3 flex items-center gap-3"><button type="button" onClick={() => showReel("previous")} aria-label="Previous reel" className="rounded-full border border-[#e8dcc8]/20 p-2 text-[#e8dcc8]"><ChevronLeft className="size-4" /></button><button type="button" onClick={() => showReel("next")} aria-label="Next reel" className="rounded-full border border-[#e8dcc8]/20 p-2 text-[#e8dcc8]"><ChevronRight className="size-4" /></button></div></div>
          </div>
        </div>
      )}

      {/* PHOTO LIGHTBOX */}
      {lightbox && lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxPhoto.title} photo details`}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[calc(100vh-80px)] overflow-hidden rounded-[2.5rem] bg-[#0b1410]/90 shadow-2xl shadow-black/80"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-30 text-cream/50 hover:text-cream transition-colors"
              aria-label="Close"
            >
              <X className="w-7 h-7" />
            </button>

            <div className="flex flex-col items-center gap-6 md:gap-10 py-6 md:py-10 px-4 md:px-6 lg:px-10">
              <div className="relative w-full max-w-4xl mx-auto">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-[#08130f]">
                  <img
                    src={lightboxPhoto.img}
                    alt={lightboxPhoto.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      onClick={showPreviousPhoto}
                      className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-4 text-white shadow-lg shadow-black/40 hover:bg-black/70 transition"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={showNextPhoto}
                      className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-4 text-white shadow-lg shadow-black/40 hover:bg-black/70 transition"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                <div className="absolute left-1/2 bottom-[1rem] md:bottom-[1.5rem] z-20 w-[calc(100%-2rem)] md:w-[calc(100%-3rem)] -translate-x-1/2 rounded-[2rem] border border-white/10 bg-[#0d1a0f]/95 p-4 md:p-6 shadow-2xl shadow-black/60 backdrop-blur-sm">
                  <p className="text-red-500 font-source text-xs tracking-widest uppercase">{lightboxPhoto.cat}</p>
                  <h2 className="font-playfair italic text-xl md:text-2xl lg:text-3xl text-cream mt-2">{lightboxPhoto.title}</h2>
                  <p className="mt-3 text-cream/60 text-sm leading-relaxed">
                    Captured on location at {lightboxPhoto.sub}. Experience our cinematic approach to {lightboxPhoto.cat.toLowerCase()} imagery.
                  </p>
                </div>
              </div>

              <div className="w-full overflow-x-auto pb-2">
                <div className="flex gap-2 md:gap-3 min-w-max px-2">
                  {filteredPhotos.map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightbox(item)}
                      className={`relative flex-shrink-0 rounded-3xl overflow-hidden border transition-all duration-200 ${item.id === lightboxPhoto.id ? "border-red-600 ring-2 ring-red-600/40" : "border-white/10 hover:border-red-600"}`}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-20 w-20 md:h-24 md:w-24 object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2 py-1">
                        <p className="text-[10px] text-white uppercase tracking-[0.2em]">{item.cat}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
