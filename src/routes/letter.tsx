import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Envelope } from "@/components/story/Envelope";
import { Sparkle } from "@/components/story/Sky";
import { Scene, SectionHeading, useStoryNavigate } from "@/components/story/Shell";
import { letter } from "@/content/letter";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: "Before the year ends… — Somewhere in Time" },
      { name: "description", content: "There is something I want to tell you. A letter written just for you." },
      { property: "og:title", content: "Before the year ends… — Somewhere in Time" },
      { property: "og:description", content: "There is something I want to tell you. A letter written just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OpenTheLetter,
});

function OpenTheLetter() {
  const [open, setOpen] = useState(false);
  const go = useStoryNavigate();
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  function openLetter() {
    if (open) return;
    setOpen(true);
    // Turn (0.6s), flap (0.5s), letter (0.65s) — then a breath before the next page.
    timer.current = window.setTimeout(() => go("/memories"), 2500);
  }

  return (
    <Scene chapter={2}>
      <div className="relative z-10 mx-auto flex w-full max-w-[820px] flex-col items-center px-6 pb-20 pt-10 text-center md:px-10 md:pt-12">
        <SectionHeading
          align="center"
          eyebrow={`December ${letter.year}`}
          title="Before the year ends…"
          lead="There is something I want to tell you."
        />

        <div className="relative mt-40 w-full max-w-[460px] md:mt-44">
          <Sparkle className="absolute -left-4 -top-8 size-4 text-mist md:-left-12" />
          <Sparkle className="absolute -right-3 top-1/3 size-2.5 text-taupe md:-right-10" />
          <Sparkle className="absolute -bottom-8 left-1/4 size-3 text-taupe" />
          <p className="absolute -right-2 -top-10 rotate-6 font-type text-sm text-mist md:-right-24">
            for your eyes only
          </p>
          <Envelope open={open} recipient={letter.recipient} from={letter.from} year={letter.year} />
        </div>

        <p className="mt-12 font-type text-sm text-muted-foreground">A letter written just for you.</p>
        <Button
          type="button"
          variant="story"
          size="story"
          onClick={openLetter}
          disabled={open}
          className="mt-6 w-full max-w-xs disabled:opacity-70 sm:w-auto"
        >
          {open ? "Opening…" : "Open my letter"}
        </Button>
      </div>
    </Scene>
  );
}
