import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type AudioPlayerProps = {
  src: string | null;
  fallbackDuration?: number;
  label?: string;
  note?: string;
};

const WAVE_BARS = [
  24, 42, 30, 56, 78, 48, 36, 62, 85, 54,
  40, 28, 68, 92, 60, 44, 72, 38, 52, 80,
  64, 34, 50, 74, 90, 46, 32, 66, 58, 42,
  76, 88, 52, 36, 60, 48, 70, 30, 44, 26,
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  src,
  fallbackDuration = 154,
  label = "A little voice from me.",
  note = "Side A · for you",
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(fallbackDuration);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(fallbackDuration);
  }, [src, fallbackDuration]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !src) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSeek = (index: number) => {
    const audio = audioRef.current;
    if (!audio || !src || !duration) return;
    const ratio = (index + 1) / WAVE_BARS.length;
    const target = ratio * duration;
    audio.currentTime = target;
    setCurrentTime(target);
  };

  const progress = duration > 0 ? Math.min(currentTime / duration, 1) : 0;

  return (
    <div className="rounded-2xl border border-border bg-card/80 p-5 shadow-paper md:p-6">
      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
        />
      )}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        {/* Bìa đĩa mini */}
        <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-[#243044] p-2 text-center text-[#f4efe6] shadow-inner">
          <span className="font-type text-[10px] uppercase tracking-[0.2em] opacity-80">
            Side A
          </span>
        </div>

        {/* Nội dung & điều khiển */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-type text-[11px] uppercase tracking-[0.18em] text-foreground/85">
              {label}
            </span>
            <span className="font-type text-xs text-muted-foreground">
              {note}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!src}
              aria-label={isPlaying ? "Pause voice letter" : "Play voice letter"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isPlaying ? (
                <Pause className="size-4 fill-current" />
              ) : (
                <Play className="ml-0.5 size-4 fill-current" />
              )}
            </button>

            <div className="flex-1">
              <div
                className="flex h-9 items-center gap-[3px]"
                role="slider"
                aria-label="Audio progress"
                aria-valuemin={0}
                aria-valuemax={Math.round(duration)}
                aria-valuenow={Math.round(currentTime)}
              >
                {WAVE_BARS.map((height, i) => {
                  const barRatio = (i + 1) / WAVE_BARS.length;
                  const active = barRatio <= progress;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSeek(i)}
                      style={{ height: `${height}%` }}
                      className={`flex-1 rounded-full transition-colors ${
                        active ? "bg-foreground" : "bg-taupe/45 hover:bg-taupe/75"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-1.5 flex items-center justify-between font-type text-xs tabular-nums text-muted-foreground">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
