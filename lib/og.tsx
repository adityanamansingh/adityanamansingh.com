import { ImageResponse } from "next/og";

// Shared 1200x630 share card for /work, /experience and each case study (the home page keeps app/opengraph-image.tsx).
// OG images can't read CSS variables, so the dark-theme token values are written out here.
export const ogSize = { width: 1200, height: 630 };

export function ogCard({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(150deg, #3a1d17 0%, #14161b 55%)", color: "#f7f6f6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#a03318" /><path d="M11.5 30 20 10l8.5 20" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /><rect x="15.4" y="23.6" width="9.2" height="3.2" rx="1" fill="#ffb324" /></svg>
          <div style={{ display: "flex", fontSize: 26, color: "#a8a9b0" }}>Aditya Naman Singh</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, color: "#ff9a7a", textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: title.length > 22 ? 76 : 104, fontWeight: 700, lineHeight: 1, letterSpacing: -3, marginTop: 18 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 32, lineHeight: 1.35, marginTop: 26, color: "#a8a9b0", maxWidth: 980 }}>{sub.length > 140 ? sub.slice(0, 137) + "…" : sub}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
