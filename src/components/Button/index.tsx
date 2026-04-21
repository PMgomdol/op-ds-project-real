"use client";

import React from "react";
import type { ButtonProps } from "./Button.types";
import styles from "./Button.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  variant = "filled",
  size = "md",
  disabled = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  iconOnly = false,
  fullWidth = false,
  children,
  className,
  type = "button",
  "aria-label": ariaLabel,
  ...rest
}: ButtonProps) {
  if (
    process.env.NODE_ENV !== "production" &&
    iconOnly &&
    !ariaLabel
  ) {
    // eslint-disable-next-line no-console
    console.warn("Button: iconOnly 버튼에는 aria-label이 필요합니다.");
  }

  const isInteractionDisabled = disabled || loading;

  const rootClassName = cn(
    styles["op-btn"],
    styles[`op-btn--${variant}`],
    styles[`op-btn--${size}`],
    fullWidth && styles["op-btn--full-width"],
    iconOnly && styles["op-btn--icon-only"],
    loading && styles["op-btn--loading"],
    isInteractionDisabled && styles["op-btn--disabled"],
    className,
  );

  return (
    <button
      {...rest}
      type={type}
      className={rootClassName}
      disabled={isInteractionDisabled}
      aria-disabled={isInteractionDisabled || undefined}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
    >
      {leadingIcon && !iconOnly && (
        <span className={styles["op-btn__icon"]} aria-hidden="true">
          {leadingIcon}
        </span>
      )}

      {iconOnly ? (
        <span className={styles["op-btn__icon"]} aria-hidden="true">
          {children ?? leadingIcon ?? trailingIcon}
        </span>
      ) : (
        children != null && (
          <span className={styles["op-btn__label"]}>{children}</span>
        )
      )}

      {trailingIcon && !iconOnly && (
        <span className={styles["op-btn__icon"]} aria-hidden="true">
          {trailingIcon}
        </span>
      )}

      {loading && (
        <span
          className={styles["op-btn__spinner"]}
          role="status"
          aria-label="로딩 중"
        />
      )}
    </button>
  );
}

export type { ButtonProps } from "./Button.types";
