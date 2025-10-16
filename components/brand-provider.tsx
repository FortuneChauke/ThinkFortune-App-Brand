"use client";

import React from "react";
import {
  BRANDS,
  DEFAULT_BRAND,
  type BrandConfig,
  type BrandSlug,
  isBrandSlug,
} from "@/lib/brands";

export type BrandScope = "global" | "segment";

type BrandContextValue = {
  brand: BrandSlug;
  setBrand: (slug: BrandSlug) => void;
  scope: BrandScope;
  setScope: (scope: BrandScope) => void;
  brandConfig: BrandConfig;
};

const BrandContext = React.createContext<BrandContextValue | undefined>(
  undefined
);

const STORAGE_KEY_BRAND = "brand";
const STORAGE_KEY_BRAND_SCOPE = "brandScope";

function getInitialBrand(): BrandSlug {
  if (typeof window === "undefined") return DEFAULT_BRAND;
  const urlBrand = new URLSearchParams(window.location.search).get("brand");
  if (urlBrand && isBrandSlug(urlBrand)) return urlBrand;
  const stored = window.localStorage.getItem(STORAGE_KEY_BRAND);
  if (stored && isBrandSlug(stored)) return stored;
  return DEFAULT_BRAND;
}

function getInitialScope(): BrandScope {
  if (typeof window === "undefined") return "global";
  const urlScope = new URLSearchParams(window.location.search).get(
    "brandScope"
  ) as BrandScope | null;
  if (urlScope === "global" || urlScope === "segment") return urlScope;
  const stored = window.localStorage.getItem(
    STORAGE_KEY_BRAND_SCOPE
  ) as BrandScope | null;
  if (stored === "global" || stored === "segment") return stored;
  return "global";
}

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrandState] = React.useState<BrandSlug>(getInitialBrand);
  const [scope, setScopeState] = React.useState<BrandScope>(getInitialScope);

  // Sync DOM attribute for global scope
  React.useEffect(() => {
    const root = document.documentElement;
    if (scope === "global") {
      root.setAttribute("data-brand", brand);
    } else {
      root.removeAttribute("data-brand");
    }
  }, [brand, scope]);

  // Persist and reflect URL changes
  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BRAND, brand);
      const url = new URL(window.location.href);
      url.searchParams.set("brand", brand);
      window.history.replaceState(null, "", url.toString());
    } catch {}
  }, [brand]);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_BRAND_SCOPE, scope);
      const url = new URL(window.location.href);
      url.searchParams.set("brandScope", scope);
      window.history.replaceState(null, "", url.toString());
    } catch {}
  }, [scope]);

  const setBrand = React.useCallback((slug: BrandSlug) => {
    if (!BRANDS[slug]) return;
    setBrandState(slug);
  }, []);

  const setScope = React.useCallback((next: BrandScope) => {
    setScopeState(next);
  }, []);

  const value: BrandContextValue = React.useMemo(
    () => ({
      brand,
      setBrand,
      scope,
      setScope,
      brandConfig: BRANDS[brand],
    }),
    [brand, setBrand, scope, setScope]
  );

  return (
    <BrandContext.Provider value={value}>{children}</BrandContext.Provider>
  );
}

export function useBrand(): BrandContextValue {
  const ctx = React.useContext(BrandContext);
  if (!ctx) {
    throw new Error("useBrand must be used within BrandProvider");
  }
  return ctx;
}
