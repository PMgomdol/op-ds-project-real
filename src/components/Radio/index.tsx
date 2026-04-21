"use client";

import React from "react";
import type { RadioProps } from "./Radio.types";
import styles from "./Radio.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio(
    {
      size = "md",
      label,
      helperText,
      disabled = false,
      id,
      className,
      ...rest
    },
    ref,
  ) {
    const reactId = React.useId();
    const inputId = id ?? `op-radio-${reactId}`;
    const helperId = `${inputId}-helper`;

    const rootClassName = cn(
      styles["op-radio"],
      styles[`op-radio--${size}`],
      disabled && styles["op-radio--disabled"],
      className,
    );

    return (
      <label htmlFor={inputId} className={rootClassName}>
        <input
          {...rest}
          ref={ref}
          id={inputId}
          type="radio"
          disabled={disabled}
          aria-describedby={helperText ? helperId : undefined}
          className={styles["op-radio__input"]}
        />
        <span className={styles["op-radio__circle"]} aria-hidden="true">
          <span className={styles["op-radio__dot"]} />
        </span>
        {(label || helperText) && (
          <span className={styles["op-radio__content"]}>
            {label && <span className={styles["op-radio__label"]}>{label}</span>}
            {helperText && (
              <span id={helperId} className={styles["op-radio__helper"]}>
                {helperText}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

export type { RadioProps } from "./Radio.types";
