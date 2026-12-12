"use client";

import type { SocialLinkItem, SocialPlatform } from "@/types/portfolio";
import { PlatformIcon } from "./SocialIcons";
import { Tilt3DCard } from "./Tilt3DCard";

interface PlatformStyle {
  iconWrap: string;
  cardBorder: string;
  badgeStyle: string;
  permanentTint: string;
  cardSpecial?: string;
}

const PLATFORM_STYLES: Record<SocialPlatform, PlatformStyle> = {
  instagram: {
    iconWrap:
      "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-[0_10px_22px_-6px_rgba(238,42,123,0.55),inset_0_1px_1px_rgba(255,255,255,0.45)]",
    cardBorder: "border-[#ee2a7b]/50 dark:border-[#ee2a7b]/50",
    badgeStyle:
      "bg-[#ee2a7b]/12 text-[#be185d] dark:bg-[#ee2a7b]/20 dark:text-[#f9a8d4]",
    permanentTint:
      "from-[#f9ce34]/18 via-[#ee2a7b]/18 to-[#6228d7]/16 dark:from-[#f9ce34]/14 dark:via-[#ee2a7b]/20 dark:to-[#6228d7]/18",
  },
  youtube: {
    iconWrap:
      "bg-gradient-to-tr from-[#dc2626] to-[#ff2a55] text-white shadow-[0_10px_22px_-6px_rgba(239,68,68,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)]",
    cardBorder: "border-[#ff2a55]/50 dark:border-[#ff2a55]/50",
    badgeStyle:
      "bg-[#ff2a55]/12 text-[#be123c] dark:bg-[#ff2a55]/20 dark:text-[#fda4af]",
    permanentTint:
      "from-[#ff2a55]/18 via-[#fb7185]/10 to-transparent dark:from-[#ff2a55]/20 dark:via-[#fb7185]/10 dark:to-transparent",
  },
  x: {
    iconWrap:
      "bg-gradient-to-tr from-[#18181b] to-[#3f3f46] text-white dark:from-zinc-100 dark:to-white dark:text-[#09090d] shadow-[0_10px_22px_-6px_rgba(24,24,27,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)]",
    cardBorder: "border-zinc-900/30 dark:border-white/30",
    badgeStyle:
      "bg-zinc-900/10 text-zinc-800 dark:bg-white/12 dark:text-zinc-200",
    permanentTint:
      "from-zinc-400/16 via-zinc-300/10 to-transparent dark:from-white/10 dark:via-zinc-400/6 dark:to-transparent",
  },
  linkedin: {
    iconWrap:
      "bg-gradient-to-tr from-[#0a66c2] to-[#38bdf8] text-white shadow-[0_10px_22px_-6px_rgba(10,102,194,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)]",
    cardBorder: "border-[#0a66c2]/50 dark:border-[#38bdf8]/50",
    badgeStyle:
      "bg-[#0a66c2]/12 text-[#0369a1] dark:bg-[#38bdf8]/18 dark:text-[#7dd3fc]",
    permanentTint:
      "from-[#0a66c2]/18 via-[#38bdf8]/12 to-transparent dark:from-[#0a66c2]/22 dark:via-[#38bdf8]/12 dark:to-transparent",
  },
  spotify: {
    iconWrap:
      "bg-gradient-to-tr from-[#16a34a] to-[#4ade80] text-[#052e16] shadow-[0_10px_22px_-6px_rgba(29,185,84,0.55),inset_0_1px_1px_rgba(255,255,255,0.5)]",
    cardBorder: "border-[#1db954]/50 dark:border-[#4ade80]/50",
    badgeStyle:
      "bg-[#1db954]/14 text-[#15803d] dark:bg-[#1db954]/20 dark:text-[#86efac]",
    permanentTint:
      "from-[#1db954]/18 via-[#4ade80]/10 to-transparent dark:from-[#1db954]/20 dark:via-[#4ade80]/10 dark:to-transparent",
  },
  github: {
    iconWrap:
      "bg-gradient-to-tr from-[#18181b] to-[#3f3f46] text-white shadow-[0_10px_22px_-6px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)]",
    cardBorder: "border-zinc-900/30 dark:border-white/30",
    badgeStyle:
      "bg-zinc-900/10 text-zinc-800 dark:bg-white/12 dark:text-zinc-200",
    permanentTint:
      "from-zinc-400/16 via-zinc-300/10 to-transparent dark:from-white/10 dark:via-zinc-400/6 dark:to-transparent",
  },
  whatsapp: {
    iconWrap:
      "bg-gradient-to-tr from-[#15803d] to-[#25d366] text-white shadow-[0_10px_22px_-6px_rgba(37,211,102,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)]",
    cardBorder: "border-[#25d366]/50 dark:border-[#4ade80]/50",
    badgeStyle:
      "bg-[#25d366]/14 text-[#15803d] dark:bg-[#25d366]/20 dark:text-[#6ee7b7]",
    permanentTint:
      "from-[#25d366]/18 via-emerald-400/10 to-transparent dark:from-[#25d366]/20 dark:via-emerald-400/10 dark:to-transparent",
  },
  message: {
    iconWrap:
      "bg-white/15 text-white border border-white/20 backdrop-blur-md shadow-[0_10px_22px_-6px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)] dark:bg-[#1d1d1d] dark:text-white dark:border-white/15",
    cardBorder: "border-zinc-800 dark:border-white",
    badgeStyle:
      "bg-white/15 text-white/95 border border-white/20 dark:bg-[#1d1d1d]/12 dark:text-[#1d1d1d] dark:border-[#1d1d1d]/15",
    permanentTint: "from-white/12 via-zinc-300/8 to-transparent",
    cardSpecial:
      "!bg-[#1d1d1d] !text-white !shadow-[0_16px_38px_-14px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] dark:!bg-[#f5f5f5] dark:!text-[#1d1d1d] dark:!shadow-[0_16px_38px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.95)]",
  },
};

