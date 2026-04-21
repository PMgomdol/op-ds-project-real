"use client";

import React from "react";
import type { IconProps, SvgIconProps } from "./Icon.types";
import styles from "./Icon.module.css";
import * as Icons from "./generated";

// ─── 생성된 아이콘 레지스트리 ────────────────────────────────────────────
// npm run generate:icons 실행 후 src/assets/icons/*.svg → 이 맵에 등록됩니다.
// 아이콘이 0개여도 generated/index.ts 는 `export {};` 로 유효한 모듈.
// ESM static import — Vite(Storybook) / Next.js 모두 호환.
// ────────────────────────────────────────────────────────────────────────
type SvgComponent = React.FC<SvgIconProps>;

const iconRegistry = Icons as unknown as Record<string, SvgComponent>;

/**
 * 아이콘 래퍼 컴포넌트.
 *
 * @example
 * // 장식용 (aria-hidden)
 * <Icon name="ChevronDown" size={20} />
 *
 * // 의미 있는 아이콘 (label 필수)
 * <Icon name="Close" size={24} label="닫기" />
 */
export function Icon({
  name,
  size = 24,
  color = "currentColor",
  className,
  label,
}: IconProps) {
  const IconComponent = iconRegistry[name];

  if (!IconComponent) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        `[Icon] "${name}" 아이콘을 찾을 수 없습니다.\n` +
          `  1. src/assets/icons/${name}.svg 파일이 있는지 확인하세요.\n` +
          `  2. npm run generate:icons 를 실행하세요.`,
      );
    }
    return null;
  }

  if (label) {
    return (
      <span
        role="img"
        aria-label={label}
        className={`${styles["op-icon"]}${className ? ` ${className}` : ""}`}
      >
        <IconComponent size={size} color={color} />
      </span>
    );
  }

  return (
    <span
      className={`${styles["op-icon"]}${className ? ` ${className}` : ""}`}
    >
      <IconComponent size={size} color={color} />
    </span>
  );
}

export type { IconProps, SvgIconProps } from "./Icon.types";
