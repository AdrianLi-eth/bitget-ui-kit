import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Avatar({
  src,
  alt,
  fallback,
  className,
  size = "md",
}: {
  src?: string | null;
  alt: string;
  fallback: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-ds-subtle font-medium text-ink",
        size === "sm" && "h-8 w-8 text-xs",
        size === "md" && "h-10 w-10 text-sm",
        size === "lg" && "h-12 w-12 text-base",
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- demo-friendly; swap for next/image when domains are known
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span aria-hidden>{fallback.slice(0, 2).toUpperCase()}</span>
      )}
    </span>
  );
}

export function AvatarGroup({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex -space-x-2 *:ring-2 *:ring-ds-page", className)}
      {...props}
    />
  );
}
