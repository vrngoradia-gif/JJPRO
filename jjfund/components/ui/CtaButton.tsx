import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300";

const variants = {
  solid: "bg-accent text-white hover:bg-accent-bright shadow-[0_10px_30px_rgba(30,63,214,0.25)] hover:shadow-[0_14px_36px_rgba(30,63,214,0.35)]",
  outline: "border border-line text-paper hover:border-accent hover:text-accent-bright",
  ghost: "text-paper-dim hover:text-paper",
};

export default function CtaButton({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  external?: boolean;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
