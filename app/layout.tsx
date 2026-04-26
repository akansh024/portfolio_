import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akansh Pandey | Cybersecurity Portfolio",
  description:
    "Immersive cybersecurity portfolio for Akansh Pandey, showcasing security research, penetration testing projects, and resilient systems thinking."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
