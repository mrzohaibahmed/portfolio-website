import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgImageOptions {
  eyebrow?: string;
  title: string;
  /** Optional second line in the accent colour. */
  highlight?: string;
  subtitle?: string;
}

/** Shared 1200×630 social card in the site's minimal style (no gradients). */
export function renderOgImage({ eyebrow, title, highlight, subtitle }: OgImageOptions): ImageResponse {
  const titleSize = title.length + (highlight?.length ?? 0) > 48 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          color: "#1d1d1f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#0071e3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="56" height="56" viewBox="0 0 32 32">
              <path
                d="M10 10.5h12L10 21.5h12"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>{site.person.name}</span>
            <span style={{ fontSize: 22, color: "#6e6e73" }}>{eyebrow ?? site.person.role}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: titleSize,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.04,
          }}
        >
          <span>{title}</span>
          {highlight ? <span style={{ color: "#0071e3" }}>{highlight}</span> : null}
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#6e6e73", lineHeight: 1.35 }}>
          {subtitle ?? site.hero.subtext}
        </div>
      </div>
    ),
    ogSize,
  );
}
