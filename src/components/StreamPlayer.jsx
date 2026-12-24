import { useEffect, useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { getSafeExternalUrl, getStreamSource } from "@/lib/media-embeds";

export default function StreamPlayer({ url, poster, title, replayUrl }) {
  const videoRef = useRef(null);
  const source = getStreamSource(url);
  const [playbackError, setPlaybackError] = useState(false);
  const safeReplay = getSafeExternalUrl(replayUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || source?.kind !== "hls") return undefined;
    let cancelled = false;
    let hls;
    setPlaybackError(false);
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source.src;
      return () => { video.removeAttribute("src"); video.load(); };
    }
    import("hls.js/light").then(({ default: Hls }) => {
      if (cancelled) return;
      if (!Hls.isSupported()) {
        setPlaybackError(true);
        return;
      }
      hls = new Hls({ enableWorker: true, lowLatencyMode: true });
      hls.loadSource(source.src);
      hls.attachMedia(video);
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) setPlaybackError(true);
      });
    }).catch(() => setPlaybackError(true));
    return () => {
      cancelled = true;
      hls?.destroy();
    };
  }, [source?.kind, source?.src]);

  if (!source || playbackError) {
    return <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-[#0a140b]">{poster && <img src={poster} alt="" className="absolute inset-0 size-full object-cover opacity-40" />}<div className="relative z-10 flex max-w-sm flex-col items-center px-5 text-center"><Play className="size-7 text-[#e8dcc8]/70" /><p className="mt-3 text-sm text-[#e8dcc8]">The stream isn&apos;t available in this player.</p>{safeReplay && <a href={safeReplay} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#d4392a] px-4 py-2 text-sm font-semibold text-white">Watch replay <ExternalLink className="size-4" /></a>}</div></div>;
  }

  if (source.kind === "hls") return <div className="aspect-video overflow-hidden rounded-2xl bg-black"><video ref={videoRef} controls playsInline poster={poster} className="size-full" aria-label={title} /></div>;

  return <div className="aspect-video overflow-hidden rounded-2xl bg-black"><iframe src={source.src} title={title} className="size-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>;
}
