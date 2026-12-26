import { LitElement, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { AUTO_LOGO, LOGO_OPTIONS, logoCandidates } from "./logos";
import { onChannelSelected, selectedChannel } from "./selection";
import type { ChannelSelection } from "./selection";
import { fire, formatTime, isDark, loadHaForm, programmeProgress, resolveSource } from "./shared";
import type { Channel, EpgSource, HomeAssistant, Programme, Schedule, TimelineConfig } from "./types";

const DEFAULT_HOURS = 24;

@customElement("advanced-tv-timeline-card")
export class AdvancedTvTimelineCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: TimelineConfig;
  @state() private target?: ChannelSelection;
  @state() private channel?: Channel;
  @state() private programmes: Programme[] = [];
  @state() private status: "loading" | "ready" | "source" | "error" = "loading";
  @state() private now = Date.now();
  @state() private failedIcons = new Set<string>();
  @state() private dark = true;
  private timer?: number;
  private progressTimer?: number;
  private unsubscribe?: () => void;
  private loadSequence = 0;

  setConfig(config: TimelineConfig) {
    this.config = config;
    this.retarget();
  }

  connectedCallback() {
    super.connectedCallback();
    this.now = Date.now();
    this.timer = window.setInterval(() => void this.load(), 60000);
    this.progressTimer = window.setInterval(() => { this.now = Date.now(); }, 15000);
    this.unsubscribe = onChannelSelected(() => this.retarget());
    // A pop-up may have been detached while another channel was selected.
    this.retarget();
  }

  disconnectedCallback() {
    window.clearInterval(this.timer);
    window.clearInterval(this.progressTimer);
    this.unsubscribe?.();
    super.disconnectedCallback();
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    // HA replaces hass at every state change: only the first one needs a load.
    if (changed.has("hass") && !changed.get("hass")) void this.load();
    this.dark = isDark(this.renderRoot.querySelector("ha-card"), this.hass);
  }

  /** Show the configured channel or, without one, the last one selected. */
  private retarget() {
    if (!this.config) return;
    const { channel_id, name, logo, config_entry_id } = this.config;
    const selected = selectedChannel();
    const target = channel_id ? { channel_id, name, logo, config_entry_id }
      : selected && { ...selected, config_entry_id: selected.config_entry_id ?? config_entry_id };
    if (target?.channel_id !== this.target?.channel_id || target?.config_entry_id !== this.target?.config_entry_id) {
      this.channel = undefined;
      this.programmes = [];
      this.status = "loading";
    }
    this.target = target;
    void this.load();
  }

  private async load() {
    const { hass, target } = this;
    if (!hass || !target) return;
    const sequence = ++this.loadSequence;
    try {
      const entryId = await resolveSource(hass, target.config_entry_id);
      if (sequence !== this.loadSequence) return;
      if (!entryId) { this.status = "source"; return; }
      const schedule = await hass.callWS<Schedule>({
        type: "advanced_tv_remote/schedule", config_entry_id: entryId,
        channel_id: target.channel_id, hours: this.config?.hours || DEFAULT_HOURS,
      });
      // A slower answer for the previous channel must not replace this one.
      if (sequence !== this.loadSequence) return;
      this.channel = schedule.channel ?? undefined;
      this.programmes = schedule.programmes;
      this.now = Date.now();
      this.status = "ready";
    } catch {
      // Keep a schedule already shown: the next refresh will try again.
      if (sequence === this.loadSequence && !this.programmes.length) this.status = "error";
    }
  }

  private day(time: number): string {
    const date = new Date(time);
    const tomorrow = new Date(this.now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === new Date(this.now).toDateString()) return "";
    if (date.toDateString() === tomorrow.toDateString()) return "Domani";
    return date.toLocaleDateString(this.hass?.locale?.language, { weekday: "long", day: "numeric", month: "long" });
  }

  private renderProgramme(programme: Programme) {
    const live = Date.parse(programme.start) <= this.now;
    const progress = live ? programmeProgress(programme, this.now) : undefined;
    const heading = html`
      <span class="title">${programme.title || "Senza titolo"}</span>
      ${programme.subtitle ? html`<span class="subtitle">${programme.subtitle}</span>` : nothing}
      ${live ? html`<span class="live"><span>In onda</span> fino alle ${formatTime(programme.stop, this.hass)}</span>
        <span class="progress-track" role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"
          aria-valuenow=${Math.round(progress ?? 0)}><span class="progress-fill" style=${`width:${progress ?? 0}%`}></span></span>` : nothing}`;
    return html`<li class=${live ? "programme current" : "programme"}>
      <time datetime=${programme.start}>${formatTime(programme.start, this.hass)}</time>
      <span class="rail" aria-hidden="true"></span>
      ${programme.description
        ? html`<details><summary>${heading}</summary><p>${programme.description}</p></details>`
        : html`<div class="body">${heading}</div>`}
    </li>`;
  }

  private renderSchedule() {
    if (!this.target) return html`<p class="message">Tocca un canale nella guida TV per vederne la programmazione.</p>`;
    if (this.status === "source") return html`<p class="message warning">Seleziona una sorgente EPG nell’editor della card.</p>`;
    if (this.status === "error") return html`<p class="message warning">Impossibile caricare la programmazione.</p>`;
    if (this.status === "loading") return html`<p class="message">Caricamento…</p>`;
    const programmes = this.programmes.filter(item => Date.parse(item.stop) > this.now);
    if (!programmes.length) return html`<p class="message">Programmazione non disponibile</p>`;
    let previous = "";
    return html`<ol>${repeat(programmes, item => `${item.start}|${item.title}`, item => {
      // The programme on air belongs to today even if it began yesterday.
      const day = this.day(Math.max(Date.parse(item.start), this.now));
      const separator = day !== previous ? html`<li class="day">${day}</li>` : nothing;
      previous = day;
      return html`${separator}${this.renderProgramme(item)}`;
    })}</ol>`;
  }

  private renderHeader() {
    if (!this.target) return nothing;
    const name = this.target.name?.trim() || this.channel?.name || this.target.channel_id;
    const icon = this.status === "loading" ? undefined
      : logoCandidates(this.target, this.channel, this.dark).find(url => !this.failedIcons.has(url));
    return html`<header>
      ${icon ? html`<img src=${icon} alt="" decoding="async" referrerpolicy="no-referrer"
        @error=${() => { this.failedIcons = new Set([...this.failedIcons, icon]); }}>` : nothing}
      <h2>${name}</h2>
    </header>`;
  }

  render() {
    if (!this.config) return nothing;
    return html`<ha-card>${this.renderHeader()}${this.renderSchedule()}</ha-card>`;
  }

  static styles = css`
    :host { display: block; --tv-accent: var(--primary-color, #03a9f4); }
    ha-card { overflow: hidden; padding: 4px 0; color: var(--primary-text-color); }
    header { display: flex; align-items: center; gap: 12px; padding: 10px 14px; }
    header img { width: 48px; height: 36px; object-fit: contain; }
    h2 { flex: 1; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 600; line-height: 1.3; }
    .message { margin: 10px 14px 14px; color: var(--secondary-text-color); font-size: 13px; }
    .warning { color: var(--error-color); }
    ol { margin: 0; padding: 0 14px 8px; list-style: none; }
    .day { padding: 14px 0 6px; color: var(--secondary-text-color); font-size: 11px; font-weight: 600; }
    .day::first-letter { text-transform: uppercase; }
    .programme { display: grid; grid-template-columns: 38px 9px minmax(0, 1fr); column-gap: 10px; }
    time { padding-top: 8px; color: var(--secondary-text-color); font-size: 12px; font-weight: 600; line-height: 17px; font-variant-numeric: tabular-nums; }
    .rail { position: relative; }
    .rail::before { content: ""; position: absolute; top: 0; bottom: 0; left: 4px; width: 1px; background: color-mix(in srgb, var(--divider-color, #888) 70%, transparent); }
    .rail::after { content: ""; position: absolute; top: 12px; left: 0; width: 9px; height: 9px; border-radius: 50%; background: color-mix(in srgb, var(--secondary-text-color, #888) 60%, var(--card-background-color, #fff)); }
    .current time { color: var(--tv-accent); }
    .current .rail::after { background: var(--tv-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--tv-accent) 25%, transparent); }
    .body, summary { padding: 8px 0; }
    summary { position: relative; padding-right: 22px; list-style: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: ""; position: absolute; top: 12px; right: 4px; width: 6px; height: 6px; border: solid var(--secondary-text-color); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }
    details[open] > summary::after { top: 15px; transform: rotate(225deg); }
    summary:focus-visible { outline: 2px solid var(--tv-accent); outline-offset: -2px; border-radius: 4px; }
    .title, .subtitle, .live { display: block; overflow-wrap: anywhere; }
    .title { font-size: 13px; font-weight: 550; line-height: 17px; }
    .current .title { font-size: 15px; line-height: 19px; }
    .subtitle, .live { margin-top: 2px; color: var(--secondary-text-color); font-size: 11px; line-height: 15px; }
    .live > span { color: var(--tv-accent); font-weight: 600; }
    details p { margin: 0; padding: 0 0 10px; color: var(--secondary-text-color); font-size: 12px; line-height: 17px; white-space: pre-line; overflow-wrap: anywhere; }
    .progress-track { display: block; height: 3px; margin-top: 6px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); }
    .progress-fill { display: block; height: 100%; border-radius: inherit; background: var(--tv-accent); transition: width 1s linear; }
    @media (prefers-reduced-motion: reduce) { .progress-fill { transition: none; } }
  `;
  static getConfigElement() { return document.createElement("advanced-tv-timeline-card-editor"); }
  static getStubConfig() { return { type: "custom:advanced-tv-timeline-card" }; }
}

