import { ImageResponse } from "next/og";
import { flameSrc } from "@/lib/images";

// Image metadata
export const alt = "Sales Coach for Startups";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Force static generation at build time
export const dynamic = "force-static";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0C0C0C",
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(249,115,22,0.10) 0%, transparent 65%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Flame mark */}
        <img
          src={flameSrc}
          width="120"
          height="156"
          alt=""
          style={{ marginBottom: 48 }}
        />

        {/* Headline — line 1 */}
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#EBEBEB",
            lineHeight: 1.05,
            textAlign: "center",
            display: "flex",
          }}
        >
          You can build anything.
        </div>

        {/* Headline — line 2 in flame orange */}
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#F97316",
            lineHeight: 1.05,
            textAlign: "center",
            marginTop: 12,
            display: "flex",
          }}
        >
          Selling is the wall.
        </div>

        {/* Subhead */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 400,
            color: "#B0B0B0",
            marginTop: 48,
            display: "flex",
          }}
        >
          Sales coaching for technical founders.
        </div>

        {/* Domain at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 48,
            fontSize: 22,
            fontWeight: 500,
            color: "#6B6B6B",
            letterSpacing: "0.02em",
            display: "flex",
          }}
        >
          salescoachforstartups.com
        </div>
      </div>
    ),
    size
  );
}
