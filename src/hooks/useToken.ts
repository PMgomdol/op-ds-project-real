"use client";

import { useEffect, useState } from "react";

/**
 * CSS 커스텀 프로퍼티 값을 런타임에 resolve합니다.
 * SSR-safe: hydration 전에는 fallback을 반환합니다.
 */
export function useToken(tokenName: string, fallback = ""): string {
  const [value, setValue] = useState(fallback);

  useEffect(() => {
    const resolved = getComputedStyle(document.documentElement)
      .getPropertyValue(tokenName)
      .trim();
    setValue(resolved || fallback);
  }, [tokenName, fallback]);

  return value;
}

/**
 * 여러 토큰을 한 번에 resolve합니다.
 */
export function useTokens(
  tokens: Record<string, string>
): Record<string, string> {
  const [values, setValues] = useState(tokens);

  useEffect(() => {
    const style = getComputedStyle(document.documentElement);
    const resolved = Object.fromEntries(
      Object.entries(tokens).map(([key, name]) => [
        key,
        style.getPropertyValue(name).trim() || name,
      ])
    );
    setValues(resolved);
  }, [JSON.stringify(tokens)]);

  return values;
}