@customElement("advanced-tv-timeline-card-editor")
export class AdvancedTvTimelineCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private config?: TimelineConfig;
  @state() private channels: Channel[] = [];
  @state() private sources: EpgSource[] = [];
  @state() private componentError = false;
  private loadSequence = 0;

  connectedCallback() {
    super.connectedCallback();
    void this.loadComponents();
  }

  private async loadComponents() {
    try { await loadHaForm(); this.componentError = false; } catch { this.componentError = true; }
  }

  setConfig(config: TimelineConfig) {
    const reload = !this.config || config.config_entry_id !== this.config.config_entry_id;
    this.config = config;
    if (reload) void this.load();
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has("hass") && !changed.get("hass")) void this.load();
  }

  private async load() {
    if (!this.hass || !this.config) return;
    const sequence = ++this.loadSequence;
    const sources = await this.hass.callWS<EpgSource[]>({ type: "advanced_tv_remote/sources" });
    if (sequence !== this.loadSequence) return;
    this.sources = sources;
    const entryId = this.config.config_entry_id || (sources.length === 1 ? sources[0].entry_id : undefined);
    const channels = entryId ? await this.hass.callWS<Channel[]>({
      type: "advanced_tv_remote/channels", config_entry_id: entryId,
    }) : [];
    if (sequence === this.loadSequence) this.channels = channels;
  }

  private changed(event: CustomEvent<{ value: TimelineConfig }>) {
    event.stopPropagation();
    if (!this.config) return;
    const config = { ...this.config, ...event.detail.value };
    const sourceChanged = (config.config_entry_id || undefined) !== this.config.config_entry_id;
    if (sourceChanged) delete config.channel_id;
    if (!config.config_entry_id) delete config.config_entry_id;
    if (!config.channel_id) { delete config.channel_id; delete config.name; delete config.logo; }
    if (!config.name?.trim()) delete config.name;
    if (!config.logo?.trim() || config.logo === AUTO_LOGO) delete config.logo;
    if (!config.hours || config.hours === DEFAULT_HOURS) delete config.hours;
    this.config = config;
    fire(this, "config-changed", { config });
    if (sourceChanged) void this.load();
  }

  private label = (schema: { name: string }) => ({
    config_entry_id: "Sorgente EPG", channel_id: "Canale", name: "Nome personalizzato",
    logo: "Logo", hours: "Ore da mostrare",
  }[schema.name] ?? schema.name);

  private helper = (schema: { name: string }) => ({
    channel_id: "Lascia vuoto per mostrare l’ultimo canale toccato nella card Advanced TV Remote, ad esempio in un popup.",
    name: "Facoltativo. Lascia vuoto per usare il nome della guida TV.",
  }[schema.name]);

  private schema() {
    const options = this.channels.map(channel => ({ value: channel.id, label: channel.name }));
    const selected = this.config?.channel_id;
    if (selected && !options.some(option => option.value === selected)) options.unshift({ value: selected, label: selected });
    return [
      ...(this.sources.length > 1 || this.config?.config_entry_id ? [{ name: "config_entry_id", selector: { select: {
        mode: "dropdown", options: this.sources.map(source => ({ value: source.entry_id, label: source.title })),
      } } }] : []),
      { name: "channel_id", selector: { select: { mode: "dropdown", options } } },
      ...(selected ? [
        { name: "name", selector: { text: {} } },
        { name: "logo", selector: { select: { mode: "dropdown", custom_value: true, options: LOGO_OPTIONS } } },
      ] : []),
      { name: "hours", selector: { number: { min: 1, max: 168, mode: "box", unit_of_measurement: "h" } } },
    ];
  }

  render() {
    if (!this.config) return nothing;
    return html`${this.componentError ? html`<p>Impossibile caricare i controlli di Home Assistant.</p>
        <ha-button @click=${() => this.loadComponents()}>Riprova</ha-button>` : nothing}
      <ha-form .hass=${this.hass} .data=${{ hours: DEFAULT_HOURS, ...this.config }} .schema=${this.schema()}
        .computeLabel=${this.label} .computeHelper=${this.helper} @value-changed=${this.changed}></ha-form>`;
  }
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "advanced-tv-timeline-card", name: "Advanced TV Timeline",
  description: "Programmazione di un canale fisso o dell’ultimo toccato nella guida TV", preview: true,
});
