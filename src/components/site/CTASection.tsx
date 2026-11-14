import { Button } from "./Button";
import { Reveal } from "./Reveal";
export function CTASection({ title = "Let's find your next stage of growth.", body = "Start with a free, hand-reviewed growth audit. No obligation, no sales script — just clear findings you can act on." }: { title?: string; body?: string }) {
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-ink text-ivory section-pad">
      <Reveal className="container-x grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow text-lime">Free growth audit</p>
          <h2 id="cta-title" className="display-lg mt-6">{title}</h2>
        </div>
        <div className="md:col-span-4">
          <p className="text-ivory/75 text-lg leading-relaxed">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/audit" arrow>Get a free growth audit</Button>
            <Button to="/contact" variant="ghostLight">Talk to us</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
