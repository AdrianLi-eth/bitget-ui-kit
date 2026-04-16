import { type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Lightweight tooltip using the native `title` attribute; wrap interactive controls as needed. */
export function Tooltip({
  label,
  children,
  className,
  ...rest
}: {
  label: string;
  children: ReactNode;
} & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span title={label} className={cn("cursor-help underline decoration-dotted", className)} {...rest}>
      {children}
    </span>
  );
}
