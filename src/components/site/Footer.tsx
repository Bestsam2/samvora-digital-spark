import { Link } from "@tanstack/react-router";
import { company, services } from "@/content/site";
import { navItems } from "./Header";
import { Ph } from "./Placeholder";
export function Footer() {
  return (
    <footer className="on-dark bg-ink text-ivory pb-24 lg:pb-0">
      <div className="container-x grid gap-12 border-t border-ivory/10 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link to="/" className="font-display text-3xl">The Samvora</Link>
          <p className="mt-4 max-w-xs text-ivory/70">{company.tagline}.</p>
          <ul className="mt-6 space-y-1 text-sm text-ivory/80">
            <li><Ph text={company.email} /></li><li><Ph text={company.phone} /></li><li><Ph text={company.location} /></li>
          </ul>
        </div>
        <nav aria-label="Sitemap" className="md:col-span-2">
          <p className="eyebrow text-ivory/60">Sitemap</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/" className="link-underline">Home</Link></li>
            {navItems.map((n) => <li key={n.to}><Link to={n.to} className="link-underline">{n.label}</Link></li>)}
            <li><Link to="/audit" className="link-underline text-lime">Free growth audit</Link></li>
          </ul>
        </nav>
        <nav aria-label="Services" className="md:col-span-3">
          <p className="eyebrow text-ivory/60">Services</p>
          <ul className="mt-4 space-y-2 text-sm">{services.map((s) => <li key={s.slug}><Link to="/services" hash={s.slug} className="link-underline">{s.title}</Link></li>)}</ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow text-ivory/60">Social</p>
          <ul className="mt-4 space-y-2 text-sm">{company.social.map((s) => <li key={s.label}><a href={s.href} className="link-underline">{s.label}</a></li>)}</ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-ivory/10 py-6 text-xs text-ivory/60 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} The Samvora. All rights reserved.</p>
        <p>Digital growth, built to convert.</p>
      </div>
    </footer>
  );
}
