import { Link, useRouter, type LinkProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const LEAVE_MS = 550;
type To = NonNullable<LinkProps["to"]>;

/** Fades the page out, then moves on — a slow cut between scenes. */
export function useStoryNavigate() {
  const router = useRouter();
  return (to: To) => {
    document.documentElement.classList.add("story-leaving");
    window.setTimeout(() => {
      void router.navigate({ to }).finally(() => {
        window.scrollTo(0, 0);
        document.documentElement.classList.remove("story-leaving");
      });
    }, LEAVE_MS);
  };
}

type StoryLinkProps = {
  to: To;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

/** A real link that leaves with the same slow fade. */
export function StoryLink({ to, children, className, "aria-label": ariaLabel }: StoryLinkProps) {
  const go = useStoryNavigate();
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(to);
  }
  return (
    <Link to={to} onClick={handle} {...(className ? { className } : {})} {...(ariaLabel ? { "aria-label": ariaLabel } : {})}>
      {children}
    </Link>
  );
}

const chapters = ["/", "/letter", "/memories", "/voice", "/reply", "/closing"] as const;

/** One scene of the story: full height, soft fade-in, film grain. */
export function Scene({
  tone = "paper",
  chapter,
  children,
  className,
}: {
  tone?: "paper" | "night";
  /** 1–6. Omit to hide the header (the closing scene has none). */
  chapter?: number;
  children: ReactNode;
  className?: string;
}) {
  const back = chapter && chapter > 1 ? chapters[chapter - 2] : undefined;
  return (
    <main
      data-tone={tone}
      className={cn(
        "grain relative min-h-dvh animate-page-in overflow-hidden",
        tone === "night" ? "night" : "bg-background paper-texture",
        className,
      )}
    >
      {chapter !== undefined && (
        <header className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          <div className="flex min-w-0 items-center gap-4">
            {back && (
              <StoryLink
                to={back}
                aria-label="Back to the previous page"
                className="-ml-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:bg-foreground/5 hover:text-foreground"
              >
                <ArrowLeft className="size-4" />
              </StoryLink>
            )}
            <span className="type-caption truncate text-muted-foreground">Somewhere in Time</span>
          </div>
          <span className="type-caption shrink-0 text-muted-foreground">
            {String(chapter).padStart(2, "0")} <span className="opacity-50">/</span> 06
          </span>
        </header>
      )}
      {children}
    </main>
  );
}

/** Small typewritten label above a heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("type-caption text-muted-foreground", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h1 className="text-balance text-[2.5rem] font-light leading-[1.05] text-foreground md:text-6xl">{title}</h1>
      {lead && (
        <p
          className={cn(
            "mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/** Thin editorial rule with a star in the middle. */
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-4 text-taupe", className)}>
      <span className="h-px flex-1 bg-current opacity-60" />
      <svg viewBox="0 0 24 24" className="size-2.5 fill-current">
        <path d="M12 0c.7 6.6 4.4 10.300 12 12-7.600 1.700-11.300 5.400-12 12-.7-6.600-4.400-10.300-12-12 7.600-1.700 11.300-5.400 12-12z" />
      </svg>
      <span className="h-px flex-1 bg-current opacity-60" />
    </div>
  );
}

/** Reveals its children the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-[opacity,transform] duration-[1200ms] ease-out",
        state === "hidden" && "translate-y-6 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
