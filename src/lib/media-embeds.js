const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtube-nocookie.com"]);
const VIMEO_HOSTS = new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]);

function parseHttpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

export function getStreamSource(value) {
  const url = parseHttpsUrl(value);
  if (!url) return null;
  const host = url.hostname.toLowerCase();

  if (YOUTUBE_HOSTS.has(host)) {
    const id = host === "youtu.be"
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.pathname.match(/\/(?:embed|live|shorts)\/([\w-]+)/)?.[1] || url.searchParams.get("v");
    if (!id || !/^[\w-]{6,20}$/.test(id)) return null;
    return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
  }

  if (VIMEO_HOSTS.has(host)) {
    const id = url.pathname.match(/(?:video\/)?(\d{6,})/)?.[1];
    if (!id) return null;
    return { kind: "iframe", src: `https://player.vimeo.com/video/${id}` };
  }

  if (url.pathname.toLowerCase().endsWith(".m3u8")) {
    return { kind: "hls", src: url.href };
  }
  return null;
}

export function getTikTokEmbedSource(value) {
  const url = parseHttpsUrl(value);
  if (!url || !["tiktok.com", "www.tiktok.com"].includes(url.hostname.toLowerCase())) return null;
  const id = url.pathname.match(/\/video\/(\d{8,})/)?.[1];
  return id ? `https://www.tiktok.com/embed/v2/${id}` : null;
}

export function getSafeExternalUrl(value) {
  const url = parseHttpsUrl(value);
  return url?.href || null;
}
