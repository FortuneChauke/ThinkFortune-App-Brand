"use client";

import React from "react";
import { useBrand } from "@/components/brand-provider";
import { BRANDS, type BrandSlug } from "@/lib/brands";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function BrandSwitcher() {
  const { brand, setBrand, scope, setScope } = useBrand();

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <div className="space-y-1">
        <Label htmlFor="brand">Brand</Label>
        <Select value={brand} onValueChange={(v) => setBrand(v as BrandSlug)}>
          <SelectTrigger id="brand" className="w-[240px]">
            <SelectValue placeholder="Select brand" />
          </SelectTrigger>
          <SelectContent>
            {Object.values(BRANDS).map((b) => (
              <SelectItem key={b.slug} value={b.slug}>
                {b.displayName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label>Scope</Label>
        <ToggleGroup
          type="single"
          value={scope}
          onValueChange={(v) => v && setScope(v as any)}
        >
          <ToggleGroupItem value="global">Global</ToggleGroupItem>
          <ToggleGroupItem value="segment">Segment</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}
