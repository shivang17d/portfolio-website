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
  const [avatarBuffer, bricolageFont, spaceGroteskFont] = await Promise.all([
    readFile(path.join(process.cwd(), "src", "assets", "og-avatar.png")),
    readFile(
      path.join(
        process.cwd(),
        "src",
        "assets",
        "fonts",
        "BricolageGrotesque-ExtraBold.ttf"
      )
    ),
    readFile(
      path.join(
        process.cwd(),
        "src",
        "assets",
        "fonts",
        "SpaceGrotesk-Regular.ttf"
      )
    ),
  ]);

  const avatarDataUri = `data:image/png;base64,${avatarBuffer.toString("base64")}`;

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
            "radial-gradient(rgba(0, 0, 0, 0.11) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
          padding: "36px 76px",
        }}
      >
        {/* Exact Hero Profile Card matching live website */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 960,
            height: 536,
            borderRadius: 48,
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            border: "1.5px solid rgba(0, 0, 0, 0.1)",
            boxShadow: "0 24px 60px -20px rgba(0, 0, 0, 0.16)",
            padding: "28px 56px 40px",
            textAlign: "center",
          }}
        >
          {/* Exact 200x186 guitar-pick blob profile photo with neutral drop shadow */}
          <img
            src={avatarDataUri}
            alt={linksJson.profile.name}
            width={284}
            height={267}
            style={{
              width: 284,
              height: 267,
              marginBottom: 8,
            }}
          />

          {/* Bold 3D Hero Name in Bricolage Grotesque 800 */}
          <div
            style={{
              fontFamily: "Bricolage Grotesque",
              fontSize: 78,
              fontWeight: 800,
              color: "#1b1b20",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              textShadow:
                "0 2px 0 rgba(0,0,0,0.22), 0 4px 0 rgba(0,0,0,0.16), 0 6px 0 rgba(0,0,0,0.1), 0 14px 26px rgba(0,0,0,0.18)",
            }}
          >
            {linksJson.profile.name}
          </div>

          {/* Bio in Space Grotesk 400 */}
          <div
            style={{
              fontFamily: "Space Grotesk",
              marginTop: 22,
              fontSize: 28,
              fontWeight: 400,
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
      fonts: [
        {
          name: "Bricolage Grotesque",
          data: bricolageFont,
          weight: 800,
          style: "normal",
        },
        {
          name: "Space Grotesk",
          data: spaceGroteskFont,
          weight: 400,
          style: "normal",
        },
      ],
    }
  );
}
