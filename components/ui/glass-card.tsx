import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = PropsWithChildren<{
  className?: string;
}>;

export function GlassCard({ className, children }: GlassCardProps) {
  return <div className={cn("glass-panel ops-panel relative rounded-[32px]", className)}>{children}</div>;
}
