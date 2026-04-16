import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Accordion({
  items,
  className,
}: {
  items: { id: string; title: string; content: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-line rounded-ds-lg border border-line", className)}>
      {items.map((item) => (
        <details key={item.id} className="group bg-ds-page">
          <summary className="cursor-pointer list-none px-ds-4 py-ds-3 text-sm font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-center justify-between gap-ds-2">
              {item.title}
              <span className="text-ink-tertiary transition-transform group-open:rotate-180">
                ▾
              </span>
            </span>
          </summary>
          <div className="border-t border-line px-ds-4 py-ds-3 text-sm text-ink-secondary">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