export function BentoLinkCard({
  item,
  index,
}: {
  item: SocialLinkItem;
  index: number;
}) {
  const style = PLATFORM_STYLES[item.platform];
  const isWide = item.span === 2;
  const isMessage = item.platform === "message";
  const isSpotify = item.platform === "spotify";
  const isMailto = item.url.startsWith("mailto:");

  return (
    <Tilt3DCard
      maxTilt={isWide ? 6 : 10}
      animationDelayMs={index * 60}
      className={`animate-card-in rounded-[26px] ${
        isWide ? "col-span-2" : "col-span-1"
      }`}
    >
      <a
        href={item.url}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        style={{ transformStyle: "preserve-3d" }}
        className={`group relative flex h-full w-full touch-manipulation select-none flex-col justify-between rounded-[26px] border bg-white/92 p-4 sm:p-5 text-zinc-900 shadow-[0_16px_38px_-14px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl dark:bg-[#262626]/95 dark:text-zinc-50 dark:shadow-[0_16px_38px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.09)] [-webkit-tap-highlight-color:transparent] ${
          style.cardBorder
        } ${style.cardSpecial ?? ""} ${
          isWide ? "min-h-[104px]" : "min-h-[144px]"
        }`}
      >
        {/* Permanent subtle platform tint layer (clipped so outer card preserves 3D Z-depth) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[25px]"
          aria-hidden="true"
        >
          <div
            className={`absolute -inset-2 bg-gradient-to-br ${style.permanentTint} opacity-100 blur-xl`}
          />
        </div>

        {/* Top row: 3D Icon + Wide Title/Badge */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="relative z-10 flex items-start gap-2"
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 group-active:scale-110 group-active:-rotate-3 group-data-[active=true]/tilt:scale-110 group-data-[active=true]/tilt:-rotate-3 ${style.iconWrap}`}
            >
              <PlatformIcon platform={item.platform} className="h-5 w-5" />
            </div>

            {isWide && (
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    className={`font-display text-lg font-extrabold sm:text-xl ${
                      isMessage ? "title-3d-card-cta" : "title-3d-card"
                    }`}
                  >
                    {item.label}
                  </h2>
                  {item.badge && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${style.badgeStyle}`}
                    >
                      {isSpotify && (
                        <span
                          className="inline-flex h-2.5 items-end gap-[2px]"
                          aria-hidden="true"
                        >
                          <span className="eq-bar eq-bar-1 w-[2.5px] rounded-full bg-current" />
                          <span className="eq-bar eq-bar-2 w-[2.5px] rounded-full bg-current" />
                          <span className="eq-bar eq-bar-3 w-[2.5px] rounded-full bg-current" />
                        </span>
                      )}
                      {item.badge}
                    </span>
                  )}
                </div>
                <p
                  className={`mt-0.5 truncate text-xs sm:text-sm ${
                    isMessage
                      ? "text-zinc-300 dark:text-zinc-600"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  {item.tagline}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom section (lifted in 3D Z-space) */}
        {isWide ? (
          <div
            style={{ transform: "translateZ(20px)" }}
            className="relative z-10 mt-3 flex items-center justify-end pt-1"
          >
            <span
              className={`shrink-0 font-mono text-[11px] font-semibold uppercase tracking-widest transition-transform duration-200 group-hover:translate-x-0.5 ${
                isMessage
                  ? "text-white/95 dark:text-[#1d1d1d]"
                  : "text-zinc-600 dark:text-zinc-300"
              }`}
            >
              {isMessage ? "Say Hello →" : "Listen →"}
            </span>
          </div>
        ) : (
          <div
            style={{ transform: "translateZ(24px)" }}
            className="relative z-10 mt-5 space-y-1"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="title-3d-card font-display text-base font-extrabold sm:text-[18px]">
                {item.label}
              </h2>
              {item.badge && (
                <span
                  className={`hidden rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider sm:inline-block ${style.badgeStyle}`}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <p className="line-clamp-1 text-xs text-zinc-600 dark:text-zinc-300/80">
              {item.tagline}
            </p>
          </div>
        )}
      </a>
    </Tilt3DCard>
  );
}
