import { Pause, Play } from "lucide-react";
import { useRef } from "react";

import { usePlayback } from "@/hooks/use-playback";
import { formatTime } from "@/lib/reply-schema";
import { cn } from "@/lib/utils";

import { SeekBar } from "./SeekBar";
import { Sparkle } from "./Sky";

/** A video inside a strip of vintage film. Shows a placeholder frame until `src` is set. */
export function VideoFrame({
  src,
  poster,
  placeholderDuration,
  title,
  className,
}: {
  src: string | null;
  poster?: string | null;
  placeholderDuration: number;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const { playing, current, duration, progress, toggle, seek, failed } = usePlayback(ref, {
    hasSource: src !== null,
    fallbackDuration: placeholderDuration,
  });

  return (
    <figure className={cn("relative", className)}>
      <div className="rounded-[6px] bg-[oklch(0.2_0.02_250)] p-3 shadow-lift ring-1 ring-cream/10 md:p-4">
        <div aria-hidden className="sprockets mb-3 opacity-80" />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[oklch(0.27_0.035_248)]">
          {src ? (
            <video
              ref={ref}
              src={src}
              {...(poster ? { poster } : {})}
              playsInline
              preload="none"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_30%_20%,oklch(0.5_0.045_244/0.7),transparent_65%),linear-gradient(to_bottom,oklch(0.3_0.04_248),oklch(0.24_0.03_250))]" />
              <div
                className={cn(
                  "absolute -inset-y-10 left-1/4 w-1/2 bg-[radial-gradient(closest-side,oklch(0.841_0.045_83.9/0.5),transparent)] blur-2xl",
                  playing ? "animate-leak" : "opacity-30",
                )}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end px-4 pb-[17%] text-center md:pb-[16%]">
                <p className="font-type text-sm text-cream/90">A personal introduction from Ha</p>
                <p className="type-caption mt-1 text-[10px] text-cream/70 md:mt-2 md:text-xs">video placeholder</p>
              </div>
            </div>
          )}

          <div aria-hidden className="type-caption pointer-events-none absolute inset-x-3 top-3 flex justify-between text-[10px] text-starlight/90">
            <span className="flex items-center gap-1.5">
              <span className={cn("size-1.5 rounded-full bg-starlight", playing && "animate-twinkle [animation-duration:1.6s]")} />
              {playing ? "Playing" : "Reel 01"}
            </span>
            <span>Ha · 2026</span>
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
            className="group absolute inset-0 flex items-center justify-center focus-visible:outline-hidden"
          >
            <span
              className={cn(
                "flex size-14 items-center justify-center rounded-full border border-cream/50 bg-cream/10 text-cream backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-cream/20 group-focus-visible:ring-2 group-focus-visible:ring-starlight md:size-20",
                playing && "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
              )}
            >
              {playing ? <Pause className="size-6" /> : <Play className="size-6 translate-x-0.5" />}
            </span>
          </button>

          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-[oklch(0.15_0.02_250/0.85)] to-transparent px-3 pb-3 pt-8">
            <SeekBar current={current} duration={duration} onSeek={seek} label={`${title} progress`} className="flex-1 py-2">
              <div className="h-[3px] overflow-hidden rounded-full bg-cream/25">
                <div className="h-full bg-starlight" style={{ width: `${progress * 100}%` }} />
              </div>
            </SeekBar>
            <span className="font-type text-[11px] tabular-nums text-cream/90">
              {formatTime(current)} / {formatTime(duration)}
            </span>
          </div>
        </div>
        <div aria-hidden className="sprockets mt-3 opacity-80" />
      </div>
      <Sparkle className="absolute -right-2 -top-3 size-4 text-starlight" />
      {failed && (
        <p role="alert" className="mt-3 text-center text-sm text-muted-foreground">
          The video could not be played. Please try again in a moment.
        </p>
      )}
    </figure>
  );
}
