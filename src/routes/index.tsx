import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/site/Button";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ProjectCard } from "@/components/site/ProjectCard";
import { FAQAccordion } from "@/components/site/FAQAccordion";
import { CTASection } from "@/components/site/CTASection";
import { ProblemCard, ProcessSteps, StatBlock, TeamCard, TestimonialCard } from "@/components/site/Blocks";
import { faqs, principles, problems, process, projects, services, stats, team, testimonials } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo({ title: "The Samvora — Digital growth, built to convert", description: "Websites, Shopify stores, brands and marketing systems that turn attention into revenue.", path: "/" }),
  component: Home,
});

function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="container-x pt-36 pb-20 md:pt-52 md:pb-28">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Digital growth partner</p>
          <h1 id="hero-title" className="display-xl mt-6 max-w-6xl text-ink">Digital growth, <em>built to convert.</em></h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-muted-foreground">We build websites, stores, brands and marketing systems that turn attention into revenue — for ambitious businesses that want results they can measure.</p>
          <div className="mt-10 flex flex-wrap gap-3"><Button to="/audit" arrow>Get a free growth audit</Button><Button to="/work" variant="secondary">See our work</Button></div>
        </Reveal>
        <div className="mt-20 grid grid-cols-2 gap-8 md:grid-cols-4">{stats.map((s) => <StatBlock key={s.label} {...s} />)}</div>
      </section>
      <section aria-labelledby="work-h" className="container-x section-pad border-t border-taupe/50">
        <SectionHeading id="work-h" number="01" eyebrow="Selected work" title="Work we're proud to put our name on." />
        <div className="mt-16 grid gap-10 md:grid-cols-2">{projects.slice(0, 4).map((p, i) => <Reveal key={p.slug} className={i % 2 ? "md:mt-24" : ""}><ProjectCard project={p} tall={i === 0 || i === 3} alt={i % 2 === 1} /></Reveal>)}</div>
        <div className="mt-12"><Button to="/work" variant="secondary" arrow>All projects</Button></div>
      </section>
      <section aria-labelledby="svc-h" className="container-x section-pad">
        <SectionHeading id="svc-h" number="02" eyebrow="Services" title="Everything growth needs, under one roof." />
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4">{services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}</div>
      </section>
      <section aria-labelledby="prob-h" className="container-x section-pad">
        <SectionHeading id="prob-h" number="03" eyebrow="Sound familiar?" title="The problems we're hired to fix." />
        <div className="mt-16">{problems.map((p, i) => <ProblemCard key={p.problem} index={i} {...p} />)}</div>
      </section>
      <section aria-labelledby="proc-h" className="on-dark bg-ink section-pad"><div className="container-x">
        <SectionHeading dark id="proc-h" number="04" eyebrow="Process" title="Four steps. No guesswork." />
        <div className="mt-16"><ProcessSteps dark steps={process} /></div>
        <div className="mt-20 grid gap-6 md:grid-cols-2">{testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}</div>
      </div></section>
      <section aria-labelledby="prin-h" className="container-x section-pad">
        <SectionHeading id="prin-h" number="05" eyebrow="How we work" title="Credibility, by design." />
        <div className="mt-16 grid gap-10 md:grid-cols-4">{principles.map((p) => <div key={p.title} className="border-t border-taupe/60 pt-6"><h3 className="font-semibold text-lg">{p.title}</h3><p className="mt-2 text-muted-foreground">{p.body}</p></div>)}</div>
      </section>
      <section aria-labelledby="team-h" className="container-x section-pad">
        <SectionHeading id="team-h" number="06" eyebrow="Team" title="A small senior team that does the work." intro="You work directly with the people building your growth — not account managers relaying messages." />
        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">{team.map((t, i) => <TeamCard key={i} index={i} {...t} />)}</div>
      </section>
      <section aria-labelledby="faq-h" className="container-x section-pad">
        <SectionHeading id="faq-h" number="07" eyebrow="FAQ" title="Questions, answered plainly." />
        <div className="mt-16"><FAQAccordion items={faqs} /></div>
      </section>
      <CTASection />
    </>
  );
}
