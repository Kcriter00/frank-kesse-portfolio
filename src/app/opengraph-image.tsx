import { ImageResponse } from "next/og";

export const alt = "Frank Kesse Ampadu, Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#090b0a", color: "#f2f4ef" }}>
        <div style={{ fontSize: 32, color: "#c4f36b" }}>Software developer · Ghana</div>
        <div style={{ fontSize: 76, marginTop: 28 }}>Frank Kesse Ampadu</div>
        <div style={{ fontSize: 36, marginTop: 28, color: "#a8b3ab" }}>Web and mobile products for everyday problems</div>
      </div>
    ),
    size
  );
}
