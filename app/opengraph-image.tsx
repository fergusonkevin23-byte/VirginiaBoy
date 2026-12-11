import { ImageResponse } from "next/og";

export const alt = "VirginiaBoy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#f6f5f2",
          color: "#1a1917",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: "0.18em" }}>CLOTHING</div>
        <div style={{ fontSize: 92, marginTop: 12 }}>VirginiaBoy</div>
      </div>
    ),
    size,
  );
}
