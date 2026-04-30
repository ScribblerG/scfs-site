import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { flameSrc } from "@/lib/images";
import { SITE, HERO } from "@/data/content";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fontsDir = join(process.cwd(), "public", "fonts");
  const [outfitSemiBold, dmSansRegular] = await Promise.all([
    readFile(join(fontsDir, "Outfit-SemiBold.ttf")),
    readFile(join(fontsDir, "DMSans-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse 55% 45% at 50% 38%, rgba(249,115,22,0.10) 0%, #0C0C0C 65%)",
          color: "#EBEBEB",
          padding: "60px 64px",
          fontFamily: "DM Sans",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={flameSrc}
          alt=""
          width={150}
          height={201}
          style={{ marginBottom: 28 }}
        />

        {/* Headline line 1 — light gray */}
        <div
          style={{
            fontSize: 70,
            fontFamily: "Outfit",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: "#EBEBEB",
          }}
        >
          {HERO.headlineLine1}
        </div>

        {/* Headline line 2 — flame gradient (matches .flame-text on the site) */}
        <div
          style={{
            fontSize: 70,
            fontFamily: "Outfit",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: 24,
            backgroundImage:
              "linear-gradient(180deg, #FDE047 0%, #F97316 55%, #DC2626 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
        >
          {HERO.headlineLine2}
        </div>

        {/* Subhead */}
        <div
          style={{
            fontSize: 28,
            fontFamily: "DM Sans",
            fontWeight: 400,
            color: "#B0B0B0",
            textAlign: "center",
            maxWidth: 860,
            lineHeight: 1.4,
          }}
        >
          {HERO.subhead}
        </div>

        {/* Eyebrow */}
        <div
          style={{
            marginTop: 44,
            fontSize: 18,
            fontFamily: "Outfit",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#F97316",
          }}
        >
          {SITE.name}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfitSemiBold, weight: 600, style: "normal" },
        { name: "DM Sans", data: dmSansRegular, weight: 400, style: "normal" },
      ],
    },
  );
}
