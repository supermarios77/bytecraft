import { ImageResponse } from "next/og";

export const alt = "bytecraft, a small lab for software and machine learning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "#4338e0",
          color: "#f5f8ff",
        }}
      >
        <div style={{ fontSize: 190, letterSpacing: -8 }}>bytecraft</div>
        <div style={{ fontSize: 40 }}>A small lab for software and machine learning.</div>
      </div>
    ),
    size,
  );
}
