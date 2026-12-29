import { Pause, Play } from "lucide-react";
import { useRef } from "react";

import { usePlayback } from "@/hooks/use-playback";
import { formatTime } from "@/lib/reply-schema";
import { cn } from "@/lib/utils";

import { SeekBar } from "./SeekBar";
import { Constellation } from "./Sky";

const BARS = 56;
/** A fixed, speech-like silhouette: the same on the server and in the browser. */
const waveform = Array.from({ length: BARS }, (_, i) => {
  const envelope = 0.55 + 0.45 * Math.sin((i / BARS) * Math.PI);
  const voice = Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.53 + 1) * 0.4);
  return Math.max(0.14, Math.min(1, envelope * (0.25 + voice * 0.85)));
});

export function AudioPlayer({
  src,
  fallbackDuration,
  label,
  note,
  compact = false,
  className,
}: {
  src: string | null;
  /** Used while there is no recording yet, or when the file does not report its length. */
  fallbackDuration: number;
  label: string;
  note?: string;
  compact?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const { playing, current, duration, progress, toggle, seek, failed } = usePlayback(ref, {
    hasSource: src !== null,
    fallbackDuration,
  });

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card shadow-paper",
        compact ? "p-4" : "p-5 md:p-7",
        className,
      )}
    >
      {src && <audio ref={ref} src={src} preload="metadata" />}
      <div className="flex items-center gap-4 md:gap-6">
        {!compact && (
          <div aria-hidden className="night relative hidden size-24 shrink-0 overflow-hidden rounded-md shadow-paper sm:block">
            <Constellation shape="orbit" className="absolute inset-2" />
            <span className="type-caption absolute inset-x-0 bottom-1.5 text-center text-[8px] text-cream/80">Side A</span>
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="type-caption min-w-0 truncate text-muted-foreground">{label}</p>
            {note && !compact && <p className="hidden shrink-0 font-type text-xs text-muted-foreground md:block">{note}</p>}
          </div>
          <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? `Pause ${label}` : `Play ${label}`}
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-200 hover:scale-105 hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5 translate-x-0.5" />}
            </button>
            <SeekBar current={current} duration={duration} onSeek={seek} label={`${label} progress`}>
              <div className={cn("flex items-center gap-[2px]", compact ? "h-9" : "h-12")}>
                {waveform.map((h, i) => (
                  <span
                    key={i}
                    className={cn(
                      "min-w-0 flex-1 rounded-full transition-colors duration-200",
                      i / BARS < progress ? "bg-primary" : "bg-taupe/70",
                      compact && i % 2 === 1 && "hidden sm:block",
                    )}
                    style={{ height: `${h * 100}%` }}
                  />
                ))}
              </div>
            </SeekBar>
          </div>
          <div className="mt-2 flex justify-between pl-16 font-type text-xs tabular-nums text-muted-foreground">
            <span>{formatTime(current)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          This recording could not be played. Please try again.
        </p>
      )}
    </div>
  );
}
