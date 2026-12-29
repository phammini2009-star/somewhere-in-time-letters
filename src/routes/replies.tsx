import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Lock } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AudioPlayer } from "@/components/story/AudioPlayer";
import { Divider, Eyebrow, Scene, SectionHeading } from "@/components/story/Shell";
import { letter } from "@/content/letter";
import { getReplies, lockReplies, unlockReplies } from "@/lib/replies.functions";

export const Route = createFileRoute("/replies")({
  loader: () => getReplies(),
  head: () => ({
    meta: [
      { title: "Letters back to me — Somewhere in Time" },
      { name: "description", content: "A private page." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Somewhere in Time" },
      { property: "og:description", content: "A private page." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Replies,
  errorComponent: RepliesError,
  notFoundComponent: () => <Notice title="Nothing here" body="This page does not exist." />,
});

function Notice({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <Scene>
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-16">
        <Eyebrow>Somewhere in Time · private</Eyebrow>
        <h1 className="mt-5 text-4xl font-light text-foreground">{title}</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">{body}</p>
        {action && <div className="mt-8">{action}</div>}
      </div>
    </Scene>
  );
}

function RepliesError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Notice
      title="This page didn’t load"
      body="Something went wrong while opening your letters. Please try again."
      action={
        <Button
          variant="story"
          size="story"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Try again
        </Button>
      }
    />
  );
}

function UnlockForm() {
  const router = useRouter();
  const unlock = useServerFn(unlockReplies);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: (value: string) => unlock({ data: { password: value } }),
    onSuccess: async (result) => {
      if (result.ok) await router.invalidate();
      else setError(result.message);
    },
    onError: () => setError("Something went wrong. Please try again."),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length === 0) {
      setError("Please enter your password.");
      return;
    }
    mutation.mutate(password);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="replies-password">Password</Label>
        <Input
          id="replies-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12 bg-paper text-base"
        />
      </div>
      <p aria-live="polite" className="min-h-5 text-sm text-destructive">
        {error}
      </p>
      <Button type="submit" variant="story" size="story" disabled={mutation.isPending} className="w-full">
        {mutation.isPending ? <Loader2 className="animate-spin" /> : <Lock />} Open my letters
      </Button>
    </form>
  );
}

function Replies() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const lock = useServerFn(lockReplies);
  const lockMutation = useMutation({ mutationFn: () => lock(), onSuccess: () => router.invalidate() });

  if (data.status === "setup") {
    return (
      <Notice
        title="Almost ready"
        body="This is where the letters written back to you will appear. It opens once a password of at least 12 characters has been chosen for it."
      />
    );
  }

  if (data.status === "locked") {
    return <Notice title="Letters back to me" body="This page is only for Ha." action={<UnlockForm />} />;
  }

  const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" });

  return (
    <Scene>
      <div className="relative z-10 mx-auto w-full max-w-[760px] px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <div className="flex items-start justify-between gap-4">
          <SectionHeading
            eyebrow="Somewhere in Time · private"
            title="Letters back to me"
            lead={
              data.replies.length === 0
                ? "No letter has arrived yet. When he writes back, it will be waiting here."
                : `${data.replies.length} ${data.replies.length === 1 ? "letter has" : "letters have"} found their way to you.`
            }
          />
          <Button variant="storyGhost" size="sm" onClick={() => lockMutation.mutate()} disabled={lockMutation.isPending} className="mt-1 h-10 shrink-0 px-4">
            <Lock /> Lock
          </Button>
        </div>

        <div className="mt-12 space-y-10">
          {data.replies.map((reply) => (
            <article key={reply.id} className="rounded-xl border border-border bg-card p-5 shadow-paper md:p-8">
              <Eyebrow>
                <time dateTime={reply.createdAt} suppressHydrationWarning>
                  {dateFormat.format(new Date(reply.createdAt))}
                </time>
              </Eyebrow>
              <dl className="mt-6 space-y-7">
                {letter.questions.map((question, i) => (
                  <div key={i}>
                    <dt lang="vi" className="font-display text-base text-muted-foreground">
                      {question}
                    </dt>
                    <dd className="mt-2 whitespace-pre-wrap font-display text-lg leading-relaxed text-foreground">
                      {reply.answers[i] || <span className="font-type text-sm text-muted-foreground">— left blank —</span>}
                    </dd>
                  </div>
                ))}
              </dl>
              {reply.letter && (
                <>
                  <Divider className="my-8" />
                  <Eyebrow>His letter</Eyebrow>
                  <p className="mt-4 whitespace-pre-wrap font-display text-lg leading-relaxed text-foreground">{reply.letter}</p>
                </>
              )}
              {reply.voiceUrl && (
                <AudioPlayer compact src={reply.voiceUrl} fallbackDuration={1} label="His voice message" className="mt-8 bg-paper/70 shadow-none" />
              )}
            </article>
          ))}
        </div>
      </div>
    </Scene>
  );
}
