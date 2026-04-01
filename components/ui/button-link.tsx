import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.22em] uppercase transition duration-300",
        variant === "primary"
          ? "border-brand-gold bg-brand-gold text-white hover:bg-brand-ink hover:border-brand-ink"
          : "border-brand-line bg-brand-white text-brand-ink hover:border-brand-gold hover:text-brand-gold",
        className,
      )}
    >
      {children}
    </Link>
  );
}
