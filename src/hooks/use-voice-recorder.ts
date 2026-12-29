import { useCallback, useEffect, useRef, useState } from "react";

export type VoiceClip = { blob: Blob; url: string; seconds: number; name: string; source: "recorded" | "uploaded" };

const MAX_SECONDS = 5 * 60;

/** Records from the microphone with MediaRecorder and hands back a playable clip. */
export function useVoiceRecorder(onClip: (clip: VoiceClip) => void) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const startedAt = useRef(0);
  const timer = useRef<number | null>(null);

  const cleanup = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    recorder.current = null;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const stop = useCallback(() => {
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
  }, []);

  const start = useCallback(async () => {
    setError(null);
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Recording is not available in this browser. You can upload an audio file instead.");
      return;
    }
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = media;
      const rec = new MediaRecorder(media);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      rec.onstop = () => {
        const length = Math.max(1, Math.round((performance.now() - startedAt.current) / 1000));
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        cleanup();
        setRecording(false);
        if (blob.size === 0) {
          setError("Nothing was recorded. Please try again.");
          return;
        }
        onClip({ blob, url: URL.createObjectURL(blob), seconds: length, name: "Voice recording", source: "recorded" });
      };
      recorder.current = rec;
      startedAt.current = performance.now();
      setSeconds(0);
      setRecording(true);
      rec.start();
      timer.current = window.setInterval(() => {
        const elapsed = Math.floor((performance.now() - startedAt.current) / 1000);
        setSeconds(elapsed);
        if (elapsed >= MAX_SECONDS) stop();
      }, 250);
    } catch {
      cleanup();
      setRecording(false);
      setError("The microphone could not be reached. Please allow access, or upload an audio file instead.");
    }
  }, [cleanup, onClip, stop]);

  return { recording, seconds, error, start, stop, maxSeconds: MAX_SECONDS };
}
