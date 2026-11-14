import { CalendarDays } from "lucide-react";
import { company } from "@/content/site";
/** Renders the booking iframe from site.ts (company.bookingUrl), or a styled fallback. */
export function SchedulingEmbed({ title = "Book a strategy call" }: { title?: string }) {
  if (company.bookingUrl) {
    return <iframe src={company.bookingUrl} title={title} loading="lazy" className="h-[680px] w-full rounded-md border border-taupe/60 bg-ivory" />;
  }
  return (
    <div className="rounded-md border border-dashed border-taupe p-8 text-center">
      <CalendarDays aria-hidden className="mx-auto size-8 text-ink" />
      <p className="mt-4 font-display text-2xl text-ink">{title}</p>
      <p className="mt-2 text-sm text-muted-foreground">Scheduling calendar will appear here.</p>
      <p className="mt-4 inline-block rounded-full bg-muted px-3 py-1 text-xs text-ink">Add your booking link (Calendly / Cal.com) in <code>src/content/site.ts → company.bookingUrl</code></p>
    </div>
  );
}
