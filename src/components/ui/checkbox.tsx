import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Checkbox = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    type="checkbox"
    className={cn(
      "h-4 w-4 shrink-0 rounded-ds-sm border-line text-brand focus:ring-2 focus:ring-brand/30",
      className,
    )}
    {...props}
  />
));
Checkbox.displayName = "Checkbox";
