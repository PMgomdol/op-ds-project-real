/**
 * CSS 커스텀 프로퍼티를 resolve하는 유틸리티.
 * 서버/클라이언트 환경 모두 안전하게 동작합니다.
 */

/** CSS 변수명을 var() 형식으로 래핑합니다. */
export function cssVar(name: string): string {
  const prefixed = name.startsWith("--") ? name : `--${name}`;
  return `var(${prefixed})`;
}

/** 런타임에 CSS 커스텀 프로퍼티 값을 가져옵니다 (클라이언트 전용). */
export function resolveToken(tokenName: string): string {
  if (typeof window === "undefined") return "";
  const name = tokenName.startsWith("--") ? tokenName : `--${tokenName}`;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** 토큰 이름 배열을 { key: value } 맵으로 resolve합니다. */
export function resolveTokens(tokenNames: string[]): Record<string, string> {
  if (typeof window === "undefined") {
    return Object.fromEntries(tokenNames.map((n) => [n, ""]));
  }
  const style = getComputedStyle(document.documentElement);
  return Object.fromEntries(
    tokenNames.map((n) => {
      const name = n.startsWith("--") ? n : `--${n}`;
      return [n, style.getPropertyValue(name).trim()];
    })
  );
}
