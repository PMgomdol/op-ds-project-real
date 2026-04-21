import type React from "react";

export type SwitchSize = "sm" | "md" | "lg";
export type SwitchLabelPosition = "left" | "right";

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: SwitchSize;
  label?: string;
  helperText?: string;
  labelPosition?: SwitchLabelPosition;
}
