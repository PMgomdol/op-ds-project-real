import type React from "react";

export type ChipVariant = "assist" | "filter" | "input" | "suggestion";
export type ChipSize = "sm" | "md";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ChipVariant;
  size?: ChipSize;
  selected?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  onDelete?: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}
