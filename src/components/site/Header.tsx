import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export const navItems = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/solutions", label: "Solutions" },
  { to: "/about", label: "About" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const el = drawerRef.current!;
    const focusables = () => Array.from(el.querySelectorAll<HTMLElement>("a, button"));
    focusables()[0]?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const f = focusables(); const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; triggerRef.current?.focus(); };
  }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-all duration-500", scrolled ? "bg-ivory/90 backdrop-blur-md border-b border-taupe/40" : "bg-transparent")}>
      <div className="container-x flex h-[4.5rem] md:h-20 items-center justify-between gap-6 py-4">
        <Link to="/" className="font-display text-2xl tracking-tight text-ink" aria-label="The Samvora — home">The Samvora<span className="text-ink/40">.</span></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {navItems.map((n) => <li key={n.to}><Link to={n.to} activeProps={{ "aria-current": "page" }} className="link-underline py-1 text-ink">{n.label}</Link></li>)}
          </ul>
        </nav>
        <div className="hidden lg:block"><Button to="/audit" className="min-h-11">Get a free audit</Button></div>
        <button ref={triggerRef} type="button" className="lg:hidden grid size-11 place-items-center rounded-full border border-ink/20" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(true)}><Menu aria-hidden className="size-5" /></button>
      </div>
      {open && (
        <div id="mobile-nav" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu" className="on-dark fixed inset-0 z-50 flex flex-col bg-ink text-ivory animate-in fade-in duration-300 lg:hidden">
          <div className="container-x flex h-[4.5rem] items-center justify-between py-4">
            <span className="font-display text-2xl">The Samvora</span>
            <button type="button" className="grid size-11 place-items-center rounded-full border border-ivory/30" aria-label="Close menu" onClick={() => setOpen(false)}><X aria-hidden className="size-5" /></button>
          </div>
          <nav aria-label="Mobile" className="container-x mt-8 flex-1">
            <ul className="space-y-2">
              <li><Link to="/" className="display-md block py-2">Home</Link></li>
              {navItems.map((n) => <li key={n.to}><Link to={n.to} activeProps={{ className: "text-lime" }} className="display-md block py-2">{n.label}</Link></li>)}
            </ul>
          </nav>
          <div className="container-x pb-10"><Button to="/audit" className="w-full" arrow>Get a free growth audit</Button></div>
        </div>
      )}
    </header>
  );
}

export function MobileAuditBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/audit") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-taupe/40 bg-ivory/95 p-3 backdrop-blur lg:hidden">
      <Button to="/audit" className="w-full" arrow>Get a free audit</Button>
    </div>
  );
}
