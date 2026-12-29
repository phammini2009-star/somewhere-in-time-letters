import { Mic, Square, Trash2, Upload } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useVoiceRecorder, type VoiceClip } from "@/hooks/use-voice-recorder";
import { formatTime, MAX_VOICE_BYTES } from "@/lib/reply-schema";
import { cn } from "@/lib/utils";

import { AudioPlayer } from "./AudioPlayer";
import { Sparkle } from "./Sky";

/** A page of a personal journal: ruled lines, soft border. */
export function JournalTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>) {
  return (
    <Textarea
      {...props}
      className={cn(
        "ruled min-h-40 resize-y rounded-md border-border bg-paper/70 px-4 py-3 font-display text-base text-foreground shadow-none placeholder:font-type placeholder:text-sm placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-ring md:text-base",
        className,
      )}
    />
  );
}

export function QuestionCard({
  number,
  question,
  hint,
  children,
}: {
  number: string;
  question: ReactNode;
  hint?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-paper md:p-8">
      <div className="flex items-center gap-3 text-muted-foreground">
        <span className="type-caption">{number}</span>
        <span aria-hidden className="h-px flex-1 bg-border" />
        <Sparkle className="size-2.5 text-taupe" />
      </div>
      <label htmlFor={id} className="mt-4 block font-display text-xl leading-snug text-foreground md:text-2xl">
        {question}
      </label>
      {hint && <p className="mt-2 font-type text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-5">{children(id)}</div>
    </section>
  );
}

export function VoiceRecorder({
  clip,
  onChange,
  disabled,
}: {
  clip: VoiceClip | null;
  onChange: (clip: VoiceClip | null) => void;
  disabled?: boolean;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const { recording, seconds, error, start, stop, maxSeconds } = useVoiceRecorder(onChange);

  function remove() {
    if (clip) URL.revokeObjectURL(clip.url);
    onChange(null);
  }

  function onFile(file: File | undefined) {
    setFileError(null);
    if (!file) return;
    if (!file.type.startsWith("audio/") && !file.type.startsWith("video/")) {
      setFileError("Please choose an audio file.");
      return;
    }
    if (file.size > MAX_VOICE_BYTES) {
      setFileError("That file is larger than 20 MB. Please choose a shorter recording.");
      return;
    }
    onChange({ blob: file, url: URL.createObjectURL(file), seconds: 0, name: file.name, source: "uploaded" });
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-paper md:p-8">
      <div className="flex items-center gap-3 text-muted-foreground">
        <span className="type-caption">Or, say it out loud</span>
        <span aria-hidden className="h-px flex-1 bg-border" />
        <Mic aria-hidden className="size-3.5" />
      </div>
      <h2 className="mt-4 text-xl text-foreground md:text-2xl">Leave me a voice message</h2>
      <p className="mt-2 font-type text-sm text-muted-foreground">
        optional — up to {Math.round(maxSeconds / 60)} minutes, only I will hear it.
      </p>

      {clip ? (
        <div className="mt-6">
          <AudioPlayer
            compact
            src={clip.url}
            fallbackDuration={clip.seconds || 1}
            label={clip.source === "recorded" ? "Your recording" : clip.name}
            className="bg-paper/70 shadow-none"
          />
          <Button type="button" variant="link" onClick={remove} disabled={disabled} className="mt-2 h-11 px-0 text-muted-foreground">
            <Trash2 /> Remove and start again
          </Button>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={recording ? stop : start}
            disabled={disabled}
            aria-pressed={recording}
            className={cn(
              "flex min-h-28 flex-col items-center justify-center gap-3 rounded-lg border px-4 py-5 text-center transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
              recording ? "border-destructive/50 bg-destructive/5" : "border-border bg-paper/70 hover:border-foreground/40",
            )}
          >
            <span
              className={cn(
                "flex size-12 items-center justify-center rounded-full text-primary-foreground",
                recording ? "bg-destructive" : "bg-primary",
              )}
            >
              {recording ? <Square className="size-4 fill-current" /> : <Mic className="size-5" />}
            </span>
            {recording ? (
              <span className="text-sm font-medium text-foreground">
                Recording <span className="font-type tabular-nums">{formatTime(seconds)}</span> — tap to stop
              </span>
            ) : (
              <span className="text-sm font-medium text-foreground">Start recording</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={disabled || recording}
            className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-input bg-transparent px-4 py-5 text-center transition-colors duration-200 hover:border-foreground/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            <span className="flex size-12 items-center justify-center rounded-full border border-border text-foreground">
              <Upload className="size-5" />
            </span>
            <span className="text-sm font-medium text-foreground">Upload an audio file</span>
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="audio/*"
            aria-label="Upload an audio file"
            className="sr-only"
            onChange={(e) => {
              onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      )}

      <div aria-live="polite">
        {(error ?? fileError) && <p className="mt-4 text-sm text-destructive">{error ?? fileError}</p>}
      </div>
    </section>
  );
}

export function Confirmation({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div role="status" className="mx-auto max-w-xl animate-rise rounded-xl border border-border bg-card px-6 py-12 text-center shadow-paper md:px-12 md:py-16">
      <div aria-hidden className="mx-auto flex w-24 items-center gap-3 text-taupe">
        <span className="h-px flex-1 bg-current" />
        <Sparkle className="size-4 text-mist" />
        <span className="h-px flex-1 bg-current" />
      </div>
      <p className="mt-8 text-balance font-display text-2xl font-light leading-snug text-foreground md:text-3xl">{children}</p>
      <p className="mt-6 font-type text-sm text-muted-foreground">— received, somewhere in time</p>
      {action && <div className="mt-10">{action}</div>}
    </div>
  );
}
