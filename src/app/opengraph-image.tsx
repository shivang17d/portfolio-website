import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import linksJson from "../../public/data/links.json";

export const alt = linksJson.profile.name;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const avatarBuffer = await readFile(
    path.join(process.cwd(), "public", "profile.jpg")
  );
  const avatarDataUri = `data:image/jpeg;base64,${avatarBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f6f6f6",
          backgroundImage:
            "radial-gradient(rgba(0, 0, 0, 0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          padding: "44px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Centered Hero Profile Card Only */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 860,
            height: 510,
            borderRadius: 44,
            backgroundColor: "rgba(255, 255, 255, 0.96)",
            border: "1.5px solid rgba(0, 0, 0, 0.1)",
            boxShadow: "0 26px 60px -20px rgba(0, 0, 0, 0.16)",
            padding: "44px 56px",
            textAlign: "center",
          }}
        >
          {/* Organic rounded blob profile photo */}
          <div
            style={{
              width: 214,
              height: 200,
              borderRadius: "52% 48% 50% 50% / 38% 38% 62% 62%",
              overflow: "hidden",
              display: "flex",
              boxShadow: "0 20px 38px rgba(104, 87, 235, 0.34)",
              marginBottom: 28,
              backgroundColor: "#6857EB",
            }}
          >
            <img
              src={avatarDataUri}
              alt={linksJson.profile.name}
              width={214}
              height={214}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "bottom",
              }}
            />
          </div>

          {/* Bold 3D Hero Name */}
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: "#18181b",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              textShadow:
                "0 2px 0 rgba(0,0,0,0.18), 0 4px 0 rgba(0,0,0,0.12), 0 14px 26px rgba(0,0,0,0.16)",
            }}
          >
            {linksJson.profile.name}
          </div>

          {/* Bio */}
          <div
            style={{
              marginTop: 18,
              fontSize: 27,
              color: "#52525b",
              lineHeight: 1.4,
            }}
          >
            {linksJson.profile.bio}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
