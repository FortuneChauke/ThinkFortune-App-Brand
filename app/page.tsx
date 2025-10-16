"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HomeLanding() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="container mx-auto px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex items-center justify-center">
          <Image
            src="/logo-light-and-gold.png"
            alt="ThinkFortune Co."
            width={64}
            height={64}
            className="h-14 w-auto"
            priority
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
          ThinkFortune Co.
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8">
          Explore the ThinkFortune brand design system, assets, and interactive
          guidelines.
        </p>
        <div className="flex items-center justify-center">
          <Link href="/brand" passHref>
            <Button className="px-6 py-5 text-base">View Brand Guide</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
