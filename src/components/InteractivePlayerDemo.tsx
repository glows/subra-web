import { useEffect, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  Maximize2,
  PanelLeft,
  PanelRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import type { SiteContent } from "../i18n/content";

interface Props {
  demo: SiteContent["demo"];
}

const RATES = [1, 1.25, 1.5];

export default function InteractivePlayerDemo({ demo }: Props) {
  const [playing, setPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(1);
  const [rate, setRate] = useState(1);
  const [tab, setTab] = useState<"subtitles" | "summary">("subtitles");
  const [subtitleSize, setSubtitleSize] = useState(15);
  const [showInspector, setShowInspector] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const ms = Math.round(4200 / rate);
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % demo.cues.length);
    }, ms);
    return () => window.clearInterval(id);
  }, [playing, rate, demo.cues.length]);

  const activeCue = demo.cues[activeIndex] ?? demo.cues[0];
  const progressPct = ((activeIndex + 1) / demo.cues.length) * 100;
  const translationSize = Math.max(11, Math.round(subtitleSize * 0.88));
  const listOrigSize = Math.round((12.5 + (subtitleSize - 15) * 0.35) * 2) / 2;

  const handleCopy = () => {
    const text = [
      `# ${demo.videoTitle}`,
      "",
      ...demo.summaryBullets.map((b) => `- ${b}`),
      "",
      ...demo.summaryHighlights.map((h) => `[${h.time}] ${h.text}`),
    ].join("\n");
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="relative mx-auto w-full max-w-[1080px] overflow-hidden rounded-2xl border border-border-strong/80 bg-[#141513] shadow-[0_30px_90px_rgba(0,0,0,0.68)]">
      {/* Subtle top specular rim */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-brand/40 to-transparent" />

      {/* macOS Window Chrome + Player Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-[#171815] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/85" />
          </div>
          <button
            type="button"
            onClick={() => setShowSidebar((v) => !v)}
            aria-label="Toggle sidebar"
            className="hidden sm:inline-flex items-center justify-center rounded-md border border-border-subtle bg-bg-elevated p-1.5 text-text-secondary transition hover:border-border-strong hover:text-text-primary"
          >
            <PanelLeft className="h-3.5 w-3.5" />
          </button>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-text-primary sm:text-[13px]">
              {demo.videoTitle}
            </div>
            <div className="font-mono text-[10.5px] text-text-muted">
              {demo.videoMeta}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setShowInspector((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 text-[11.5px] font-medium text-text-primary transition hover:border-amber-brand/40 hover:text-amber-bright"
          >
            <PanelRight className="h-3.5 w-3.5 text-amber-brand" />
            <span className="hidden sm:inline">
              {showInspector ? demo.hidePanel : demo.showPanel}
            </span>
          </button>
        </div>
      </div>

      {/* Main Split Surface */}
      <div className="flex min-h-[420px] flex-col md:h-[468px] md:flex-row">
        {/* Optional Animated Left Sidebar */}
        <div
          className="hidden shrink-0 overflow-hidden border-r border-border-subtle bg-[#161714] transition-all duration-300 ease-out md:block"
          style={{
            width: showSidebar ? 186 : 0,
            borderRightWidth: showSidebar ? 1 : 0,
          }}
        >
          <div
            className="flex h-full w-[186px] flex-col justify-between p-3 transition-opacity duration-200"
            style={{ opacity: showSidebar ? 1 : 0 }}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 rounded-lg bg-bg-card px-2 py-2">
                <img
                  src="/icon.png"
                  alt="Subra"
                  className="h-6 w-6 rounded-md"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-text-primary">
                    {demo.libraryTitle}
                  </div>
                  <div className="text-[10px] text-text-muted">12 videos</div>
                </div>
              </div>
              <div className="space-y-1 text-xs">
                <div className="rounded-md bg-amber-soft px-2.5 py-1.5 font-medium text-amber-brand">
                  All Videos
                </div>
                <div className="px-2.5 py-1.5 text-text-secondary">YouTube</div>
                <div className="px-2.5 py-1.5 text-text-secondary">X</div>
                <div className="px-2.5 py-1.5 text-text-secondary">Local Import</div>
              </div>
            </div>
            <div className="rounded-lg border border-border-subtle bg-[#1a1b18] px-2.5 py-2 text-[10.5px] text-text-muted">
              Whisper · Metal GPU Ready
            </div>
          </div>
        </div>

        {/* Left: Cinema Video Canvas + Bottom Controls */}
        <div className="flex min-w-0 flex-1 flex-col bg-[#0b0c0b]">
          <div
            onDoubleClick={() => setShowInspector((v) => !v)}
            className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-10 select-none"
          >
            {/* Atmospheric cinema frame visual (no fake stock photo) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(65% 65% at 50% 42%, rgba(229,169,60,0.11) 0%, rgba(20,21,18,0.85) 62%, #0b0c0b 100%)",
              }}
            />

            {/* Simulated audio waveform & live Whisper badge */}
            <div className="relative z-10 flex flex-col items-center gap-4 pb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-brand/25 bg-[#181713]/90 px-3 py-1 font-mono text-[11px] text-amber-bright">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-brand" />
                <span>whisper-cli · large-v3-turbo · Metal GPU</span>
              </div>

              <div
                className="flex h-12 items-end gap-1.5"
                aria-hidden="true"
              >
                {[22, 38, 28, 46, 34, 52, 40, 26, 44, 32, 48, 30, 36, 20].map(
                  (h, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-amber-brand/55 transition-all duration-500"
                      style={{
                        height: playing
                          ? `${Math.max(12, ((h + activeIndex * 11 + i * 7) % 44) + 8)}px`
                          : "10px",
                      }}
                    />
                  ),
                )}
              </div>
            </div>

            {/* Floating Bilingual Subtitle Overlay */}
            <div className="pointer-events-none absolute inset-x-4 bottom-5 z-20 flex justify-center sm:inset-x-8">
              <div className="max-w-[92%] rounded-xl border border-white/10 bg-[#0c0d0c]/88 px-4 py-2.5 text-center shadow-2xl backdrop-blur-md transition-all duration-200">
                <p
                  className="font-semibold leading-snug text-white transition-all duration-150"
                  style={{ fontSize: `${subtitleSize}px` }}
                >
                  {activeCue.original}
                </p>
                <p
                  className="mt-1 leading-snug text-amber-brand transition-all duration-150"
                  style={{ fontSize: `${translationSize}px` }}
                >
                  {activeCue.translation}
                </p>
              </div>
            </div>
          </div>

          {/* Progress Scrubber */}
          <div className="h-1 w-full bg-[#222420]">
            <div
              className="h-full bg-amber-brand transition-all duration-500 ease-out"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Bottom Playback Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-[#161715] px-3.5 py-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-md bg-bg-elevated px-2.5 py-1 text-[11.5px] font-medium text-text-primary transition hover:bg-[#2c2f2a]"
              >
                {playing ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
                <span>{playing ? "Pause" : "Play"}</span>
              </button>
              <span className="font-mono text-[11px] text-text-secondary">
                {activeCue.time} / 14:28
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {RATES.map((r) => {
                const active = rate === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRate(r)}
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${
                      active
                        ? "bg-amber-soft font-semibold text-amber-brand"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {r}x
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setShowInspector((v) => !v)}
                aria-label="Toggle wide view"
                className="ml-1 inline-flex items-center gap-1 rounded-md bg-bg-elevated px-2 py-1 text-[11px] text-text-secondary transition hover:text-text-primary"
              >
                <Maximize2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Animated Subtitles & AI Summary Inspector */}
        <div
          className="shrink-0 overflow-hidden border-t border-border-subtle bg-[#171815] transition-all duration-300 ease-out md:border-t-0 md:border-l"
          style={{
            width: showInspector ? undefined : 0,
            maxHeight: showInspector ? 520 : 0,
          }}
        >
          <div
            className={`flex h-full flex-col transition-opacity duration-200 md:w-[348px] ${
              showInspector ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1.5 border-b border-border-subtle p-2">
              <button
                type="button"
                onClick={() => setTab("subtitles")}
                className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                  tab === "subtitles"
                    ? "bg-amber-soft text-amber-brand"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {demo.tabSubtitles}
              </button>
              <button
                type="button"
                onClick={() => setTab("summary")}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                  tab === "summary"
                    ? "bg-amber-soft text-amber-brand"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{demo.tabSummary}</span>
              </button>
            </div>

            {tab === "subtitles" ? (
              <>
                {/* Action Row */}
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-bg-elevated px-2.5 py-1 text-[11.5px] font-medium text-text-primary">
                      {demo.transcribe}
                    </span>
                    <span className="rounded-md bg-amber-brand px-2.5 py-1 text-[11.5px] font-bold text-[#1b160c]">
                      {demo.translate}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-bg-elevated px-2.5 py-1 text-[11.5px] text-text-secondary">
                    {demo.export}
                    <ChevronDown className="h-3 w-3" />
                  </span>
                </div>

                {/* Live Subtitle Size Stepper */}
                <div className="flex items-center justify-between border-b border-border-subtle px-3 py-1.5">
                  <span className="text-[11.5px] font-medium text-text-secondary">
                    {demo.subtitleSize}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={subtitleSize <= 12}
                      onClick={() => setSubtitleSize((s) => Math.max(12, s - 1))}
                      className="rounded bg-bg-elevated px-2 py-0.5 text-[11.5px] font-semibold text-text-primary transition hover:bg-[#2d302b] disabled:opacity-40"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubtitleSize(15)}
                      title="Reset to 15px"
                      className={`min-w-[42px] rounded px-1.5 py-0.5 font-mono text-[11.5px] font-semibold transition ${
                        subtitleSize === 15
                          ? "text-text-secondary"
                          : "bg-amber-soft text-amber-brand"
                      }`}
                    >
                      {subtitleSize}px
                    </button>
                    <button
                      type="button"
                      disabled={subtitleSize >= 24}
                      onClick={() => setSubtitleSize((s) => Math.min(24, s + 1))}
                      className="rounded bg-bg-elevated px-2 py-0.5 text-[11.5px] font-semibold text-text-primary transition hover:bg-[#2d302b] disabled:opacity-40"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* Scrollable Cue List */}
                <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
                  {demo.cues.map((cue, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={cue.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`w-full rounded-lg border p-2.5 text-left transition ${
                          isCurrent
                            ? "border-amber-brand/45 bg-amber-soft/75"
                            : "border-transparent bg-bg-card hover:border-border-strong"
                        }`}
                      >
                        <div
                          className={`font-mono text-[10px] font-semibold ${
                            isCurrent ? "text-amber-brand" : "text-text-muted"
                          }`}
                        >
                          {cue.time}
                        </div>
                        <div
                          className="mt-0.5 leading-snug text-text-primary"
                          style={{ fontSize: `${listOrigSize}px` }}
                        >
                          {cue.original}
                        </div>
                        <div
                          className="mt-0.5 leading-snug text-text-secondary"
                          style={{ fontSize: `${Math.max(10.5, listOrigSize - 0.5)}px` }}
                        >
                          {cue.translation}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              /* AI Summary Tab */
              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="flex items-center justify-between border-b border-border-subtle px-3 py-2">
                  <span className="font-mono text-[11px] font-medium text-amber-brand">
                    {demo.summaryTitle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-md bg-bg-elevated px-2.5 py-1 text-[11px] font-medium text-text-primary transition hover:bg-[#2e312c]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>{demo.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{demo.copySummary}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex-1 space-y-3 overflow-y-auto p-3 text-left text-xs leading-relaxed">
                  <ul className="space-y-2 text-text-primary">
                    {demo.summaryBullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-brand" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-border-subtle pt-3">
                    <div className="space-y-1.5">
                      {demo.summaryHighlights.map((h, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            const target = demo.cues.findIndex(
                              (c) => c.time === h.time,
                            );
                            if (target !== -1) setActiveIndex(target);
                            setTab("subtitles");
                          }}
                          className="flex w-full items-start gap-2 rounded-md bg-bg-card px-2.5 py-1.5 text-left transition hover:bg-bg-elevated"
                        >
                          <span className="font-mono text-[10.5px] font-semibold text-amber-brand">
                            {h.time}
                          </span>
                          <span className="text-[11.5px] text-text-secondary">
                            {h.text}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
