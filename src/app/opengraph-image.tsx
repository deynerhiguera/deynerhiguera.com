import { ImageResponse } from "next/og";

export const alt = "Deyner Higuera";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#ffffff",
          color: "#111111",
          borderBottom: "40px solid #1f3fb5",
        }}
      >
        <div style={{ display: "flex", borderTop: "14px solid #111111", paddingTop: 24 }}>
          <div style={{ fontSize: 34, color: "#1f3fb5" }}>Technical Leader · Full-Stack Engineer</div>
        </div>
        <div style={{ display: "flex", fontSize: 150, lineHeight: 1 }}>DEYNER HIGUERA</div>
        <div style={{ display: "flex", fontSize: 40 }}>Focus today. Build tomorrow. All in.</div>
      </div>
    ),
    size,
  );
}
