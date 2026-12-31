import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Constellation, Moon, Starfield } from "@/components/story/Sky";
import { Scene, StoryLink } from "@/components/story/Shell";
import { VideoFrame } from "@/components/story/VideoFrame";
import { letter } from "@/content/letter";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hello, it’s me — Somewhere in Time" },
      { name: "description", content: "A little memory from 2026. Before you read this, let me tell you a little story." },
      { property: "og:title", content: "Hello, it’s me — Somewhere in Time" },
      { property: "og:description", content: "A little memory from 2026. Before you read this, let me tell you a little story." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Introduction,
});

function Introduction() {
  return (
    <Scene tone="night" chapter={1}>
      <Starfield />
      <Moon phase="crescent" className="absolute right-[8%] top-24 w-12 md:right-[12%] md:top-28 md:w-16" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1120px] items-center gap-12 px-6 pb-16 pt-14 md:px-10 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:pb-20 lg:pt-8">
        <div>
          <p className="type-caption animate-rise text-starlight [animation-delay:300ms]">
            A little memory from {letter.year}
          </p>
          <h1 className="mt-6 animate-rise text-[3.25rem] font-light leading-[0.98] [animation-delay:500ms] md:text-7xl lg:text-[5.5rem]">
            Hello,
            <br />
            it’s me - Minnie 
          </h1>
          <Constellation className="mt-8 w-48 animate-rise [animation-delay:800ms] md:w-64" />
          <p className="mt-8 max-w-sm animate-rise text-lg leading-relaxed text-muted-foreground [animation-delay:1000ms]">
            Before you read this, let me tell you a little story.
          </p>
          <div className="mt-10 hidden animate-rise [animation-delay:1300ms] lg:block">
            <Button asChild variant="story" size="story">
              <StoryLink to="/letter">Tiếp nè</StoryLink>
            </Button>
          </div>
        </div>

        <div className="animate-rise [animation-delay:900ms]">
          <VideoFrame
            src={letter.intro.videoSrc}
            poster={letter.intro.videoPoster}
            placeholderDuration={letter.intro.placeholderDuration}
            title="Ha’s introduction video"
            className="lg:rotate-[1.2deg]"
          />
          <p className="mt-5 text-center font-type text-sm text-muted-foreground">Press play and take your time. Thank for watching my video :33</p>
          <div className="mt-8 lg:hidden">
            <Button asChild variant="story" size="story" className="w-full">
              <StoryLink to="/letter">Tiếp nè</StoryLink>
            </Button>
          </div>
        </div>
      </div>
    </Scene>
  );
}
