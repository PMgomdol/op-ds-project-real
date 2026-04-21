"use client";

import { useTheme } from "next-themes";
import { useBrand } from "@/providers/BrandProvider";

export type { Brand } from "@/providers/BrandProvider";

/**
 * 테마 모드(Light/Dark) + 브랜드(Openpath/Duotone) 통합 훅.
 * next-themes의 useTheme과 BrandProvider의 useBrand를 하나로 합칩니다.
 */
export function useOpTheme() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { brand, setBrand } = useBrand();

  const mode = (resolvedTheme ?? "light") as "light" | "dark";

  return {
    /** 실제 적용 중인 모드 (system 반영 후 값) */
    mode,
    /** 설정된 테마 (system | light | dark) */
    theme,
    /** 현재 브랜드 */
    brand,
    /** Light ↔ Dark 토글 */
    toggleMode: () => setTheme(mode === "dark" ? "light" : "dark"),
    /** 명시적 모드 설정 */
    setMode: (m: "light" | "dark" | "system") => setTheme(m),
    /** 브랜드 변경 */
    setBrand,
    /** CSS 커스텀 프로퍼티 값 조회 (클라이언트 전용) */
    getToken: (name: string): string => {
      if (typeof window === "undefined") return "";
      return getComputedStyle(document.documentElement)
        .getPropertyValue(`--${name}`)
        .trim();
    },
  };
}
