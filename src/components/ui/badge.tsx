import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const styles = {
  default: "border-line bg-ds-subtle text-ink",
  brand: "border-brand/30 bg-brand-soft text-brand",
  success:
    "border-success/30 bg-[var(--ds-color-function-success-soft)] text-success",
  warning:
    "border-warning/30 bg-[var(--ds-color-function-warning-soft)] text-[color:var(--ds-color-function-warning)]",
  danger: "border-danger/30 bg-[var(--ds-color-function-trade-sell-brand-soft)] text-danger",
  outline: "border-line bg-transparent text-ink-secondary",
} as const;

export type BadgeVariant = keyof typeof styles;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-ds-sm border px-ds-2 py-0.5 text-xs font-medium",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
