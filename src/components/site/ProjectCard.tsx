import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { projects } from "@/content/site";
import { cn } from "@/lib/utils";
import { Ph } from "./Placeholder";
export function ProjectCard({ project, tall, alt }: { project: (typeof projects)[number]; tall?: boolean; alt?: boolean }) {
  return (
    <article className="group">
      <Link to="/work/$slug" params={{ slug: project.slug }} className="block" aria-label={`View case study: ${project.name} (${project.category})`}>
        <div role="img" aria-label={`${project.category} project image placeholder`} className={cn("relative overflow-hidden rounded-md", alt ? "bg-plate-alt" : "bg-plate", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]" />
          <span className="eyebrow absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1.5 text-ivory backdrop-blur">{project.category}</span>
          <span className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-lime text-ink opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"><ArrowUpRight aria-hidden className="size-5" /></span>
          <span className="font-display absolute bottom-4 left-5 text-ivory/30 text-6xl md:text-8xl leading-none select-none" aria-hidden>{project.category[0]}</span>
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-taupe/50 pb-5">
          <h3 className="display-md text-2xl md:text-3xl text-ink"><Ph text={project.name} /></h3>
          <span className="text-sm text-muted-foreground"><Ph text={project.client} /></span>
        </div>
        <p className="mt-3 text-muted-foreground"><Ph text={project.summary} /></p>
      </Link>
    </article>
  );
}
