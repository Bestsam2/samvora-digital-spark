import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="container-x pt-36 pb-16 md:pt-48 md:pb-24">
      <Reveal>
        <p className="eyebrow text-muted-foreground flex items-center gap-3"><span aria-hidden className="size-2 rounded-full bg-lime ring-1 ring-ink/20" />{eyebrow}</p>
        <h1 id="page-title" className="display-xl mt-6 max-w-6xl text-ink">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground">{intro}</p>}
        {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
      </Reveal>
    </section>
  );
}
