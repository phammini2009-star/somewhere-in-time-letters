import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/** A polaroid-style frame. Shows a quiet placeholder until a photograph is added. */
export function Polaroid({
  src,
  alt,
  caption,
  date,
  frame,
  shape = "portrait",
  focus,
  className,
}: {
  src: string | null;
  alt: string;
  caption: string;
  date?: string;
  /** Contact-sheet frame number, e.g. "03A". */
  frame: string;
  shape?: "portrait" | "landscape" | undefined;
  /** CSS object-position for the photograph. */
  focus?: string | undefined;
  className?: string;
}) {
  return (
    <figure className={cn("grain bg-paper p-3 pb-5 shadow-paper ring-1 ring-taupe/30 md:p-4 md:pb-6", className)}>
      <div className={cn("relative overflow-hidden bg-secondary", shape === "landscape" ? "aspect-[3/2]" : "aspect-[4/5]")}>
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            style={focus ? { objectPosition: focus } : undefined}
            className="absolute inset-0 size-full object-cover sepia-[0.15]"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_90%_at_30%_15%,oklch(0.86_0.03_82),oklch(0.76_0.035_78))] text-ink/70">
            <ImageIcon aria-hidden className="size-7" strokeWidth={1.25} />
            <span className="type-caption text-[10px]">Photograph {frame}</span>
          </div>
        )}
        {date && (
          <span className="absolute bottom-2 right-2.5 font-type text-[11px] tracking-wider text-[oklch(0.78_0.12_65)] [text-shadow:0_0_6px_oklch(0.6_0.15_50/0.6)]">
            {date}
          </span>
        )}
        <span aria-hidden className="type-caption absolute left-2.5 top-2 text-[9px] text-paper/90 mix-blend-difference">
          {frame}
        </span>
      </div>
      <figcaption className="mt-4 text-center font-type text-sm leading-snug text-foreground">{caption}</figcaption>
    </figure>
  );
}

/** A strip of contact-sheet film, used as a section ornament. */
export function FilmStrip({ frames = 6, className }: { frames?: number; className?: string }) {
  return (
    <div aria-hidden className={cn("rounded-[3px] bg-ink px-2 py-2", className)}>
      <div className="sprockets opacity-70" />
      <div className="my-1.5 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${frames}, minmax(0, 1fr))` }}>
        {Array.from({ length: frames }, (_, i) => (
          <div key={i} className="relative aspect-[3/2] rounded-[1px] bg-[oklch(0.5_0.03_70)]">
            <span className="absolute bottom-0.5 left-1 font-type text-[8px] text-starlight/90">
              {String(i + 1).padStart(2, "0")}A
            </span>
          </div>
        ))}
      </div>
      <div className="sprockets opacity-70" />
    </div>
  );
}
