import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Label } from "./label";

export function FormField({
  id,
  label,
  description,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  description?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-ds-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      {description ? (
        <p id={`${id}-desc`} className="text-xs text-ink-secondary">
          {description}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-err`} className="text-xs text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
