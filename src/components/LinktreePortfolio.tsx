"use client";

import { useEffect, useState } from "react";
import type { PortfolioData, SocialPlatform } from "@/types/portfolio";
import { BentoLinkCard } from "./BentoLinkCard";
import { SparkIcon } from "./SocialIcons";
import { ThemeToggle } from "./ThemeToggle";
import { Tilt3DCard } from "./Tilt3DCard";

const ALLOWED_PLATFORMS: ReadonlySet<SocialPlatform> = new Set([
  "instagram",
  "youtube",
  "x",
  "linkedin",
  "spotify",
  "github",
  "whatsapp",
  "message",
]);

const PROFILE_BLOB_SVG =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 186">` +
  `<path fill="black" d="M 99.8 0.4 C 112.1 0.6, 124.4 1.5, 136.6 4.9 C 148.8 8.3, 163.0 12.8, 172.8 20.8 C 182.6 28.8, 191.4 41.1, 195.4 53.1 C 199.4 65.1, 198.7 80.1, 196.9 92.6 C 195.2 105.1, 190.5 117.7, 184.9 128.3 C 179.3 138.9, 171.8 148.4, 163.4 156.4 C 155.0 164.4, 145.1 171.7, 134.5 176.3 C 123.9 180.9, 111.3 184.2, 100.0 183.9 C 88.7 183.6, 76.5 179.8, 66.5 174.6 C 56.5 169.4, 48.1 161.0, 40.3 152.9 C 32.5 144.8, 25.6 136.2, 19.8 126.1 C 14.0 116.0, 8.1 104.7, 5.2 92.4 C 2.3 80.1, -0.9 64.4, 2.4 52.1 C 5.7 39.8, 14.8 26.5, 24.8 18.4 C 34.8 10.3, 50.1 6.5, 62.6 3.5 C 75.1 0.5, 87.5 0.2, 99.8 0.4 Z"/>` +
  `</svg>`;

const PROFILE_BLOB_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  PROFILE_BLOB_SVG
)}")`;

export function LinktreePortfolio({
  initialData,
}: {
  initialData: PortfolioData;
}) {
  const [data, setData] = useState<PortfolioData>(initialData);

  // Dynamically fetch the separate JSON file so editing public/data/links.json
  // updates all URLs, bio, and profile details without touching code.
  useEffect(() => {
    let active = true;

    async function loadLinksJson() {
      try {
        const response = await fetch("/data/links.json", { cache: "no-store" });
        if (!response.ok) return;
        const json = (await response.json()) as PortfolioData;
        if (active && json?.profile && Array.isArray(json?.links)) {
          setData(json);
        }
      } catch {
        // Keep initialData fallback if fetch is interrupted
      }
    }

    loadLinksJson();
    return () => {
      active = false;
    };
  }, []);

  const visibleLinks = data.links.filter((link) =>
    ALLOWED_PLATFORMS.has(link.platform)
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#f6f6f6] text-zinc-900 transition-colors duration-300 dark:bg-[#1d1d1d] dark:text-zinc-50">
      {/* Simple subtle dot grid background */}
      <div
        className="bg-dot-grid pointer-events-none fixed inset-0 z-0 opacity-60 dark:opacity-25"
        aria-hidden="true"
      />

      {/* Centered mobile-first Linktree container */}
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-[580px] flex-col px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
        {/* Top utility bar */}
        <header className="mb-7 flex items-center justify-end">
          <ThemeToggle />
        </header>

        {/* Aesthetic 3D Spatial Glass Profile Hero Card */}
        <Tilt3DCard maxTilt={5} className="mb-6 rounded-[32px]">
          <section
            aria-label="Profile"
            style={{ transformStyle: "preserve-3d" }}
            className="relative rounded-[32px] border border-black/10 bg-white/85 px-6 pb-8 pt-9 text-center shadow-[0_22px_54px_-20px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#242424]/92 dark:shadow-[0_22px_54px_-20px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.08)]"
          >

            {/* Exact organic rounded guitar-pick blob profile photo (200x186 aspect) */}
            <div
              style={{ transform: "translateZ(42px)" }}
              className="group/avatar relative mx-auto mb-5 w-36 aspect-[200/186] drop-shadow-[0_16px_28px_rgba(104,87,235,0.3)] transition-transform duration-500 ease-out hover:scale-[1.04] sm:w-40 dark:drop-shadow-[0_16px_28px_rgba(104,87,235,0.38)]"
            >
              <div
                style={{
                  maskImage: PROFILE_BLOB_MASK,
                  WebkitMaskImage: PROFILE_BLOB_MASK,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
                className="h-full w-full overflow-hidden bg-[#6857EB]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={data.profile.avatar}
                  alt={data.profile.name}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-bottom"
                />
              </div>
            </div>

            {/* Modern 3D Sculpted Hero Title */}
            <div
              style={{ transform: "translateZ(36px)" }}
              className="relative z-10"
            >
              <h1
                data-text={data.profile.name}
                className="title-3d-hero font-display text-4xl font-extrabold sm:text-[44px]"
              >
                {data.profile.name}
              </h1>
            </div>

            {/* Bio directly below photo */}
            <p
              style={{ transform: "translateZ(20px)" }}
              className="relative z-10 mx-auto mt-3.5 max-w-[44ch] text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-300/90"
            >
              {data.profile.bio}
            </p>
          </section>
        </Tilt3DCard>

        {/* Aesthetic 3D Bento Linktree Grid — strictly the 8 social links from links.json */}
        <section
          aria-label="Social links"
          className="grid grid-cols-2 gap-3.5 sm:gap-4"
        >
          {visibleLinks.map((item, idx) => (
            <BentoLinkCard key={item.id} item={item} index={idx} />
          ))}
        </section>

        {/* Minimal Footer */}
        <footer className="mt-10 flex flex-col items-center gap-1.5 text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white/80 px-4 py-1.5 font-mono text-[11px] text-zinc-600 backdrop-blur-xl dark:border-white/10 dark:bg-[#242424] dark:text-zinc-400">
            <SparkIcon className="h-3 w-3 text-zinc-700 dark:text-zinc-300" />
            <span>{data.profile.name}</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
