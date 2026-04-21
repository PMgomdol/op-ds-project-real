import type React from "react";

export type RadioSize = "sm" | "md" | "lg";

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: RadioSize;
  label?: string;
  helperText?: string;
}
