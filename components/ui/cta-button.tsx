import Link from "next/link";
import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

type CtaButtonProps = PropsWithChildren<{
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}>;

export function CtaButton({
  href,
  variant = "primary",
  className,
  children
}: CtaButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full border px-6 py-3 text-sm font-medium tracking-[0.16em] uppercase backdrop-blur-xl transition duration-300",
        variant === "primary" &&
          "border-white/20 bg-white/12 text-white shadow-[0_18px_40px_rgba(9,24,48,0.34)] hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/18",
        variant === "secondary" &&
          "border-white/12 bg-white/6 text-slate-100 hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/10",
        variant === "ghost" &&
          "border-white/0 bg-white/0 text-slate-300 hover:-translate-y-0.5 hover:border-white/10 hover:bg-white/6 hover:text-white",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.16)_35%,transparent_58%)] opacity-0 transition duration-500 group-hover:translate-x-4 group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </Link>
  );
}
