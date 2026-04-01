import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #fbf8f2 0%, #efe4d6 100%)",
          color: "#201812",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 36,
            borderRadius: 36,
            border: "2px solid rgba(32,24,18,0.08)",
            background: "rgba(255,255,255,0.82)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 82,
            top: 84,
            width: 140,
            height: 140,
            borderRadius: 999,
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            background: "rgba(183,138,57,0.14)",
            border: "2px solid rgba(183,138,57,0.25)",
            fontSize: 46,
            color: "#b78a39",
            fontWeight: 700,
          }}
        >
          DW
        </div>
        <div
          style={{
            position: "absolute",
            left: 82,
            right: 82,
            top: 264,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", color: "#b78a39" }}>
            Premium Furniture Manufacturing in Bahrain
          </div>
          <div style={{ fontSize: 78, lineHeight: 1.02, fontWeight: 700 }}>
            Dar Wood Design W.L.L.
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.4, color: "#6f6257", maxWidth: 900 }}>
            Custom doors, luxury kitchens, wardrobes, architectural joinery, and bespoke furniture crafted for refined spaces.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
