import type React from "react";

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: CheckboxSize;
  label?: string;
  helperText?: string;
  indeterminate?: boolean;
}
