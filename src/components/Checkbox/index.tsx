"use client";

import React from "react";
import type { CheckboxProps } from "./Checkbox.types";
import styles from "./Checkbox.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      size = "md",
      label,
      helperText,
      disabled = false,
      indeterminate = false,
      id,
      className,
      ...rest
    },
    forwardedRef,
  ) {
    const innerRef = React.useRef<HTMLInputElement | null>(null);
    const reactId = React.useId();
    const inputId = id ?? `op-cb-${reactId}`;
    const helperId = `${inputId}-helper`;

    const setRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        innerRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef],
    );

    React.useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = indeterminate;
    }, [indeterminate]);

    const rootClassName = cn(
      styles["op-cb"],
      styles[`op-cb--${size}`],
      disabled && styles["op-cb--disabled"],
      className,
    );

    return (
      <label htmlFor={inputId} className={rootClassName}>
        <input
          {...rest}
          ref={setRef}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          aria-describedby={helperText ? helperId : undefined}
          className={styles["op-cb__input"]}
        />
        <span className={styles["op-cb__box"]} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            className={cn(styles["op-cb__check"], styles["op-cb__check--checked"])}
          >
            <path d="M5 12.5l5 5 9-10" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className={cn(styles["op-cb__check"], styles["op-cb__check--indeterminate"])}
          >
            <path d="M6 12h12" />
          </svg>
        </span>
        {(label || helperText) && (
          <span className={styles["op-cb__content"]}>
            {label && <span className={styles["op-cb__label"]}>{label}</span>}
            {helperText && (
              <span id={helperId} className={styles["op-cb__helper"]}>
                {helperText}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);

export type { CheckboxProps } from "./Checkbox.types";
