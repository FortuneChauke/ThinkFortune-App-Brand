import type React from "react";
import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
// import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react";
import "./globals.css";
import "@/styles/brands/chauke-co.css";
import "@/styles/brands/thinkfortune-co.css";
import "@/styles/brands/dev-space-labs.css";
import "@/styles/brands/reserve-bank-blueprint.css";
import "@/styles/brands/tree-home-cloud.css";
import "@/styles/brands/house-of-vanity.css";
import { ToastProvider } from "@/components/toast";
import { ThemeProvider } from "@/components/theme-provider";
import { BrandProvider } from "@/components/brand-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ThinkFortune Co. - Brand Guide",
  description: "Premium brand design system",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { var k = 'theme'; var t = localStorage.getItem(k); if (!t) { t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } var d = document.documentElement; if (t === 'dark') d.classList.add('dark'); else d.classList.remove('dark'); } catch (_) {} })();`,
          }}
        />
      </head>
      <body className="h-full">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          storageKey="theme"
          enableColorScheme={false}
        >
          <BrandProvider>
            <ToastProvider>
              <Suspense fallback={null}>{children}</Suspense>
            </ToastProvider>
          </BrandProvider>
        </ThemeProvider>
        {/* <Analytics /> */}
      </body>
    </html>
  );
}
