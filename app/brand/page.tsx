"use client";

import Link from "next/link";
import { BRANDS } from "@/lib/brands";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrandSwitcher } from "@/components/brand-switcher";

export default function BrandLandingPage() {
  const brands = Object.values(BRANDS);
  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-fluid-h1">ThinkFortune Ecosystem</h1>
          <p className="text-muted-foreground">
            Explore brands and switch themes globally or per segment.
          </p>
        </div>
        <BrandSwitcher />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map((b) => (
          <Card key={b.slug} className="p-6 border">
            <div data-brand={b.slug} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[color:var(--brand-primary)]" />
                <div>
                  <h3 className="text-lg font-semibold">{b.displayName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {b.shortName ?? b.slug}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground min-h-[48px]">
                {b.description}
              </p>
              <div className="flex items-center justify-between">
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href={b.route}>Open</Link>
                </Button>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[color:var(--brand-primary)]" />
                  <span className="w-5 h-5 rounded bg-[color:var(--brand-accent)]" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
