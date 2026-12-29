import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Confirmation, JournalTextarea, QuestionCard, VoiceRecorder } from "@/components/story/Reply";
import { Divider, Scene, SectionHeading, StoryLink } from "@/components/story/Shell";
import { letter } from "@/content/letter";
import type { VoiceClip } from "@/hooks/use-voice-recorder";
import { supabase } from "@/integrations/supabase/client";
import { prepareVoiceUpload, sendReply } from "@/lib/replies.functions";
import {
  hasSomethingToSend,
  MAX_ANSWER_LENGTH,
  MAX_LETTER_LENGTH,
  voiceExtensionFor,
} from "@/lib/reply-schema";

export const Route = createFileRoute("/reply")({
  head: () => ({
    meta: [
      { title: "Now, it’s your turn — Somewhere in Time" },
      { name: "description", content: "I would love to hear your thoughts. Take your time. There is no right or wrong answer." },
      { property: "og:title", content: "Now, it’s your turn — Somewhere in Time" },
      { property: "og:description", content: "I would love to hear your thoughts. Take your time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: YourTurn,
});

const DRAFT_KEY = "somewhere-in-time:reply-draft";
type Answers = [string, string, string];

function YourTurn() {
  const [answers, setAnswers] = useState<Answers>(["", "", ""]);
  const [note, setNote] = useState("");
  const [clip, setClip] = useState<VoiceClip | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);

  const prepare = useServerFn(prepareVoiceUpload);
  const send = useServerFn(sendReply);

  // Keep what he has written if the page is closed by accident.
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(window.localStorage.getItem(DRAFT_KEY) ?? "null");
      if (saved && typeof saved === "object") {
        const draft = saved as { answers?: unknown; note?: unknown };
        if (Array.isArray(draft.answers) && draft.answers.length === 3 && draft.answers.every((a) => typeof a === "string")) {
          setAnswers(draft.answers as Answers);
        }
        if (typeof draft.note === "string") setNote(draft.note);
      }
    } catch {
      // A broken draft is simply ignored.
    }
    setDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (!draftLoaded || sent) return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, note }));
    } catch {
      // Storage may be unavailable; the form still works.
    }
  }, [answers, note, draftLoaded, sent]);

  // A gentle reminder disappears as soon as he starts writing or recording.
  useEffect(() => {
    setMessage(null);
  }, [answers, note, clip]);

  const mutation = useMutation({
    mutationFn: async () => {
      let voicePath: string | null = null;
      if (clip) {
        const upload = await prepare({ data: { extension: voiceExtensionFor(clip.blob.type, clip.source === "uploaded" ? clip.name : undefined) } });
        const { error } = await supabase.storage
          .from("voice-replies")
          .uploadToSignedUrl(upload.path, upload.token, clip.blob, { contentType: clip.blob.type || "audio/webm" });
        if (error) throw new Error("upload");
        voicePath = upload.path;
      }
      return send({ data: { answers, letter: note, voicePath } });
    },
    onSuccess: (result) => {
      if (!result.ok) {
        setMessage(result.message);
        return;
      }
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Nothing to clear.
      }
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: (error) => {
      setMessage(
        error instanceof Error && error.message === "upload"
          ? "Your voice recording could not be sent. Please check your connection and try again."
          : "Your letter could not be sent just now. Please try again.",
      );
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    if (!hasSomethingToSend({ answers, letter: note, hasVoice: clip !== null })) {
      setMessage("Write a few words, or record your voice, before sending.");
      return;
    }
    mutation.mutate();
  }

  function setAnswer(index: number, value: string) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? value : a)) as Answers);
  }

  if (sent) {
    return (
      <Scene chapter={5}>
        <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-6rem)] w-full max-w-[760px] items-center px-6 py-16 md:px-10">
          <Confirmation
            action={
              <Button asChild variant="story" size="story" className="w-full sm:w-auto">
                <StoryLink to="/closing">One last thing</StoryLink>
              </Button>
            }
          >
            Your words have found their way to me. Thank you for taking the time to write back.
          </Confirmation>
        </div>
      </Scene>
    );
  }

  const busy = mutation.isPending;

  return (
    <Scene chapter={5}>
      <form onSubmit={onSubmit} noValidate className="relative z-10 mx-auto w-full max-w-[760px] px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <SectionHeading
          eyebrow="Your turn"
          title="Now, it’s your turn."
          lead="I would love to hear your thoughts. Take your time. There is no right or wrong answer."
        />
        <p className="mt-6 -rotate-1 font-type text-sm text-mist">answer as many or as few as you like ↓</p>

        <div className="mt-10 space-y-6 md:space-y-8">
          {letter.questions.map((question, i) => (
            <QuestionCard key={i} number={`Question ${String(i + 1).padStart(2, "0")}`} question={<span lang="vi">{question}</span>}>
              {(id) => (
                <JournalTextarea
                  id={id}
                  value={answers[i] ?? ""}
                  onChange={(e) => setAnswer(i, e.target.value)}
                  maxLength={MAX_ANSWER_LENGTH}
                  disabled={busy}
                  placeholder="write here…"
                />
              )}
            </QuestionCard>
          ))}

          <Divider className="py-4" />

          <QuestionCard number="Anything else" question="A letter of your own" hint="optional — anything the questions did not ask.">
            {(id) => (
              <JournalTextarea
                id={id}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={MAX_LETTER_LENGTH}
                disabled={busy}
                placeholder="Dear Ha,"
                className="min-h-56"
              />
            )}
          </QuestionCard>

          <VoiceRecorder clip={clip} onChange={setClip} disabled={busy} />
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <div aria-live="polite" className="min-h-6">
            {message && <p className="text-sm font-medium text-destructive">{message}</p>}
          </div>
          <Button type="submit" variant="story" size="story" disabled={busy} className="w-full sm:w-auto sm:min-w-56">
            {busy ? (
              <>
                <Loader2 className="animate-spin" /> Sending…
              </>
            ) : (
              "Send your letter"
            )}
          </Button>
          <StoryLink
            to="/closing"
            className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline-offset-4 transition-colors duration-200 hover:text-foreground hover:underline"
          >
            Not ready to write? Continue without replying
          </StoryLink>
        </div>
      </form>
    </Scene>
  );
}
