"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

export type Brand = "openpath" | "duotone";

interface BrandContextValue {
  brand: Brand;
  setBrand: (brand: Brand) => void;
}

const BrandContext = createContext<BrandContextValue>({
  brand: "openpath",
  setBrand: () => {},
});

const STORAGE_KEY = "op-brand";

export function BrandProvider({ children }: { children: React.ReactNode }) {
  // SSR-safe: mount 전에는 기본값 유지
  const [brand, setBrandState] = useState<Brand>("openpath");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Brand | null;
    const initial: Brand =
      saved === "openpath" || saved === "duotone" ? saved : "openpath";
    setBrandState(initial);
    applyBrand(initial);
    setMounted(true);
  }, []);

  const setBrand = useCallback((next: Brand) => {
    setBrandState(next);
    applyBrand(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  // hydration mismatch 방지: mount 전에는 children만 렌더
  if (!mounted) {
    return (
      <BrandContext.Provider value={{ brand: "openpath", setBrand }}>
        {children}
      </BrandContext.Provider>
    );
  }

  return (
    <BrandContext.Provider value={{ brand, setBrand }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand(): BrandContextValue {
  return useContext(BrandContext);
}

function applyBrand(brand: Brand) {
  const html = document.documentElement;
  if (brand === "duotone") {
    html.setAttribute("data-brand", "duotone");
  } else {
    html.removeAttribute("data-brand");
  }
}
