import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

const visibility = z.enum(["draft", "published"]).default("draft");

export default defineConfig({
  collections: {
    "live-events": defineCollection({
      label: "Live coverage",
      schema: z.object({
        title: z.string().min(1),
        visibility,
        eventType: z.enum(["Wedding", "Party", "Concert"]),
        status: z.enum(["live", "upcoming", "replay"]),
        eventDate: fields.datetime().optional(),
        location: z.string().optional(),
        description: fields.textarea().optional(),
        poster: fields.image().optional(),
        streamUrl: fields.url().optional(),
        replayUrl: fields.url().optional(),
        requiresCode: z.boolean().default(false),
      }),
    }),
    reels: defineCollection({
      label: "TikTok and Reels",
      schema: z.object({
        title: z.string().min(1),
        visibility,
        platform: z.enum(["TikTok", "Instagram Reels"]),
        category: z.enum(["Weddings", "Events", "Music", "Portraits", "Behind the Scenes"]),
        postUrl: fields.url(),
        poster: fields.image(),
        description: fields.textarea().optional(),
      }),
    }),
    "quote-rates": defineCollection({
      label: "Quote estimator rates",
      schema: z.object({
        visibility,
        eventType: z.enum(["Wedding", "Party", "Concert"]),
        currency: z.enum(["KES"]).default("KES"),
        packages: z.array(z.object({
          key: z.string().min(1),
          label: z.string().min(1),
          rate: z.number().min(0).optional(),
        })).default([]),
        addOns: z.array(z.object({
          key: z.string().min(1),
          label: z.string().min(1),
          rate: z.number().min(0).optional(),
        })).default([]),
      }),
    }),
    faqs: defineCollection({
      label: "FAQs",
      schema: z.object({
        question: z.string().min(1),
        answer: fields.textarea(),
        visibility,
        order: z.number().default(0),
      }),
      titleField: "question",
    }),
  },
});
