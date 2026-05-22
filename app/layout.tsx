import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { MagicCardController } from "@/components/magic-card-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: {
    default: "NTCD | PT Naga Tobing Cyber Development",
    template: "%s | NTCD"
  },
  description:
    "NTCD is a modern technology partner for software development, networking, cloud and datacenter, cyber security, and cyber academy services."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <MagicCardController />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
