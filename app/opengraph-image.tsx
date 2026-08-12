import { ImageResponse } from "next/og";

export const alt = "Pixelheads - digital products that make the complicated feel simple";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "62px 72px",
        color: "#f7f4f0",
        background: "radial-gradient(circle at 79% 42%, #34343f 0%, #17171d 23%, #0c0c0f 58%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700, color: "#e7d7ce" }}>
        pixelheads
        <span style={{ width: 8, height: 8, marginLeft: 3, marginTop: -22, background: "#e7d7ce" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 850 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22, color: "#aaa8b0", fontSize: 15, textTransform: "uppercase", letterSpacing: 2 }}>
          <span style={{ width: 8, height: 8, background: "#e7d7ce" }} />
          Independent digital product studio
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 0.98, fontWeight: 600 }}>
          Digital products that make the complicated feel simple.
        </div>
      </div>
    </div>,
    size,
  );
}
