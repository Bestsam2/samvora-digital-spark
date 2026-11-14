import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
export const inputCls = "w-full min-h-12 rounded-md border border-taupe bg-ivory px-4 py-3 text-ink placeholder:text-muted-foreground/70 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-ink aria-[invalid=true]:border-destructive";
export function Field({ id, label, error, hint, children, className }: { id: string; label: string; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label>
      {hint && <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
export const aria = (id: string, error?: string) => ({ id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined });
