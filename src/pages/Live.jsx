import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, CirclePlay, LockKeyhole, Radio, Video } from "lucide-react";
import { useSeoMetaTags } from "@/hooks/use-seo-meta-tags";
import { liveEvents } from "@/lib/cms-content";
import { getSafeExternalUrl } from "@/lib/media-embeds";
import StreamPlayer from "@/components/StreamPlayer";

const FILTERS = ["All", "Live", "Upcoming", "Replay"];
const STATUS_LABELS = { live: "Live now", upcoming: "Upcoming", replay: "Replay" };
const dateLabel = (value) => value ? new Intl.DateTimeFormat("en-KE", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "Date to be announced";

export default function Live() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [authorizedUrls, setAuthorizedUrls] = useState({});
  const [error, setError] = useState("");
  const [checkingCode, setCheckingCode] = useState(false);
  useSeoMetaTags({
    title: "Live Coverage | Wise Media Production",
    description: "Watch live wedding, party, and concert coverage from Wise Media Production, with private streams and replay access.",
    keywords: "live wedding stream, event livestream, concert replay, Wise Media Production",
    url: "https://wisemediaproduction.com/live",
    type: "website",
  });

  const events = useMemo(() => liveEvents
    .filter(event => filter === "All" || event.status === filter.toLowerCase())
    .sort((a, b) => new Date(a.eventDate || 0) - new Date(b.eventDate || 0)), [filter]);

  const unlockPrivateEvent = async (event) => {
    setCheckingCode(true);
    setError("");
    try {
      const response = await fetch("/api/live-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventSlug: event.slug, accessCode: code }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to verify this event code.");
      setAuthorizedUrls(current => ({ ...current, [event.slug]: result }));
    } catch (requestError) {
      setError(requestError.message || "Unable to verify this event code.");
    } finally {
      setCheckingCode(false);
    }
  };

  return <main className="min-h-screen bg-[#0d1a0f] px-6 pb-24 pt-14 sm:px-10 sm:pt-20 lg:px-16">
    <div className="mx-auto max-w-[1440px]">
      <header className="max-w-3xl"><span className="inline-flex items-center gap-2 rounded-full border border-[#d4392a]/35 bg-[#d4392a]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]"><Radio className="size-3.5" /> Wise Media Live</span><h1 className="mt-5 font-playfair text-5xl leading-tight text-[#e8dcc8] sm:text-6xl">Every moment,<br className="hidden sm:block" /> as it happens.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-[#e8dcc8]/65">Join weddings, parties, and concerts from wherever you are. Watch a live stream, find an upcoming event, or catch up with a replay.</p></header>
      <div className="mt-9 flex gap-2 overflow-x-auto pb-2" aria-label="Filter events by status">{FILTERS.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition ${filter === item ? "border-[#d4392a] bg-[#d4392a] text-white" : "border-[#e8dcc8]/15 text-[#e8dcc8]/65 hover:border-[#e8dcc8]/40 hover:text-[#e8dcc8]"}`}>{item}</button>)}</div>
      {events.length === 0 ? <section className="mt-8 rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b] px-6 py-14 text-center sm:px-10"><div className="mx-auto grid size-12 place-items-center rounded-full bg-[#d4392a]/10 text-[#d4392a]"><Video className="size-5" /></div><h2 className="mt-5 font-playfair text-2xl text-[#e8dcc8]">No {filter === "All" ? "live events" : filter.toLowerCase() + " events"} just yet</h2><p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#e8dcc8]/60">Check back soon for weddings, parties, and concerts. Planning a private stream? Tell us about your event.</p><Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-5 py-3 text-sm font-semibold text-white">Plan your live coverage <ArrowRight className="size-4" /></Link></section> : <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{events.map(event => {
        const privateUrls = authorizedUrls[event.slug];
        const streamUrl = event.requiresCode ? privateUrls?.streamUrl : event.status === "replay" ? event.replayUrl || event.streamUrl : event.streamUrl;
        const replayUrl = event.requiresCode ? privateUrls?.replayUrl : event.replayUrl;
        const poster = event.poster || "";
        const replayFallback = getSafeExternalUrl(replayUrl) || getSafeExternalUrl(event.replayUrl);
        const selectedEvent = selected === event.slug;
        return <article key={event.slug} className="overflow-hidden rounded-2xl border border-[#e8dcc8]/10 bg-[#0a140b]">
          {selectedEvent && !event.requiresCode && streamUrl ? <div className="p-3"><StreamPlayer url={streamUrl} poster={poster} title={event.title} replayUrl={replayFallback} /></div> : <div className="relative aspect-[16/10] overflow-hidden bg-[#0d1a0f]">{poster && <img src={poster} alt={event.title} loading="lazy" className="size-full object-cover" />}<div className="absolute inset-0 bg-gradient-to-t from-[#0d1a0f]/80 to-transparent" /><span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold text-white ${event.status === "live" ? "bg-[#d4392a]" : "bg-[#0d1a0f]/80"}`}>{event.status === "live" && <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-white" />}{STATUS_LABELS[event.status]}</span>{event.requiresCode && <span className="absolute right-4 top-4 rounded-full bg-[#0d1a0f]/80 p-2 text-[#e8dcc8]" aria-label="Private stream"><LockKeyhole className="size-4" /></span>}{event.status === "replay" && <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 text-sm font-semibold text-[#e8dcc8]"><CirclePlay className="size-5" />Replay available</span>}</div>}
          <div className="p-5"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4392a]">{event.eventType}</p><h2 className="mt-1 font-playfair text-xl text-[#e8dcc8]">{event.title}</h2></div>{event.location && <span className="shrink-0 text-xs text-[#e8dcc8]/55">{event.location}</span>}</div>{event.description && <p className="mt-3 text-sm leading-6 text-[#e8dcc8]/60">{event.description}</p>}<p className="mt-4 flex items-center gap-2 text-xs text-[#e8dcc8]/55"><CalendarDays className="size-4" />{dateLabel(event.eventDate)}</p>
            {event.requiresCode ? <div className="mt-5 border-t border-[#e8dcc8]/10 pt-4">{privateUrls?.streamUrl || privateUrls?.replayUrl ? <div className="flex flex-col gap-3">{event.status === "live" && privateUrls.streamUrl && <StreamPlayer url={privateUrls.streamUrl} poster={poster} title={event.title} replayUrl={privateUrls.replayUrl} />}{event.status === "replay" && <StreamPlayer url={privateUrls.replayUrl || privateUrls.streamUrl} poster={poster} title={event.title} replayUrl={privateUrls.replayUrl} />}{event.status === "upcoming" && <p className="text-sm text-[#e8dcc8]/55">Your stream unlocks when the event goes live.</p>}{event.status === "live" && !privateUrls.streamUrl && privateUrls.replayUrl && <a href={privateUrls.replayUrl} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8dcc8]/20 px-4 py-2 text-sm text-[#e8dcc8]">Watch replay <ArrowRight className="size-4" /></a>}</div> : <form onSubmit={e => { e.preventDefault(); unlockPrivateEvent(event); }} className="flex flex-col gap-3"><label htmlFor={`event-code-${event.slug}`} className="text-sm font-semibold text-[#e8dcc8]">Private stream access</label><div className="flex flex-col gap-2 sm:flex-row"><input id={`event-code-${event.slug}`} autoComplete="one-time-code" value={selectedEvent ? code : ""} onFocus={() => { if (selected !== event.slug) { setSelected(event.slug); setCode(""); setError(""); } }} onChange={e => setCode(e.target.value)} placeholder="Enter event code" minLength={8} maxLength={128} required className="min-w-0 flex-1 rounded-full border border-[#e8dcc8]/15 bg-[#0d1a0f] px-4 py-2.5 text-sm text-[#e8dcc8] outline-none placeholder:text-[#e8dcc8]/35 focus:border-[#d4392a]" /><button type="submit" disabled={checkingCode} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#d4392a] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{checkingCode ? "Checking…" : "Unlock stream"}<LockKeyhole className="size-4" /></button></div>{selectedEvent && error && <p role="alert" className="text-sm text-red-300">{error}</p>}</form>}</div> : <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e8dcc8]/10 pt-4">{event.status === "upcoming" ? <span className="text-sm text-[#e8dcc8]/55">Stream opens at event time</span> : streamUrl ? <button type="button" onClick={() => setSelected(selectedEvent ? null : event.slug)} className="inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-4 py-2.5 text-sm font-semibold text-white">{selectedEvent ? "Close player" : event.status === "replay" ? "Watch replay" : "Watch live"}<ArrowRight className="size-4" /></button> : replayFallback ? <a href={replayFallback} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-4 py-2.5 text-sm font-semibold text-white">Watch replay <ArrowRight className="size-4" /></a> : <span className="text-sm text-[#e8dcc8]/55">Stream link coming soon</span>}<span className="text-xs text-[#e8dcc8]/40">Wise Media</span></div>}
          </div>
        </article>;
      })}</div>}
    </div>
  </main>;
}
