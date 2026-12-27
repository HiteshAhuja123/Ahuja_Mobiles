import type { MetadataRoute } from "next";
import { business } from "@/config/business";

/**
 * Search/answer crawlers are always allowed so the site can be found.
 * Model-training crawlers are controlled separately by
 * `business.allowAiTrainingCrawlers` (src/config/business.ts).
 */
const searchBots = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot", // ChatGPT Search index
  "ChatGPT-User", // user-triggered ChatGPT browsing
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "DuckDuckBot",
  "Applebot",
];

const trainingBots = [
  "GPTBot", // OpenAI model training
  "Google-Extended", // Gemini training / grounding control
  "ClaudeBot",
  "CCBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...searchBots.map((userAgent) => ({ userAgent, allow: "/" })),
      ...trainingBots.map((userAgent) =>
        business.allowAiTrainingCrawlers ? { userAgent, allow: "/" } : { userAgent, disallow: "/" },
      ),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${business.siteUrl}/sitemap.xml`,
    host: business.siteUrl,
  };
}
