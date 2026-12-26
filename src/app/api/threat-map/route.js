import { readFile } from "node:fs/promises";
import path from "node:path";

const REMOTE_THREAT_MAP_URL =
  "https://raw.githubusercontent.com/Kartikey-Pathak/BytesEncrypt_SITE/threat-map-data/public/threat-map.svg";

const SVG_HEADERS = {
  "Content-Type": "image/svg+xml; charset=utf-8",
  "Cache-Control": "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600",
};

/**
 * Serves the latest threat-map SVG from the dedicated `threat-map-data` branch
 * with a fallback to the bundled `public/threat-map.svg`.
 */
export async function GET() {
  try {
    const res = await fetch(REMOTE_THREAT_MAP_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const svg = await res.text();
      if (svg.includes("<svg")) {
        return new Response(svg, { status: 200, headers: SVG_HEADERS });
      }
    }
  } catch {
    // Fall back cleanly to the bundled static SVG on disk
  }

  try {
    const fallbackPath = path.join(process.cwd(), "public", "threat-map.svg");
    const fallbackSvg = await readFile(fallbackPath, "utf8");
    return new Response(fallbackSvg, { status: 200, headers: SVG_HEADERS });
  } catch (err) {
    console.error("Failed to serve threat map SVG:", err);
    return new Response("Threat map unavailable", { status: 404 });
  }
}
