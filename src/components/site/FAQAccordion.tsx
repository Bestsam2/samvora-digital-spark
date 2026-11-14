import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="border-b border-taupe/60">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="border-t border-taupe/60">
            <h3>
              <button type="button" id={`${base}-b${i}`} aria-expanded={isOpen} aria-controls={`${base}-p${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg md:text-xl font-semibold text-ink">
                {it.q}<Plus aria-hidden className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-45")} />
              </button>
            </h3>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} hidden={!isOpen} className="pb-6 pr-10 max-w-3xl text-muted-foreground leading-relaxed">{it.a}</div>
          </div>
        );
      })}
    </div>
  );
}
