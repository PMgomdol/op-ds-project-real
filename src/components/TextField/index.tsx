"use client";

import React from "react";
import type { TextFieldProps } from "./TextField.types";
import styles from "./TextField.module.css";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      variant = "outlined",
      size = "md",
      label,
      helperText,
      error = false,
      errorText,
      leadingIcon,
      trailingIcon,
      fullWidth = false,
      required = false,
      disabled = false,
      id,
      className,
      "aria-describedby": ariaDescribedBy,
      ...rest
    },
    ref,
  ) {
    const reactId = React.useId();
    const inputId = id ?? `op-tf-${reactId}`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const showError = error && errorText;
    const describedBy =
      cn(
        ariaDescribedBy,
        showError ? errorId : helperText ? helperId : undefined,
      ) || undefined;

    const rootClassName = cn(
      styles["op-tf"],
      styles[`op-tf--${variant}`],
      styles[`op-tf--${size}`],
      error && styles["op-tf--error"],
      disabled && styles["op-tf--disabled"],
      fullWidth && styles["op-tf--full-width"],
      className,
    );

    return (
      <div className={rootClassName}>
        {label && (
          <label htmlFor={inputId} className={styles["op-tf__label"]}>
            {label}
            {required && (
              <span className={styles["op-tf__required"]} aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className={styles["op-tf__field"]}>
          {leadingIcon && (
            <span
              className={cn(styles["op-tf__icon"], styles["op-tf__icon--leading"])}
              aria-hidden="true"
            >
              {leadingIcon}
            </span>
          )}

          <input
            {...rest}
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={error || undefined}
            aria-describedby={describedBy}
            className={styles["op-tf__input"]}
          />

          {trailingIcon && (
            <span
              className={cn(styles["op-tf__icon"], styles["op-tf__icon--trailing"])}
              aria-hidden="true"
            >
              {trailingIcon}
            </span>
          )}
        </div>

        {showError ? (
          <span id={errorId} className={styles["op-tf__error"]} role="alert">
            {errorText}
          </span>
        ) : helperText ? (
          <span id={helperId} className={styles["op-tf__helper"]}>
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);

export type { TextFieldProps } from "./TextField.types";
