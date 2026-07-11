import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";
import { useMagnetic } from "@/hooks/useMagnetic";

type Variant = "gold" | "ghost" | "ghost-dark";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

export function MagneticButton({
  variant = "gold",
  children,
  className = "",
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useMagnetic<HTMLButtonElement>(0.3);
  const cls = variant === "gold" ? "btn btn-gold" : variant === "ghost" ? "btn btn-ghost" : "btn btn-ghost-dark";
  return (
    <button ref={ref} className={`${cls} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function MagneticLink({
  variant = "gold",
  children,
  className = "",
  to,
  href,
  ...rest
}: BaseProps & { to?: string; href?: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const ref = useMagnetic<HTMLAnchorElement>(0.3);
  const cls = variant === "gold" ? "btn btn-gold" : variant === "ghost" ? "btn btn-ghost" : "btn btn-ghost-dark";
  if (to) {
    return (
      <Link to={to} className={`${cls} ${className}`} ref={ref as never}>
        {children}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href} className={`${cls} ${className}`} {...rest}>
      {children}
    </a>
  );
}
