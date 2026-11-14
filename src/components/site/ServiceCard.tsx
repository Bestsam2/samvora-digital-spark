import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import type { services } from "@/content/site";
import { cn } from "@/lib/utils";
export function ServiceCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `svc-${service.slug}-panel`;
  return (
    <article
      onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
      className={cn("group relative flex flex-col border-t border-taupe/50 p-6 md:p-8 transition-colors duration-500", open ? "bg-ink text-ivory on-dark" : "text-ink")}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={cn("eyebrow", open ? "text-lime" : "text-muted-foreground")}>{String(index + 1).padStart(2, "0")}</span>
        <button type="button" aria-expanded={open} aria-controls={panelId} aria-label={`${open ? "Hide" : "Show"} ${service.title} deliverables`} onClick={() => setOpen((o) => !o)} className="grid size-9 place-items-center rounded-full border border-current/30">
          <Plus aria-hidden className={cn("size-4 transition-transform duration-500", open && "rotate-45")} />
        </button>
      </div>
      <h3 className="display-md mt-10">{service.title}</h3>
      <p className={cn("mt-3 leading-relaxed", open ? "text-ivory/75" : "text-muted-foreground")}>{service.short}</p>
      <div id={panelId} className={cn("grid transition-all duration-500", open ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <ul className="space-y-2 text-sm">
            {service.deliverables.map((d) => <li key={d} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 rounded-full bg-lime shrink-0" />{d}</li>)}
          </ul>
          <Link to="/services" hash={service.slug} tabIndex={open ? 0 : -1} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-lime link-underline">
            Explore {service.title} <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
