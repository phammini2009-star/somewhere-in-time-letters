import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Constellation, Moon, Starfield } from "@/components/story/Sky";
import { Scene } from "@/components/story/Shell";
import { letter } from "@/content/letter";

export const Route = createFileRoute("/closing")({
  head: () => ({
    meta: [
      { title: "Until we meet again — Somewhere in Time" },
      { name: "description", content: "Thank you for being here. Some moments stay with us, even after time passes." },
      { property: "og:title", content: "Until we meet again — Somewhere in Time" },
      { property: "og:description", content: "Thank you for being here. Some moments stay with us, even after time passes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Closing,
});

function Closing() {
  const lines = letter.closing;
  // Counts through the lines one at a time; `lines.length` is the final message.
  const [step, setStep] = useState(0);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setCalm(true);
  }, []);

  const final = calm || step >= lines.length;

  return (
    <Scene tone="night" className="flex flex-col">
      <Starfield shootingStar />
      <Moon className="absolute left-1/2 top-[9%] w-28 -translate-x-1/2 md:top-[8%] md:w-40" />
      <Constellation shape="dipper" className="absolute -left-10 bottom-[16%] w-56 opacity-60 md:left-[8%] md:w-72" />
      <Constellation className="absolute -right-8 top-[40%] w-48 opacity-50 md:right-[8%] md:w-64" />

      <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-6 pb-10 pt-[38vh] text-center md:pt-[34vh]">
        <div aria-live="polite" className="flex min-h-[15rem] flex-col items-center justify-start">
          {calm && (
            <div className="mb-10 space-y-3">
              {lines.map((line) => (
                <p key={line} className="text-pretty font-type text-base text-muted-foreground md:text-lg">
                  {line}
                </p>
              ))}
            </div>
          )}
          {!final && (
            <p
              key={step}
              onAnimationEnd={() => setStep((s) => s + 1)}
              className="max-w-xl animate-line text-balance font-display text-2xl font-light leading-snug md:text-4xl"
            >
              {lines[step]}
            </p>
          )}
          {final && (
            <>
              <h1 className="animate-rise text-balance text-[2.75rem] font-light leading-[1.05] [animation-duration:1.5s] md:text-7xl">
                Until we meet again.
              </h1>
              <p className="mt-8 animate-rise font-type text-xl text-starlight [animation-delay:1.4s] [animation-duration:1.5s] md:text-2xl">
                With love, {letter.from} ♡
              </p>
            </>
          )}
        </div>
      </div>

      <footer className="type-caption relative z-10 pb-8 text-center text-[11px] text-muted-foreground">
        Somewhere in Time · {letter.year}
      </footer>
    </Scene>
  );
}
