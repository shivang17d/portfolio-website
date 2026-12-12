import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import linksJson from "../../public/data/links.json";

export const alt = `${linksJson.profile.name} — Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const CARD_PREVIEW_STYLES: Record<
  string,
  {
    border: string;
    bg: string;
    iconBg: string;
    badgeBg: string;
    badgeText: string;
  }
> = {
  instagram: {
    border: "rgba(238, 42, 123, 0.48)",
    bg: "linear-gradient(135deg, rgba(249,206,52,0.16), rgba(238,42,123,0.16), rgba(98,40,215,0.12))",
    iconBg: "linear-gradient(45deg, #f9ce34, #ee2a7b, #6228d7)",
    badgeBg: "rgba(238, 42, 123, 0.14)",
    badgeText: "#be185d",
  },
  youtube: {
    border: "rgba(255, 42, 85, 0.48)",
    bg: "linear-gradient(135deg, rgba(255,42,85,0.16), rgba(251,113,133,0.08), rgba(255,255,255,0.92))",
    iconBg: "linear-gradient(45deg, #dc2626, #ff2a55)",
    badgeBg: "rgba(255, 42, 85, 0.14)",
    badgeText: "#be123c",
  },
  x: {
    border: "rgba(24, 24, 27, 0.28)",
    bg: "linear-gradient(135deg, rgba(161,161,170,0.14), rgba(255,255,255,0.94))",
    iconBg: "linear-gradient(45deg, #18181b, #3f3f46)",
    badgeBg: "rgba(24, 24, 27, 0.1)",
    badgeText: "#27272a",
  },
  linkedin: {
    border: "rgba(10, 102, 194, 0.48)",
    bg: "linear-gradient(135deg, rgba(10,102,194,0.16), rgba(56,189,248,0.1), rgba(255,255,255,0.94))",
    iconBg: "linear-gradient(45deg, #0a66c2, #38bdf8)",
    badgeBg: "rgba(10, 102, 194, 0.14)",
    badgeText: "#0369a1",
  },
  spotify: {
    border: "rgba(29, 185, 84, 0.48)",
    bg: "linear-gradient(135deg, rgba(29,185,84,0.16), rgba(74,222,128,0.09), rgba(255,255,255,0.94))",
    iconBg: "linear-gradient(45deg, #16a34a, #4ade80)",
    badgeBg: "rgba(29, 185, 84, 0.14)",
    badgeText: "#15803d",
  },
};

function OgBrandSvg({ platform }: { platform: string }) {
  switch (platform) {
    case "instagram":
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      );
    case "x":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="21" height="21" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "spotify":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#052e16">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      );
    default:
      return (
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 2 11 13" />
          <path d="m22 2-7 20-4-9-9-4 20-7z" />
        </svg>
      );
  }
}

export default async function OpenGraphImage() {
  const avatarBuffer = await readFile(
    path.join(process.cwd(), "public", "profile.jpg")
  );
  const avatarDataUri = `data:image/jpeg;base64,${avatarBuffer.toString("base64")}`;

  const topFour = linksJson.links.slice(0, 4);
  const spotifyCard = linksJson.links.find((l) => l.platform === "spotify");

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
          padding: "36px 52px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        {/* Top-right Sun/Moon pill */}
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 52,
            display: "flex",
            alignItems: "center",
            gap: 6,
            backgroundColor: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: 999,
            padding: "5px 6px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              background: "linear-gradient(45deg, #fbbf24, #fde047)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6366f1"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </div>
        </div>

        {/* Left + Right Bento Website UI Preview */}
        <div
          style={{
            display: "flex",
            width: "100%",
            gap: 28,
            alignItems: "center",
            marginTop: 14,
          }}
        >
          {/* Hero Profile Card */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: 460,
              height: 486,
              borderRadius: 34,
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              border: "1.5px solid rgba(0, 0, 0, 0.1)",
              boxShadow: "0 24px 54px -18px rgba(0, 0, 0, 0.16)",
              padding: "34px 32px",
              textAlign: "center",
            }}
          >
            {/* Rounded pebble profile photo */}
            <div
              style={{
                width: 174,
                height: 162,
                borderRadius: "52% 48% 50% 50% / 38% 38% 62% 62%",
                overflow: "hidden",
                display: "flex",
                boxShadow: "0 18px 34px rgba(104, 87, 235, 0.34)",
                marginBottom: 24,
                backgroundColor: "#6857EB",
              }}
            >
              <img
                src={avatarDataUri}
                alt={linksJson.profile.name}
                width={174}
                height={174}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "bottom",
                }}
              />
            </div>

            {/* 3D-style Hero Name */}
            <div
              style={{
                fontSize: 46,
                fontWeight: 900,
                color: "#18181b",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                textShadow:
                  "0 3px 0 rgba(0,0,0,0.14), 0 10px 20px rgba(0,0,0,0.14)",
              }}
            >
              {linksJson.profile.name}
            </div>

            {/* Bio */}
            <div
              style={{
                marginTop: 14,
                fontSize: 18,
                color: "#52525b",
                lineHeight: 1.45,
                maxWidth: 375,
              }}
            >
              {linksJson.profile.bio}
            </div>

            {/* Domain pill */}
            <div
              style={{
                marginTop: 26,
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderRadius: 999,
                border: "1px solid rgba(0,0,0,0.1)",
                backgroundColor: "#f8f8f8",
                padding: "7px 16px",
                fontSize: 14,
                fontWeight: 600,
                color: "#3f3f46",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#3f3f46">
                <path d="M12 1.5 14.8 9.2 22.5 12l-7.7 2.8L12 22.5l-2.8-7.7L1.5 12l7.7-2.8L12 1.5z" />
              </svg>
              <span>shivanggupta.vercel.app</span>
            </div>
          </div>

          {/* Right Bento Cards Grid Preview */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: 16,
            }}
          >
            {/* Row 1 & Row 2: 2x2 Social Cards */}
            {[0, 2].map((rowStart) => (
              <div key={rowStart} style={{ display: "flex", gap: 16 }}>
                {topFour.slice(rowStart, rowStart + 2).map((item) => {
                  const st =
                    CARD_PREVIEW_STYLES[item.platform] ??
                    CARD_PREVIEW_STYLES.x;
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        flex: 1,
                        height: 158,
                        borderRadius: 26,
                        border: `1.5px solid ${st.border}`,
                        background: st.bg,
                        backgroundColor: "#ffffff",
                        boxShadow: "0 14px 30px -14px rgba(0,0,0,0.14)",
                        padding: "20px 22px",
                      }}
                    >
                      <div
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 15,
                          background: st.iconBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 8px 18px -6px rgba(0,0,0,0.3)",
                        }}
                      >
                        <OgBrandSvg platform={item.platform} />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div
                            style={{
                              fontSize: 22,
                              fontWeight: 800,
                              color: "#18181b",
                              letterSpacing: "-0.02em",
                            }}
                          >
                            {item.label}
                          </div>
                          {item.badge && (
                            <div
                              style={{
                                fontSize: 11,
                                fontWeight: 700,
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                                borderRadius: 999,
                                padding: "3px 10px",
                                backgroundColor: st.badgeBg,
                                color: st.badgeText,
                              }}
                            >
                              {item.badge}
                            </div>
                          )}
                        </div>
                        <div
                          style={{
                            marginTop: 4,
                            fontSize: 14,
                            color: "#52525b",
                          }}
                        >
                          {item.tagline}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            {/* Row 3: Wide Spotify + Dark Message Me strip */}
            <div style={{ display: "flex", gap: 16 }}>
              {spotifyCard && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    flex: 1.15,
                    height: 114,
                    borderRadius: 24,
                    border: `1.5px solid ${CARD_PREVIEW_STYLES.spotify.border}`,
                    background: CARD_PREVIEW_STYLES.spotify.bg,
                    backgroundColor: "#ffffff",
                    boxShadow: "0 14px 30px -14px rgba(0,0,0,0.14)",
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 15,
                      background: CARD_PREVIEW_STYLES.spotify.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <OgBrandSvg platform="spotify" />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 800,
                        color: "#18181b",
                      }}
                    >
                      {spotifyCard.label}
                    </div>
                    <div style={{ fontSize: 13, color: "#52525b" }}>
                      {spotifyCard.tagline}
                    </div>
                  </div>
                </div>
              )}

              {/* Message Me signature dark card */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  flex: 0.95,
                  height: 114,
                  borderRadius: 24,
                  backgroundColor: "#1d1d1d",
                  border: "1.5px solid #27272a",
                  boxShadow: "0 16px 34px -14px rgba(0,0,0,0.4)",
                  padding: "16px 20px",
                  color: "#ffffff",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.14)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <OgBrandSvg platform="message" />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>
                    Message Me
                  </div>
                  <div
                    style={{ fontSize: 12, color: "#a1a1aa", marginTop: 2 }}
                  >
                    GitHub · WhatsApp · Email
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
