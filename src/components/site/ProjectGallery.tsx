import { useState } from "react";
import { projectCategories, projects } from "@/content/site";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={cn("min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors", filter === c ? "border-ink bg-ink text-ivory" : "border-taupe text-ink hover:border-ink")}>{c}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} projects shown</p>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {list.map((p, i) => <Reveal key={p.slug} delay={(i % 2) * 120} className={i % 2 ? "md:mt-24" : ""}><ProjectCard project={p} tall={i % 3 === 0} alt={i % 2 === 1} /></Reveal>)}
      </div>
      {list.length === 0 && <p className="mt-12 text-muted-foreground">No projects in this category yet.</p>}
    </div>
  );
}
