import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function StatCard({
  title,
  value,
  hint,
  action,
  className,
}: {
  title: string;
  value: string;
  hint?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-ds-lg border border-line bg-ds-page p-ds-5 shadow-ds",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-ds-3">
        <div>
          <p className="text-sm font-medium text-ink-secondary">{title}</p>
          <p className="mt-ds-1 text-2xl font-semibold tracking-tight text-ink">
            {value}
          </p>
          {hint ? (
            <p className="mt-ds-1 text-xs text-ink-tertiary">{hint}</p>
          ) : null}
        </div>
        {action}
      </div>
    </div>
  );
}
