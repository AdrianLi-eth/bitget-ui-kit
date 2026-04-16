import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Slider = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "range", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-2 w-full cursor-pointer appearance-none rounded-full bg-ds-subtle accent-brand",
      "[&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:shadow",
      className,
    )}
    {...props}
  />
));
Slider.displayName = "Slider";
