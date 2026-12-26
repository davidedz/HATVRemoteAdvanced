/**
 * Channel last touched in a main card, shared with the timeline cards.
 *
 * Kept outside the URL because pop-up cards match the location hash exactly,
 * and stored because they create or reattach their content only when opened.
 */
export interface ChannelSelection { channel_id: string; name?: string; logo?: string; config_entry_id?: string; }

const EVENT = "advanced-tv-remote-channel-selected";
const KEY = "advanced-tv-remote-channel";
let current: ChannelSelection | undefined;

export function selectChannel(selection: ChannelSelection): void {
  current = selection;
  // The selection survives a page reload, but is not shared with other tabs.
  try { sessionStorage.setItem(KEY, JSON.stringify(selection)); } catch { /* storage disabled */ }
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function selectedChannel(): ChannelSelection | undefined {
  if (!current) {
    try {
      const stored = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (typeof stored?.channel_id === "string") current = stored;
    } catch { /* storage disabled or invalid */ }
  }
  return current;
}

export function onChannelSelected(listener: () => void): () => void {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
