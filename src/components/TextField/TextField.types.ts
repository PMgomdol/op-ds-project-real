import type React from "react";

export type TextFieldVariant = "outlined" | "filled";
export type TextFieldSize = "sm" | "md" | "lg";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant?: TextFieldVariant;
  size?: TextFieldSize;
  label?: string;
  helperText?: string;
  error?: boolean;
  errorText?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  fullWidth?: boolean;
  required?: boolean;
  disabled?: boolean;
}
