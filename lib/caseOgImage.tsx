import { ImageResponse } from "next/og";
import { profile, work } from "@/data/profile";

// Preview card for a work page when its link is shared: whose work, what it is, its headline number and
// where it was done. Same ground, ink and accent as the site; the number is the one on the overview card.
export const ogSize = { width: 1200, height: 630 };

export function caseOgImage(href: string) {
  const w = work.find((c) => c.href === href)!;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          background: "#0a0d14",
          color: "#e9edf3",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#9aa3b2" }}>
          {profile.name} · {profile.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, letterSpacing: -2, lineHeight: 1.1 }}>{w.title}</div>
          <div style={{ fontSize: 56, letterSpacing: -1, marginTop: 40, color: "#5a9bfc" }}>{w.figure.value}</div>
          <div style={{ fontSize: 28, color: "#9aa3b2", marginTop: 12, lineHeight: 1.35, maxWidth: 900 }}>
            {w.figure.label}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9aa3b2" }}>{w.context}</div>
      </div>
    ),
    ogSize
  );
}

export function caseOgAlt(href: string) {
  const w = work.find((c) => c.href === href)!;
  return `${w.title}: ${w.figure.value}, ${w.figure.label}`;
}
