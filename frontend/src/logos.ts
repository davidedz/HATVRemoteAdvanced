import { COMMIT, DARK_ONLY, SLUGS } from "./logo-catalog";
import type { Channel, ChannelConfig } from "./types";

/** `logo` value: undefined/"auto", "guide", a catalogue slug, or a URL/path. */
export const AUTO_LOGO = "auto";
export const GUIDE_LOGO = "guide";

const compact = (value: string) => value.replace(/\+1\b|\+/g, "plus").replace(/[^a-z0-9]/g, "");
const slugs = new Set(SLUGS);
const darkOnly = new Set(DARK_ONLY);
const byKey = new Map(SLUGS.map(slug => [compact(slug), slug]));

const slugUrl = (slug: string) => {
  // The Italian folder has no DMAX logo.
  const path = slug === "dmax" ? "germany/dmax-de" : `italy/${slug}-it`;
  return `https://cdn.jsdelivr.net/gh/tv-logo/tv-logos@${COMMIT}/countries/${path}.png`;
};

/** Match names such as "Rai 1 HD  101", "IT - Rai 1" or "Rai1" to a logo. */
export function matchLogo(name: string): string | undefined {
  const key = compact(name.toLowerCase().trim()
    .replace(/^it\s*[-:|]\s*/, "")
    .replace(/\s{2,}\d+$/, "")
    .replace(/\s+(full\s*)?hd$/, ""));
  return byKey.get(key) ?? byKey.get(key.replace(/tv$/, "")) ?? byKey.get(`${key}tv`);
}

/** Logo addresses to try, in order of preference. */
export function logoCandidates(item: ChannelConfig, channel: Channel | undefined, dark: boolean): string[] {
  const guide = channel?.icon ? [channel.icon] : [];
  const logo = item.logo?.trim() || AUTO_LOGO;
  if (logo === GUIDE_LOGO) return guide;
  if (slugs.has(logo)) return [slugUrl(logo), ...guide];
  if (logo !== AUTO_LOGO) return [logo, ...guide];
  const match = matchLogo(channel?.name || item.name || item.channel_id);
  // White logos would be invisible on a light card.
  return match && (dark || !darkOnly.has(match)) ? [slugUrl(match), ...guide] : guide;
}

export const LOGO_OPTIONS = [
  { value: AUTO_LOGO, label: "Automatico" },
  { value: GUIDE_LOGO, label: "Logo della guida TV" },
  ...SLUGS.map(slug => ({
    value: slug,
    label: slug.replace(/-plus$/, " +1").replace(/-/g, " ").replace(/\b[a-z]/g, letter => letter.toUpperCase()),
  })),
];
