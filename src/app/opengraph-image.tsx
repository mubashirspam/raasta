import { ImageResponse } from "next/og";

// Default 1200×630 social share image (WhatsApp, LinkedIn, Facebook, X).
// Pages with their own image (e.g. property pages) override it.
export const alt = "Raasta Realty, RERA-licensed Dubai real estate consultancy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
          background:
            "linear-gradient(135deg, #0f172a 0%, #0f3d3a 55%, #10b981 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, opacity: 0.85 }}>
          RAASTA REALTY
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
            Real Estate With Purpose
          </div>
          <div style={{ fontSize: 34, marginTop: 24, opacity: 0.9 }}>
            Off-plan & ready property in Dubai · Golden Visa · NRI investors
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.85 }}>
          <span>RERA ORN 49429</span>
          <span>6% of our commission goes to charity</span>
          <span>raastarealty.com</span>
        </div>
      </div>
    ),
    size
  );
}
