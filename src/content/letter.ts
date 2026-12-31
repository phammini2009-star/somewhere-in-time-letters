import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/story/AudioPlayer";
import { Constellation } from "@/components/story/Sky";
import { Divider, Eyebrow, Scene, StoryLink } from "@/components/story/Shell";
import { letter } from "@/content/letter";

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
        </div>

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
};
