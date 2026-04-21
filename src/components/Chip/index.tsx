"use client";

import React from "react";
import type { ChipProps } from "./Chip.types";
import styles from "./Chip.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" aria-hidden="true">
    <path
      d="M5 12.5l5 5 9-10"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" aria-hidden="true">
    <path
      d="M6 6l12 12M18 6L6 18"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(function Chip(
  {
    variant = "assist",
    size = "md",
    selected = false,
    leadingIcon,
    trailingIcon,
    onDelete,
    disabled = false,
    children,
    className,
    onClick,
    onKeyDown,
    "aria-label": ariaLabel,
    ...rest
  },
  ref,
) {
  const role =
    variant === "filter" ? "checkbox" : "button";

  const handleClick: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    if (!disabled && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      e.currentTarget.click();
    }
    onKeyDown?.(e);
  };

  const rootClassName = cn(
    styles["op-chip"],
    styles[`op-chip--${variant}`],
    styles[`op-chip--${size}`],
    variant === "filter" && selected && styles["op-chip--selected"],
    disabled && styles["op-chip--disabled"],
    className,
  );

  const showCheckLeading = variant === "filter" && selected;
  const effectiveLeading = showCheckLeading ? <CheckIcon /> : leadingIcon;
  const showInputDelete = variant === "input" && typeof onDelete === "function";

  return (
    <div
      {...rest}
      ref={ref}
      role={role}
      tabIndex={disabled ? -1 : 0}
      aria-checked={variant === "filter" ? selected : undefined}
      aria-disabled={disabled || undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={rootClassName}
    >
      {effectiveLeading && (
        <span
          className={cn(styles["op-chip__icon"], styles["op-chip__icon--leading"])}
          aria-hidden="true"
        >
          {effectiveLeading}
        </span>
      )}

      {children != null && (
        <span className={styles["op-chip__label"]}>{children}</span>
      )}

      {showInputDelete ? (
        <button
          type="button"
          className={styles["op-chip__delete"]}
          onClick={(e) => {
            e.stopPropagation();
            if (!disabled) onDelete!();
          }}
          disabled={disabled}
          aria-label={ariaLabel ? `${ariaLabel} 삭제` : "삭제"}
        >
          <CloseIcon />
        </button>
      ) : (
        trailingIcon && (
          <span
            className={cn(styles["op-chip__icon"], styles["op-chip__icon--trailing"])}
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        )
      )}
    </div>
  );
});

export type { ChipProps } from "./Chip.types";
