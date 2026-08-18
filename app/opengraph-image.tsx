import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Rendered at build time. Satori (behind ImageResponse) supports a subset of
// CSS — flexbox only, every multi-child node needs an explicit display:flex.
// The mark is inlined as a data URI because Satori can't resolve site-relative
// image paths at build time.
//
// Colors below are HARDCODED MIRRORS of the dark-* tokens in globals.css —
// Satori can't read CSS custom properties, so they can't be referenced. They
// currently match exactly:
//   #111111 dark-bg · #f2f3f4 dark-ink · #aeb3b9 dark-ink-2 · #7aaad8 dark-accent
// If those tokens change, change them here too or the share card drifts from
// the site.
export default async function OpengraphImage() {
  const markSvg = readFileSync(
    join(process.cwd(), "public", "logo", "atg-mark-inverted.svg"),
    "utf8"
  );
  const markDataUri = `data:image/svg+xml;base64,${Buffer.from(markSvg).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111111",
          padding: "68px 80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markDataUri} width={132} height={132} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              letterSpacing: 5,
              color: "#f2f3f4",
              fontWeight: 600,
            }}
          >
            ANDREAS TECHNOLOGY GROUP
          </div>

          <div
            style={{
              display: "flex",
              width: 72,
              height: 3,
              backgroundColor: "#7aaad8",
              marginTop: 24,
              marginBottom: 24,
            }}
          />

          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.1,
              color: "#ffffff",
              fontWeight: 700,
              letterSpacing: -1.5,
              maxWidth: 940,
            }}
          >
            {site.tagline}.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "#aeb3b9",
              marginTop: 22,
              maxWidth: 900,
            }}
          >
            Warehousing · Distribution · Fulfillment · Logistics · Light Manufacturing
          </div>
        </div>
      </div>
    ),
    size
  );
}
