import { cn } from "@/lib/utils";

import { Sparkle } from "./Sky";

/**
 * A letter envelope. Closed, it shows the addressed front; when `open`, it turns over,
 * the flap lifts and the letter rises out (about 1.5 seconds in all).
 */
export function Envelope({
  open,
  recipient,
  from,
  year,
  className,
}: {
  open: boolean;
  recipient: string;
  from: string;
  year: string;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-[3/2] w-full [perspective:1600px]", className)}>
      <div
        className={cn(
          "relative size-full transition-transform duration-[600ms] ease-in-out [transform-style:preserve-3d]",
          open && "[transform:rotateY(180deg)]",
        )}
      >
        {/* Front: the addressed side */}
        <div className="paper-texture absolute inset-0 overflow-hidden rounded-[6px] border border-taupe/70 bg-paper shadow-paper [backface-visibility:hidden]">
          <div aria-hidden className="absolute inset-2 rounded-[3px] border border-dashed border-taupe/50" />
          <div className="absolute right-[6%] top-[9%] w-[17%]">
            <div className="night relative aspect-[4/5] rounded-[2px] p-[8%] outline-2 outline-dashed outline-offset-2 outline-paper">
              <div className="flex size-full flex-col items-center justify-between border border-starlight/50 py-[10%] text-starlight">
                <Sparkle className="size-[34%]" />
                <span className="font-type text-[clamp(7px,1.6vw,10px)] leading-none">{year}</span>
              </div>
            </div>
          </div>
          <svg aria-hidden viewBox="0 0 120 60" className="absolute right-[18%] top-[8%] w-[30%] text-mist/70" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="30" cy="30" r="24" />
            <circle cx="30" cy="30" r="17" strokeDasharray="2 3" />
            <path d="M56 20 q8 -8 16 0 t16 0 t16 0 M56 30 q8 -8 16 0 t16 0 t16 0 M56 40 q8 -8 16 0 t16 0 t16 0" />
          </svg>
          <div className="absolute left-[9%] top-[12%]">
            <p className="type-caption text-[9px] text-muted-foreground md:text-[10px]">From</p>
            <p className="mt-1 font-type text-sm text-foreground">{from}</p>
          </div>
          <div className="absolute inset-x-[9%] bottom-[14%]">
            <p className="type-caption text-[9px] text-muted-foreground md:text-[10px]">To</p>
            <p className="mt-1 font-type text-[clamp(1.6rem,6vw,2.6rem)] leading-tight text-foreground">
              Dear {recipient},
            </p>
            <div aria-hidden className="mt-3 space-y-2">
              <div className="h-px w-3/5 bg-taupe/70" />
              <div className="h-px w-2/5 bg-taupe/70" />
            </div>
          </div>
        </div>

        {/* Back: flap, pocket and the letter inside */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="absolute inset-0 rounded-[6px] bg-[oklch(0.86_0.03_80)] shadow-paper" />
          <div
            className={cn(
              "paper-texture absolute inset-x-[6%] bottom-[6%] top-[8%] z-10 rounded-[3px] border border-taupe/50 bg-paper px-[8%] pt-[9%] shadow-paper transition-transform duration-[650ms] ease-out",
              open ? "-translate-y-[44%] delay-[950ms]" : "translate-y-0",
            )}
          >
            <p className="font-type text-[clamp(0.8rem,2.6vw,1.05rem)] text-foreground">Dear {recipient},</p>
            <div aria-hidden className="mt-[8%] space-y-[7%]">
              <div className="h-px bg-taupe/60" />
              <div className="h-px bg-taupe/60" />
              <div className="h-px w-2/3 bg-taupe/60" />
            </div>
          </div>
          <div className="paper-texture absolute inset-0 z-20 rounded-b-[6px] bg-[oklch(0.925_0.022_84)] [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]" />
          <svg aria-hidden viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 size-full text-taupe" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M0 0 L150 112 L300 0 M0 200 L112 84 M300 200 L188 84" vectorEffect="non-scaling-stroke" />
          </svg>
          <div
            className={cn(
              "absolute inset-x-0 top-0 h-[58%] origin-top transition-[transform,z-index] duration-[500ms] ease-in-out",
              open ? "z-0 delay-[500ms] [transform:rotateX(180deg)]" : "z-30",
            )}
          >
            <div className="paper-texture size-full bg-[oklch(0.9_0.026_82)] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
