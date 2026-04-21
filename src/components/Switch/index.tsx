"use client";

import React from "react";
import type { SwitchProps } from "./Switch.types";
import styles from "./Switch.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(
    {
      size = "md",
      label,
      helperText,
      labelPosition = "right",
      disabled = false,
      id,
      className,
      ...rest
    },
    ref,
  ) {
    const reactId = React.useId();
    const inputId = id ?? `op-sw-${reactId}`;
    const helperId = `${inputId}-helper`;

    const rootClassName = cn(
      styles["op-sw"],
      styles[`op-sw--${size}`],
      styles[`op-sw--label-${labelPosition}`],
      disabled && styles["op-sw--disabled"],
      className,
    );

    return (
      <label htmlFor={inputId} className={rootClassName}>
        <input
          {...rest}
          ref={ref}
          id={inputId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          aria-describedby={helperText ? helperId : undefined}
          className={styles["op-sw__input"]}
        />
        <span className={styles["op-sw__track"]} aria-hidden="true">
          <span className={styles["op-sw__thumb"]} />
        </span>
        {(label || helperText) && (
          <span className={styles["op-sw__content"]}>
            {label && <span className={styles["op-sw__label"]}>{label}</span>}
            {helperText && (
              <span id={helperId} className={styles["op-sw__helper"]}>
                {helperText}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

export type { SwitchProps } from "./Switch.types";
