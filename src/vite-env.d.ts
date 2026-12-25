/// <reference types="vite/client" />

declare module "virtual:wisemedia-content" {
  export const liveEvents: Array<{
    slug: string;
    title: string;
    visibility: "draft" | "published";
    eventType: "Wedding" | "Party" | "Concert";
    status: "live" | "upcoming" | "replay";
    eventDate?: string;
    location?: string;
    description?: string;
    poster?: string;
    streamUrl?: string;
    replayUrl?: string;
    requiresCode: boolean;
  }>;
  export const reels: Array<{
    slug: string;
    title: string;
    visibility: "draft" | "published";
    platform: "TikTok" | "Instagram Reels";
    category: string;
    postUrl: string;
    poster: string;
    description?: string;
  }>;
  export const faqs: Array<{
    slug: string;
    question: string;
    answer: string;
    visibility: "draft" | "published";
    order: number;
  }>;
  export const quoteRates: Array<{
    slug: string;
    visibility: "draft" | "published";
    eventType: "Wedding" | "Party" | "Concert";
    currency: "KES";
    packages: Array<{ key: string; label: string; rate?: number }>;
    addOns: Array<{ key: string; label: string; rate?: number }>;
  }>;
}
