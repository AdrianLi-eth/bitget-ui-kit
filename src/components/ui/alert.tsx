import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

const shells = {
  info: "border-brand/40 bg-brand-soft text-ink",
  success: "border-success/40 bg-[var(--ds-color-function-success-soft)] text-ink",
  warning:
    "border-warning/40 bg-[var(--ds-color-function-warning-soft)] text-ink",
  error: "border-error/40 bg-[var(--ds-color-function-trade-sell-brand-soft)] text-ink",
} as const;

export type AlertVariant = keyof typeof shells;

export function Alert({
  title,
  children,
  variant = "info",
  className,
  icon,
}: {
  title?: string;
  children?: ReactNode;
  variant?: AlertVariant;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex gap-ds-3 rounded-ds-md border px-ds-4 py-ds-3 text-sm",
        shells[variant],
        className,
      )}
    >
      {icon ? <span className="mt-0.5 shrink-0">{icon}</span> : null}
      <div className="min-w-0 space-y-ds-1">
        {title ? <p className="font-medium">{title}</p> : null}
        {children ? <div className="text-ink-secondary [&_strong]:text-ink">{children}</div> : null}
      </div>
    </div>
  );
}
