"use client";

import type { PropsWithChildren } from "react";

import { CursorGlow } from "@/components/layout/cursor-glow";
import { SiteChrome } from "@/components/layout/site-chrome";
import { SiteLoader } from "@/components/layout/site-loader";

export function SiteShell({ children }: PropsWithChildren) {
  return (
    <>
      <SiteLoader />
      <CursorGlow />
      <SiteChrome />
      {children}
    </>
  );
}
