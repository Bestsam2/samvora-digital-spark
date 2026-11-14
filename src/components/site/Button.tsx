import { Link, type LinkProps } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = cva(
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none min-h-12 px-6",
  {
    variants: {
      variant: {
        primary: "bg-lime text-ink hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_var(--lime)]",
        secondary: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
        dark: "bg-ink text-ivory hover:bg-ink-soft hover:-translate-y-0.5",
        ghostLight: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);
type Common = VariantProps<typeof buttonStyles> & { children: ReactNode; className?: string; arrow?: boolean };
type AsLink = Common & { to: LinkProps["to"]; hash?: string; href?: never };
type AsA = Common & { href: string; to?: never };
type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never };

export function Button(props: AsLink | AsA | AsButton) {
  const { variant, className, children, arrow } = props;
  const cls = cn(buttonStyles({ variant }), className);
  const inner = (<>{children}{arrow && <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}</>);
  if ("to" in props && props.to) return <Link to={props.to} hash={props.hash} className={cls}>{inner}</Link>;
  if ("href" in props && props.href) return <a href={props.href} className={cls}>{inner}</a>;
  const { variant: _v, className: _c, children: _ch, arrow: _a, ...rest } = props as AsButton;
  return <button {...rest} className={cls}>{inner}</button>;
}
