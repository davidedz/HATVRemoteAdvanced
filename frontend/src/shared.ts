import type { EpgSource, HomeAssistant, Programme } from "./types";

export const fire = (node: HTMLElement, type: string, detail: unknown) =>
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));

/** Light text means a dark card, also with themes that ignore HA's dark mode. */
export function isDark(element: Element | null, hass: HomeAssistant | undefined): boolean {
  const rgb = element && getComputedStyle(element).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return rgb
    ? Number(rgb[1]) * .299 + Number(rgb[2]) * .587 + Number(rgb[3]) * .114 > 127
    : hass?.themes?.darkMode ?? true;
}

/** The configured source, or the only one available. */
export async function resolveSource(hass: HomeAssistant, entryId: string | undefined): Promise<string | undefined> {
  if (entryId) return entryId;
  const sources = await hass.callWS<EpgSource[]>({ type: "advanced_tv_remote/sources" });
  return sources.length === 1 ? sources[0].entry_id : undefined;
}

export function formatTime(value: string | undefined, hass: HomeAssistant | undefined): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isFinite(date.getTime())
    ? date.toLocaleTimeString(hass?.locale?.language, { hour: "2-digit", minute: "2-digit", hour12: false }) : "—";
}

export function programmeProgress(programme: Programme | null | undefined, now: number): number | undefined {
  if (!programme) return undefined;
  const start = Date.parse(programme.start);
  const stop = Date.parse(programme.stop);
  if (!Number.isFinite(start) || !Number.isFinite(stop) || stop <= start) return undefined;
  return Math.max(0, Math.min(100, ((now - start) / (stop - start)) * 100));
}

/** Loading a built-in card editor also loads HA's form/selector registry. */
export async function loadHaForm(): Promise<void> {
  if (customElements.get("ha-form")) return;
  // HA then imports its own select, list items and action editor as needed.
  const helpers = await window.loadCardHelpers!();
  const card = await helpers.createCardElement({ type: "entities", entities: [] });
  await (card.constructor as typeof HTMLElement & {
    getConfigElement: () => Promise<HTMLElement>;
  }).getConfigElement();
  await customElements.whenDefined("ha-form");
}
