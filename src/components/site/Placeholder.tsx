import { isPlaceholder } from "@/content/site";
import { cn } from "@/lib/utils";
/** Renders text; if it's a [placeholder], styles it tidily so it reads as "to edit". */
export function Ph({ text, className }: { text: string; className?: string }) {
  if (!isPlaceholder(text)) return <span className={className}>{text}</span>;
  return <span className={cn("italic opacity-70", className)} title="Placeholder — edit in src/content/site.ts">{text}</span>;
}
