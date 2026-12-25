import { timingSafeEqual } from "node:crypto";
import { createCms } from "v0-cms";
import cmsConfig from "../v0-cms.config.js";

const cms = createCms({ config: cmsConfig, dir: new URL("../.v0-cms", import.meta.url).pathname });
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_BODY_BYTES = 2_048;

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (typeof res.status === "function") return res.status(status).json(payload);
  res.end(JSON.stringify(payload));
}

async function readRequestBody(req) {
  if (req.body && typeof req.body === "object") {
    if (Buffer.byteLength(JSON.stringify(req.body)) > MAX_BODY_BYTES) throw new Error("Request body too large");
    return req.body;
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error("Request body too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function matchesSecret(expected, provided) {
  const expectedBytes = Buffer.from(expected);
  const providedBytes = Buffer.from(provided);
  return expectedBytes.length > 0 && expectedBytes.length === providedBytes.length && timingSafeEqual(expectedBytes, providedBytes);
}

export default async function liveAccess(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Method not allowed." });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return send(res, 403, { error: "Access denied." });
    } catch {
      return send(res, 403, { error: "Access denied." });
    }
  }

  let body;
  try {
    body = await readRequestBody(req);
  } catch {
    return send(res, 400, { error: "Invalid request." });
  }

  const eventSlug = typeof body?.eventSlug === "string" ? body.eventSlug : "";
  const accessCode = typeof body?.accessCode === "string" ? body.accessCode.trim() : "";
  if (!SLUG_PATTERN.test(eventSlug) || accessCode.length < 8 || accessCode.length > 128) {
    return send(res, 400, { error: "Enter a valid event code." });
  }

  try {
    const event = await cms.getEntry("live-events", eventSlug);
    if (!event || event.data.visibility !== "published" || !event.data.requiresCode) {
      return send(res, 404, { error: "This private stream is unavailable." });
    }
  } catch {
    return send(res, 503, { error: "Private stream access is temporarily unavailable." });
  }

  const prefix = `LIVE_${eventSlug.replaceAll("-", "_").toUpperCase()}`;
  const expectedCode = process.env[`${prefix}_ACCESS_CODE`] || "";
  const streamUrl = process.env[`${prefix}_STREAM_URL`] || "";
  const replayUrl = process.env[`${prefix}_REPLAY_URL`] || "";
  if (!expectedCode) {
    return send(res, 503, { error: "Private access for this event hasn’t been configured yet." });
  }
  if (!matchesSecret(expectedCode, accessCode)) {
    return send(res, 401, { error: "That event code didn’t match. Please try again." });
  }

  const safeUrl = (value) => {
    try {
      const parsed = new URL(value);
      const host = parsed.hostname.toLowerCase();
      const isYouTube = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtube-nocookie.com"].includes(host);
      const isVimeo = ["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host);
      const isHls = parsed.pathname.toLowerCase().endsWith(".m3u8");
      return parsed.protocol === "https:" && !parsed.username && !parsed.password && (isYouTube || isVimeo || isHls) ? parsed.href : "";
    } catch {
      return "";
    }
  };
  const safeStreamUrl = safeUrl(streamUrl);
  const safeReplayUrl = safeUrl(replayUrl);
  if (!safeStreamUrl && !safeReplayUrl) {
    return send(res, 503, { error: "The private stream hasn’t been configured yet." });
  }

  return send(res, 200, { streamUrl: safeStreamUrl, replayUrl: safeReplayUrl });
}
