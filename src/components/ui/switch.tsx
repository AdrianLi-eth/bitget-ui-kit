"use client";

import { cn } from "@/lib/cn";

export function Switch({
  checked,
  onCheckedChange,
  id,
  disabled,
  className,
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
  id?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onCheckedChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 rounded-full border border-line transition-colors",
        checked ? "bg-brand" : "bg-ds-subtle",
        disabled && "opacity-50",
        className,
      )}
    >
      <span
        className={cn(
          "pointer-events-none block h-5 w-5 translate-x-0.5 rounded-full bg-always-white shadow transition-transform",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}
