import type { KeyboardEvent, PointerEvent, ReactNode } from "react";

import { formatTime } from "@/lib/reply-schema";
import { cn } from "@/lib/utils";

/** Accessible seek surface shared by the video frame and the audio player. */
export function SeekBar({
  current,
  duration,
  onSeek,
  label,
  className,
  children,
}: {
  current: number;
  duration: number;
  onSeek: (seconds: number) => void;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  function fromPointer(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek(((e.clientX - rect.left) / rect.width) * duration);
  }
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const step = Math.max(duration / 20, 1);
    if (e.key === "ArrowRight") onSeek(current + step);
    else if (e.key === "ArrowLeft") onSeek(current - step);
    else if (e.key === "Home") onSeek(0);
    else if (e.key === "End") onSeek(duration);
    else return;
    e.preventDefault();
  }
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(current)}
      aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) fromPointer(e);
      }}
      onKeyDown={onKey}
      className={cn(
        "cursor-pointer touch-none rounded-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {children}
    </div>
  );
}
