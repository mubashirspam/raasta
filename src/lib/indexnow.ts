// IndexNow: tells Bing, Yandex, Seznam, Naver etc. that a URL changed, so it
// is re-crawled within minutes instead of days. Bing's index also feeds
// ChatGPT search and Copilot, so this speeds up AI visibility too.
// The key is public by design: it must be served at /<key>.txt.

import { SITE_URL } from "./site";

export const INDEXNOW_KEY = "a792c0f1b12583fe28d136b785ede5b8";

export async function submitToIndexNow(paths: string[]) {
  // Only ping from the live site, never from previews or local dev.
  if (process.env.VERCEL_ENV !== "production") return { skipped: true };

  const urlList = Array.from(
    new Set(
      paths
        .filter((p) => p.startsWith("/") && !p.endsWith(".xml"))
        .map((p) => `${SITE_URL}${p === "/" ? "" : p}`),
    ),
  ).slice(0, 10000);
  if (!urlList.length) return { skipped: true };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    return { status: res.status, count: urlList.length };
  } catch (error) {
    console.error("IndexNow ping failed:", error);
    return { error: true };
  }
}
