export type SocialPlatform =
  | "instagram"
  | "youtube"
  | "x"
  | "linkedin"
  | "spotify"
  | "github"
  | "whatsapp"
  | "message";

export interface ProfileData {
  name: string;
  avatar: string;
  bio: string;
  themeDefault?: "dark" | "light";
}

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  tagline: string;
  url: string;
  badge?: string;
  span?: 1 | 2;
}

export interface PortfolioData {
  profile: ProfileData;
  links: SocialLinkItem[];
}
