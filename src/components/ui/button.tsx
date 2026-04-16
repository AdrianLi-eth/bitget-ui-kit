import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "link";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<
  ButtonVariant,
  string
> = {
  primary:
    "bg-brand text-ink-inverse shadow-ds hover:bg-brand-hover active:scale-[0.99] disabled:bg-brand-disabled disabled:text-ink-inverse/80",
  secondary:
    "bg-ds-subtle text-ink border border-line hover:bg-ds-muted active:scale-[0.99] disabled:opacity-50",
  ghost:
    "bg-transparent text-ink hover:bg-ds-subtle active:scale-[0.99] disabled:opacity-50",
  danger:
    "bg-danger text-ink-inverse shadow-ds hover:bg-danger-hover active:scale-[0.99] disabled:opacity-50",
  link: "bg-transparent text-brand underline-offset-4 hover:underline p-0 h-auto disabled:opacity-50",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-ds-3 text-sm rounded-ds-sm gap-ds-1",
  md: "h-10 px-ds-4 text-sm rounded-ds-md gap-ds-2",
  lg: "h-11 px-ds-6 text-base rounded-ds-md gap-ds-2",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        variants[variant],
        variant !== "link" && sizes[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
