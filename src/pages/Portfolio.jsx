import { useState, useEffect } from "react";
import { X, Play, Youtube, Grid, Film, Search, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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

const WORK = [];

const VERIFIED_VIDEOS = [
  { id: "bvtSjv0Dgu0", youtubeId: "bvtSjv0Dgu0", title: "MC JEREMY EXLUSIEVE INTERVIEW PART 1", desc: "Verified public interview highlight.", year: "2026", cat: "Music", thumb: "https://img.youtube.com/vi/bvtSjv0Dgu0/hqdefault.jpg" },
  { id: "PBt1HQOoio", youtubeId: "PBt1HQOoio", title: "MC Jeremy Part 2", desc: "Verified public interview highlight.", year: "2026", cat: "Music", thumb: "https://img.youtube.com/vi/PBt1HQOoio/hqdefault.jpg" },
  { id: "lCDVN6IqNeQ", youtubeId: "lCDVN6IqNeQ", title: "VIV KOITO AK CHAIK", desc: "Verified public Koito ceremony highlight.", year: "", cat: "Weddings", thumb: "https://img.youtube.com/vi/lCDVN6IqNeQ/hqdefault.jpg" },
  { id: "enZbc8KJe8Q", youtubeId: "enZbc8KJe8Q", title: "RETIREMENT & THANKSGIVING CEREMONY", desc: "Verified public ceremony highlight.", year: "", cat: "Events", thumb: "https://img.youtube.com/vi/enZbc8KJe8Q/hqdefault.jpg" },
  { id: "PxEf8x4e-ds", youtubeId: "PxEf8x4e-ds", title: "TRENDING MERCIES BEAUTIFUL ENGAGEMENT CEREMONY", desc: "Verified public engagement highlight.", year: "", cat: "Weddings", thumb: "https://img.youtube.com/vi/PxEf8x4e-ds/hqdefault.jpg" },
];

export default function Portfolio() {
  const [activeTab,     setActiveTab]     = useState("photos");
  const [activeFilter,  setActiveFilter]  = useState("All");
  const [lightbox,      setLightbox]      = useState(/** @type {any} */ (null));
  const [reelLightbox,  setReelLightbox]  = useState(null);
  const [reelEmbedFailed, setReelEmbedFailed] = useState(false);
  const [playingVideo,  setPlayingVideo]  = useState(/** @type {string | null} */ (null));
  const [videos,        setVideos]        = useState(/** @type {any[]} */ (VERIFIED_VIDEOS));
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
          Authorized photography selections will appear here. Until project permissions and assets are provided, the photography gallery remains empty.
        </p>
      </div>

      {/* TAB SWITCHER */}
      <div className="mx-auto mb-8 flex max-w-[1440px] justify-start px-6 sm:px-10 lg:px-16">
        <div className="flex rounded-full border border-[#e8dcc8]/15 bg-[#0a140b] p-1">
          <button
            onClick={() => { setActiveTab("photos"); setActiveFilter("All"); }}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors sm:px-6 ${
              activeTab === "photos"
                ? "bg-[#d4392a] text-white"
                : "text-[#e8dcc8]/60 hover:text-[#e8dcc8]"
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
              activeTab === "reels"
                ? "bg-[#d4392a] text-white"
                : "text-[#e8dcc8]/60 hover:text-[#e8dcc8]"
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
            {filteredPhotos.length === 0 ? (
              <div className="rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] px-6 py-12 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">Photography</p>
                <h2 className="mt-3 font-playfair text-2xl text-[#e8dcc8]">No authorized assets published yet</h2>
                <p className="mt-3 text-sm text-[#e8dcc8]/55">Use the Video Films tab for verified public highlights.</p>
              </div>
            ) : (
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
            )}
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
        <section className="bg-[#0d1a0f] pb-24 text-[#e8dcc8]">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
            <div className="flex flex-col gap-6 border-b border-[#e8dcc8]/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">The Wise Media film collection</p>
                <h2 className="mt-3 max-w-2xl font-playfair text-4xl font-medium leading-tight text-[#e8dcc8] sm:text-5xl">Stories worth replaying.</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-[#e8dcc8]/60">Real people, meaningful moments, and the films that bring them back to life.</p>
              </div>
              <a
                href={`https://www.youtube.com/channel/${CHANNEL_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#e8dcc8]/25 px-5 py-3 text-sm font-semibold text-[#e8dcc8] transition hover:border-[#e8dcc8]/50 hover:bg-[#e8dcc8]/5"
              >
                <Youtube className="size-4 text-[#d4392a]" /> Visit our channel <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex w-full max-w-xl items-center gap-3 rounded-full border border-[#e8dcc8]/20 bg-[#0a140b] px-5 py-3 shadow-sm transition focus-within:border-[#d4392a] focus-within:shadow-md">
                <Search className="size-5 shrink-0 text-[#e8dcc8]/55" />
                <label htmlFor="video-search" className="sr-only">Search films</label>
                <input
                  id="video-search"
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search films by title or story"
                  className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#e8dcc8] outline-none placeholder:text-[#e8dcc8]/40 focus:ring-0"
                />
                {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery("")} className="shrink-0 text-xs font-semibold text-[#e8dcc8]/60 underline underline-offset-2 hover:text-[#e8dcc8]">
                    Clear
                  </button>
                )}
              </div>
              <p className="text-sm text-[#e8dcc8]/55" aria-live="polite">
                {normalizedSearchQuery.length > 0
                  ? `${allVideoMatches.length} matching ${allVideoMatches.length === 1 ? "film" : "films"}`
                  : `${Math.min(visibleCount, videos.length)} of ${videos.length} films`}
              </p>
            </div>

            {videosLoading && (
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading films">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="aspect-video rounded-2xl bg-[#0a140b]" />
                    <div className="mt-4 h-4 w-3/4 rounded-full bg-[#152218]" />
                    <div className="mt-3 h-3 w-1/2 rounded-full bg-[#152218]" />
                  </div>
                ))}
              </div>
            )}

            {videosError && !videosLoading && (
              <div className="mt-8 rounded-3xl border border-[#e8dcc8]/10 bg-[#0a140b] px-6 py-10 text-center sm:px-10">
                <Youtube className="mx-auto size-8 text-[#d4392a]" />
                <h3 className="mt-4 text-lg font-semibold text-[#e8dcc8]">Our film collection is taking a moment.</h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#e8dcc8]/60">
                  {videosError
                    ? "The latest films couldn’t be loaded right now. You can still browse them on our YouTube channel."
                    : "Connect the YouTube video service to browse films here, or visit our channel to watch our work."}
                </p>
                {!HAS_API_KEY && <p className="mt-3 text-xs text-[#e8dcc8]/50">Add VITE_YOUTUBE_API_KEY to your .env file to enable the live collection.</p>}
                <a href={`https://www.youtube.com/channel/${CHANNEL_ID}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b52e20]">
                  Browse YouTube <ArrowUpRight className="size-4" />
                </a>
              </div>
            )}

            {!videosLoading && videos.length > 0 && visibleVideos.length === 0 && (
              <div className="mt-8 rounded-3xl bg-[#0a140b] px-6 py-12 text-center">
                <h3 className="text-lg font-semibold text-[#e8dcc8]">No films match that search.</h3>
                <p className="mt-2 text-sm text-[#e8dcc8]/60">Try another title or clear your search to see the full collection.</p>
              </div>
            )}

            {!videosLoading && visibleVideos.length > 0 && (
              <>
                {(() => {
                  const featuredVideo = visibleVideos[0];
                  return (
                    <article className="mt-8 grid overflow-hidden rounded-[2rem] bg-[#0a140b] md:grid-cols-[1.15fr_0.85fr]">
                      <div className="group relative aspect-video overflow-hidden bg-[#08130f] md:aspect-auto md:min-h-[340px]">
                        {playingVideo === featuredVideo.id ? (
                          <iframe
                            className="absolute inset-0 size-full"
                            src={`https://www.youtube.com/embed/${featuredVideo.youtubeId}?autoplay=1&rel=0`}
                            title={featuredVideo.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <>
                            <img
                              src={featuredVideo.thumb || `https://img.youtube.com/vi/${featuredVideo.youtubeId}/maxresdefault.jpg`}
                              alt={featuredVideo.title}
                              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              onError={e => {
                                const target = /** @type {HTMLImageElement} */ (e.target);
                                target.src = `https://img.youtube.com/vi/${featuredVideo.youtubeId}/hqdefault.jpg`;
                              }}
                            />
                            <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />
                            <button type="button" onClick={() => setPlayingVideo(featuredVideo.id)} className="absolute inset-0 grid place-items-center" aria-label={`Play ${featuredVideo.title}`}>
                              <span className="grid size-16 place-items-center rounded-full bg-[#e8dcc8] text-[#0d1a0f] shadow-xl transition group-hover:scale-110">
                                <Play className="ml-1 size-6 fill-current" />
                              </span>
                            </button>
                          </>
                        )}
                      </div>
                      <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                        <span className="w-fit rounded-full bg-[#152218] px-3 py-1.5 text-xs font-semibold text-[#d4392a] shadow-sm">Featured film</span>
                        <div className="mt-5 flex items-start justify-between gap-4">
                          <h3 className="font-playfair text-2xl leading-snug text-[#e8dcc8] sm:text-3xl">{featuredVideo.title}</h3>
                          {featuredVideo.year && <span className="shrink-0 pt-1 text-sm text-[#e8dcc8]/45">{featuredVideo.year}</span>}
                        </div>
                        <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#e8dcc8]/60">
                          {featuredVideo.desc || "A story captured by Wise Media Production. Press play to experience the full film."}
                        </p>
                        <button type="button" onClick={() => setPlayingVideo(playingVideo === featuredVideo.id ? null : featuredVideo.id)} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b52e20]">
                          {playingVideo === featuredVideo.id ? <X className="size-4" /> : <Play className="size-4 fill-current" />}
                          {playingVideo === featuredVideo.id ? "Close film" : "Watch featured film"}
                        </button>
                      </div>
                    </article>
                  );
                })()}

                {visibleVideos.length > 1 && (
                  <div className="mt-12">
                    <div className="mb-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">More from Wise Media</p>
                        <h3 className="mt-2 font-playfair text-3xl text-[#e8dcc8]">More films to explore</h3>
                      </div>
                      <span className="pb-1 text-sm text-[#e8dcc8]/50">{allVideoMatches.length} films</span>
                    </div>
                    <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                      {visibleVideos.slice(1).map(video => (
                        <article key={video.id} className="group min-w-0">
                          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0a140b]">
                            {playingVideo === video.id ? (
                              <iframe
                                className="absolute inset-0 size-full"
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
                                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                  onError={e => {
                                    const target = /** @type {HTMLImageElement} */ (e.target);
                                    target.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                                  }}
                                  loading="lazy"
                                />
                                <button type="button" onClick={() => setPlayingVideo(video.id)} className="absolute inset-0 grid place-items-center bg-black/0 transition hover:bg-black/10" aria-label={`Play ${video.title}`}>
                                  <span className="grid size-12 place-items-center rounded-full bg-[#e8dcc8]/95 text-[#0d1a0f] shadow-lg transition group-hover:scale-110">
                                    <Play className="ml-0.5 size-4 fill-current" />
                                  </span>
                                </button>
                                <span className="absolute left-3 top-3 rounded-full bg-[#0d1a0f]/85 px-3 py-1 text-xs font-semibold text-[#e8dcc8]">{video.cat}</span>
                              </>
                            )}
                          </div>
                          <div className="pt-4">
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="line-clamp-2 font-semibold leading-6 text-[#e8dcc8]">{video.title}</h4>
                              {video.year && <span className="shrink-0 pt-0.5 text-sm text-[#e8dcc8]/45">{video.year}</span>}
                            </div>
                            {video.desc && <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#e8dcc8]/60">{video.desc}</p>}
                            <button type="button" onClick={() => setPlayingVideo(playingVideo === video.id ? null : video.id)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8] underline decoration-[#e8dcc8]/40 underline-offset-4 transition hover:text-[#d4392a]">
                              <Play className="size-3.5 fill-current" /> {playingVideo === video.id ? "Close film" : "Watch film"}
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {allVideoMatches.length > visibleCount && (
                  <div className="mt-12 flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setVisibleCount(prev => Math.min(prev + 6, allVideoMatches.length))}
                      className="rounded-full bg-[#d4392a] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#b52e20]"
                    >
                      Show more films
                    </button>
                    <p className="text-sm text-[#e8dcc8]/55">
                      Showing {Math.min(visibleCount, allVideoMatches.length)} of {allVideoMatches.length}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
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
