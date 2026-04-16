import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Separator({
  orientation = "horizontal",
  className,
  ...props
}: HTMLAttributes<HTMLHRElement> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <hr
      className={cn(
        "border-0 bg-line",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}
