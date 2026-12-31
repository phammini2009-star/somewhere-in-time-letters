import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { FilmStrip, Polaroid } from "@/components/story/Polaroid";
import { Divider, Eyebrow, Reveal, Scene, SectionHeading, StoryLink } from "@/components/story/Shell";
import { letter } from "@/content/letter";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/memories")({
  head: () => ({
    meta: [
      { title: "A few things I want to keep — Somewhere in Time" },
      { name: "description", content: "Little memories, lasting moments." },
      { property: "og:title", content: "A few things I want to keep — Somewhere in Time" },
      { property: "og:description", content: "Little memories, lasting moments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Memories,
});

const tilts = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2", "-rotate-[1.5deg]"];

function Memories() {
  return (
    <Scene chapter={3}>
      <div className="relative z-10 mx-auto w-full max-w-[900px] px-6 pb-24 pt-12 md:px-10 md:pt-16">
        <SectionHeading
          eyebrow="A few things I want to keep"
          title={
            <>
              Little memories,
              <br />
              lasting moments.
            </>
          }
          lead="Some moments may seem ordinary, but they become special when I look back at them."
        />

        <div className="mt-12 flex items-center gap-5">
          <FilmStrip frames={letter.memories.length + 2} className="w-full max-w-[340px] -rotate-1" />
          <Eyebrow className="hidden sm:block">MỘT CHÚT ẢNH Ạ · ROLL 01 · {letter.year}</Eyebrow>
        </div>

        <ol className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {letter.memories.map((memory, i) => {
            const frame = `${String(i + 1).padStart(2, "0")}A`;
            const flipped = i % 2 === 1;
            return (
              <li key={i}>
                <Reveal className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                  <Polaroid
                    src={memory.src}
                    alt={memory.alt}
                    caption={memory.caption}
                    date={memory.date}
                    frame={frame}
                    shape={memory.shape}
                    focus={memory.focus}
                    className={cn(
                      "mx-auto w-full max-w-[320px] md:col-span-5 md:max-w-none",
                      tilts[i % tilts.length],
                      flipped ? "md:col-start-8 md:row-start-1" : "md:col-start-1",
                    )}
                  />
                  <div className={cn("md:col-span-6 md:row-start-1", flipped ? "md:col-start-1" : "md:col-start-7")}>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-5xl font-light text-taupe">{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden className="h-px flex-1 bg-border" />
                      <Eyebrow>{memory.date}</Eyebrow>
                    </div>
                    <p className="mt-5 font-type text-lg leading-relaxed text-foreground">{memory.note}</p>
                    <p className="mt-4 text-sm text-muted-foreground">Frame {frame}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-24 md:mt-32">
          <Divider />
          <blockquote className="mx-auto mt-12 max-w-2xl text-balance text-center font-type text-2xl leading-relaxed text-foreground md:text-3xl">
            “Maybe memories are just little pieces of time we choose to keep.”
          </blockquote>
          <div className="mt-12 flex justify-center">
            <Button asChild variant="story" size="story" className="w-full sm:w-auto">
              <StoryLink to="/voice">Continue reading</StoryLink>
            </Button>
          </div>
        </Reveal>
      </div>
    </Scene>
  );
}
