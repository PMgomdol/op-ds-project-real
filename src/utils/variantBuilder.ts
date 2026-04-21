/**
 * BEM + op- 접두사 기반 클래스 조합 유틸리티.
 *
 * 네이밍 컨벤션: .op-{block}___{element}--{modifier}
 */

type ClassValue = string | boolean | null | undefined;

/** 거짓값을 필터링하고 클래스 문자열로 합칩니다. */
export function cx(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

interface BemOptions {
  block: string;
  element?: string;
  modifiers?: Record<string, boolean | string | undefined | null>;
  extra?: string;
}

/**
 * BEM 클래스를 생성합니다.
 *
 * @example
 * bem({ block: "btn", modifiers: { filled: true, disabled: false } })
 * // => "op-btn op-btn--filled"
 *
 * bem({ block: "btn", element: "label", modifiers: { disabled: true } })
 * // => "op-btn__label op-btn__label--disabled"
 */
export function bem({ block, element, modifiers, extra }: BemOptions): string {
  const base = element ? `op-${block}__${element}` : `op-${block}`;

  const modifierClasses = modifiers
    ? Object.entries(modifiers)
        .filter(([, value]) => Boolean(value))
        .map(([key, value]) =>
          typeof value === "string" ? `${base}--${value}` : `${base}--${key}`
        )
    : [];

  return cx(base, ...modifierClasses, extra);
}
