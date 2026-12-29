import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * Play / pause / seek state for a media element. Without a real source it runs a quiet
 * stand-in timeline of `fallbackDuration` seconds, so the interface behaves the same
 * while the real video or recording is still to come.
 */
export function usePlayback(
  ref: RefObject<HTMLMediaElement | null>,
  { hasSource, fallbackDuration }: { hasSource: boolean; fallbackDuration: number },
) {
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [mediaDuration, setMediaDuration] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const frame = useRef<number | null>(null);
  const last = useRef(0);

  const duration =
    hasSource && mediaDuration !== null && Number.isFinite(mediaDuration) && mediaDuration > 0
      ? mediaDuration
      : fallbackDuration;

  // Real media element.
  useEffect(() => {
    const el = ref.current;
    if (!hasSource || !el) return;
    setFailed(false);
    const onTime = () => setCurrent(el.currentTime);
    const onMeta = () => setMediaDuration(el.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setPlaying(false);
      setCurrent(0);
      el.currentTime = 0;
    };
    const onError = () => {
      setPlaying(false);
      setFailed(true);
    };
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("durationchange", onMeta);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("ended", onEnd);
    el.addEventListener("error", onError);
    if (el.readyState >= 1) onMeta();
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("durationchange", onMeta);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("ended", onEnd);
      el.removeEventListener("error", onError);
    };
  }, [hasSource, ref]);

  // Stand-in timeline.
  useEffect(() => {
    if (hasSource || !playing) return;
    last.current = performance.now();
    const tick = (now: number) => {
      const delta = (now - last.current) / 1000;
      last.current = now;
      setCurrent((c) => {
        const next = c + delta;
        if (next >= fallbackDuration) {
          setPlaying(false);
          return 0;
        }
        return next;
      });
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, [hasSource, playing, fallbackDuration]);

  const toggle = useCallback(() => {
    const el = ref.current;
    if (hasSource && el) {
      if (el.paused) void el.play().catch(() => setFailed(true));
      else el.pause();
      return;
    }
    setPlaying((p) => !p);
  }, [hasSource, ref]);

  const seek = useCallback(
    (seconds: number) => {
      const next = Math.min(Math.max(seconds, 0), duration);
      const el = ref.current;
      if (hasSource && el) el.currentTime = next;
      setCurrent(next);
    },
    [duration, hasSource, ref],
  );

  return { playing, current, duration, progress: duration > 0 ? current / duration : 0, toggle, seek, failed };
}
