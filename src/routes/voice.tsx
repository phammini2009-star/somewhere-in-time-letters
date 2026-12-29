import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { AudioPlayer } from "@/components/story/AudioPlayer";
import { Constellation } from "@/components/story/Sky";
import { Divider, Eyebrow, Scene, StoryLink } from "@/components/story/Shell";
import { letter } from "@/content/letter";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/voice")({
  head: () => ({
    meta: [
      { title: "Dear anh, — Somewhere in Time" },
      { name: "description", content: "A little voice from me. You can listen first, or read along with me." },
      { property: "og:title", content: "Dear anh, — Somewhere in Time" },
      { property: "og:description", content: "A little voice from me. You can listen first, or read along with me." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VoiceLetter,
});

function VoiceLetter() {
  const { voice } = letter;
  const [open, setOpen] = useState(true);

  return (
    <Scene chapter={4}>
      <Constellation
        shape="dipper"
        className="pointer-events-none absolute -right-10 top-28 w-64 text-mist opacity-60 md:right-[6%] md:w-80"
      />

      <article className="relative z-10 mx-auto w-full max-w-[760px] px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <Eyebrow>Voice letter · {letter.year}</Eyebrow>
        <h1 className="mt-5 text-[3.25rem] font-light leading-none text-foreground md:text-7xl">{voice.greeting}</h1>
        <p lang="vi" className="mt-8 max-w-xl font-display text-xl leading-relaxed text-foreground md:text-2xl">
          {voice.opening}
        </p>

        <div className="mt-12">
          <AudioPlayer
            src={voice.audioSrc}
            fallbackDuration={voice.placeholderDuration}
            label="A little voice from me."
            note="Side A · for you"
          />
          <p className="mt-4 font-type text-sm text-muted-foreground">You can listen first, or read along with me.</p>
        </div>

        <div className="mt-14 space-y-7 border-l border-taupe/60 pl-6 md:pl-8">
          {voice.paragraphs.map((p, i) => (
            <p key={i} className="max-w-[60ch] text-lg leading-[1.85] text-foreground">
              {p}
            </p>
          ))}
          <p className="font-type text-base text-muted-foreground">— {letter.from}</p>
        </div>

        <Collapsible open={open} onOpenChange={setOpen} className="mt-16 rounded-xl border border-border bg-card shadow-paper">
          <CollapsibleTrigger className="flex min-h-14 w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left transition-colors duration-200 hover:bg-foreground/[0.03] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:px-7">
            <span>
              <span className="type-caption block text-muted-foreground">Transcript</span>
              <span className="mt-1 block text-sm text-foreground">{open ? "Hide the written words" : "Read the written words"}</span>
            </span>
            <ChevronDown aria-hidden className={cn("size-5 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180")} />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ol className="space-y-5 border-t border-border px-5 py-6 md:px-7 md:py-8">
              {voice.transcript.map((line, i) => (
                <li key={i} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3">
                  <span className="pt-1 font-type text-xs tabular-nums text-muted-foreground">{line.time}</span>
                  <p
                    lang={i === 0 ? "vi" : undefined}
                    className={cn(
                      "text-base leading-relaxed text-foreground",
                      line.style === "typed" && "font-type",
                      line.style === "highlight" &&
                        "-mx-2 rounded-sm bg-starlight/45 box-decoration-clone px-2 py-1 font-type",
                    )}
                  >
                    {line.text}
                  </p>
                </li>
              ))}
            </ol>
          </CollapsibleContent>
        </Collapsible>

        <Divider className="mt-16" />
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="font-type text-sm text-muted-foreground">I have said my part.</p>
          <Button asChild variant="story" size="story" className="w-full sm:w-auto">
            <StoryLink to="/reply">It’s your turn</StoryLink>
          </Button>
        </div>
      </article>
    </Scene>
  );
}
