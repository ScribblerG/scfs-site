import { ImageResponse } from "next/og";
import { flameSrc } from "@/lib/images";

export const alt = "XScribe AI — X is a black box. I built a light.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Load a single weight of a Google Font as an ArrayBuffer.
// We use the Google Fonts CSS API with a `text` param so the returned
// font file only contains the glyphs we actually render — keeps it small.
async function loadGoogleFont(
  family: string,
  weight: number,
  text: string,
): Promise<ArrayBuffer> {
  const familyParam = family.replace(/ /g, "+");
  const cssUrl = `https://fonts.googleapis.com/css2?family=${familyParam}:wght@${weight}&text=${encodeURIComponent(
    text,
  )}`;

  // The User-Agent matters: Google serves different formats based on it.
  // Satori only supports TTF/OTF/WOFF — NOT WOFF2 — so we send an IE 11 UA,
  // which predates WOFF2 support and forces Google to return TTF.
  const cssRes = await fetch(cssUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 6.1; WOW64; Trident/7.0; AS; rv:11.0) like Gecko",
    },
  });
  if (!cssRes.ok) {
    throw new Error(
      `Failed to fetch Google Fonts CSS for ${family} ${weight}: ${cssRes.status}`,
    );
  }
  const css = await cssRes.text();

  // Match the TTF/OTF URL specifically. Format string will be "truetype" or "opentype".
  const fontUrlMatch = css.match(
    /src:\s*url\((https:\/\/[^)]+)\)\s*format\(['"](truetype|opentype)['"]\)/,
  );
  if (!fontUrlMatch) {
    throw new Error(
      `Could not parse TTF/OTF font URL for ${family} ${weight}. Got CSS: ${css.slice(0, 200)}`,
    );
  }

  const fontRes = await fetch(fontUrlMatch[1]);
  if (!fontRes.ok) {
    throw new Error(
      `Failed to fetch font file for ${family} ${weight}: ${fontRes.status}`,
    );
  }
  return fontRes.arrayBuffer();
}

export default async function Image() {
  const title = "X is a black box.";
  const subtitle =
    "XScribe AI shows you exactly how X measures your authority.";
  const eyebrow = "XSCRIBE AI";

  // Pre-load every weight we need, in parallel.
  const [outfitBold, outfitSemibold, dmSansRegular] = await Promise.all([
    loadGoogleFont("Outfit", 700, title),
    loadGoogleFont("Outfit", 600, eyebrow),
    loadGoogleFont("DM Sans", 400, subtitle),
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
            "radial-gradient(ellipse 55% 45% at 50% 38%, rgba(249,115,22,0.12) 0%, #0C0C0C 65%)",
          color: "#EBEBEB",
          padding: "64px",
          // Fallback family for any text not explicitly styled.
          fontFamily: "DM Sans",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={flameSrc}
          alt=""
          width={220}
          height={295}
          style={{ marginBottom: 44 }}
        />
        <div
          style={{
            fontSize: 80,
            fontFamily: "Outfit",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            marginBottom: 24,
            color: "#EBEBEB",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 30,
            fontFamily: "DM Sans",
            fontWeight: 400,
            color: "#B0B0B0",
            textAlign: "center",
            maxWidth: 860,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 18,
            fontFamily: "Outfit",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#F97316",
          }}
        >
          {eyebrow}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: outfitBold, weight: 700, style: "normal" },
        { name: "Outfit", data: outfitSemibold, weight: 600, style: "normal" },
        { name: "DM Sans", data: dmSansRegular, weight: 400, style: "normal" },
      ],
    },
  );
}
