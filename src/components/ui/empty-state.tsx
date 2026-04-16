import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-ds-lg border border-dashed border-line bg-ds-subtle/50 px-ds-8 py-ds-12 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="mb-ds-4 flex h-12 w-12 items-center justify-center rounded-full bg-ds-page text-ink-secondary shadow-ds">
          {icon}
        </div>
      ) : null}
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {description ? (
        <p className="mt-ds-2 max-w-sm text-sm text-ink-secondary">{description}</p>
      ) : null}
      {action ? <div className="mt-ds-6">{action}</div> : null}
    </div>
  );
}
