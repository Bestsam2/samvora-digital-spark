import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Quote } from "lucide-react";
import { serviceTitle } from "@/content/site";
import { cn } from "@/lib/utils";
import { Ph } from "./Placeholder";
import { Reveal } from "./Reveal";

export function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-taupe/60 pl-5">
      <p className="font-display text-5xl md:text-6xl text-ink leading-none"><Ph text={value} /></p>
      <p className="mt-3 text-sm text-muted-foreground"><Ph text={label} /></p>
    </div>
  );
}

export function ProcessSteps({ steps, dark }: { steps: { title: string; body: string }[]; dark?: boolean }) {
  return (
    <ol className="grid gap-px md:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 100} className={cn("border-t pt-6 md:pr-8", dark ? "border-ivory/20" : "border-taupe/60")}>
          <span className={cn("eyebrow", dark ? "text-lime" : "text-muted-foreground")}>Step {String(i + 1).padStart(2, "0")}</span>
          <h3 className={cn("display-md mt-4", dark ? "text-ivory" : "text-ink")}>{s.title}</h3>
          <p className={cn("mt-3 leading-relaxed", dark ? "text-ivory/70" : "text-muted-foreground")}>{s.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function TestimonialCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-md border border-ivory/15 p-8 md:p-10">
      <Quote aria-hidden className="size-8 text-lime" />
      <blockquote className="font-display mt-8 text-2xl md:text-3xl leading-snug text-ivory"><Ph text={quote} /></blockquote>
      <figcaption className="mt-10 text-sm text-ivory/70"><Ph text={name} className="block font-semibold text-ivory" /> <Ph text={role} /></figcaption>
    </figure>
  );
}

export function TeamCard({ name, role, index }: { name: string; role: string; index: number }) {
  return (
    <article className="group lift">
      <div role="img" aria-label={`Portrait placeholder for ${name}`} className={cn("aspect-[3/4] rounded-md", index % 2 ? "bg-plate-alt" : "bg-plate")} />
      <h3 className="mt-4 font-semibold text-ink"><Ph text={name} /></h3>
      <p className="text-sm text-muted-foreground"><Ph text={role} /></p>
    </article>
  );
}

export function ProblemCard({ problem, solution, services, index }: { problem: string; solution: string; services: readonly string[]; index: number }) {
  return (
    <article className="grid gap-4 border-t border-taupe/60 py-8 md:grid-cols-12 md:gap-8">
      <span className="eyebrow text-muted-foreground md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="display-md text-ink md:col-span-5">{problem}</h3>
      <div className="md:col-span-6">
        <p className="flex gap-3 text-lg leading-relaxed text-ink"><ArrowRight aria-hidden className="mt-1.5 size-5 shrink-0" />{solution}</p>
        <ServiceTags services={services} className="mt-4 pl-8" />
      </div>
    </article>
  );
}

export function ServiceTags({ services, className, dark }: { services: readonly string[]; className?: string; dark?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Related services">
      {services.map((s) => (
        <li key={s}><Link to="/services" hash={s} className={cn("inline-block rounded-full border px-3 py-1 text-xs font-medium transition-colors", dark ? "border-ivory/25 text-ivory hover:bg-lime hover:text-ink hover:border-lime" : "border-taupe text-ink hover:bg-ink hover:text-ivory")}>{serviceTitle(s)}</Link></li>
      ))}
    </ul>
  );
}

export function InsightCard({ slug, title, category, excerpt, readTime }: { slug: string; title: string; category: string; excerpt: string; readTime: string }) {
  return (
    <article className="group h-full">
      <Link to="/insights/$slug" params={{ slug }} className="flex h-full flex-col border-t border-taupe/60 pt-6">
        <div className="flex justify-between text-xs"><span className="eyebrow text-ink">{category}</span><span className="text-muted-foreground">{readTime} read</span></div>
        <h3 className="display-md mt-6 text-ink"><span className="link-underline">{title}</span></h3>
        <p className="mt-4 text-muted-foreground leading-relaxed">{excerpt}</p>
        <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">Read article <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </Link>
    </article>
  );
}

export function CheckList({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => <li key={i} className={cn("flex gap-3", dark ? "text-ivory/85" : "text-ink")}><Check aria-hidden className={cn("mt-0.5 size-5 shrink-0", dark ? "text-lime" : "text-ink")} />{i}</li>)}
    </ul>
  );
}
