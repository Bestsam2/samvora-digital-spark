import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
export function SectionHeading({ id, number, eyebrow, title, intro, dark, className }: { id: string; number?: string; eyebrow: string; title: ReactNode; intro?: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Reveal className={cn("grid gap-6 md:grid-cols-12 md:gap-10", className)}>
      <div className="md:col-span-3 flex items-baseline gap-4 md:flex-col md:gap-2">
        {number && <span className={cn("font-display text-5xl md:text-7xl leading-none", dark ? "text-lime" : "text-ink")}>{number}</span>}
        <span className={cn("eyebrow", dark ? "text-ivory/70" : "text-muted-foreground")}>{eyebrow}</span>
      </div>
      <div className="md:col-span-9">
        <h2 id={id} className={cn("display-lg max-w-4xl", dark ? "text-ivory" : "text-ink")}>{title}</h2>
        {intro && <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-ivory/75" : "text-muted-foreground")}>{intro}</p>}
      </div>
    </Reveal>
  );
}
