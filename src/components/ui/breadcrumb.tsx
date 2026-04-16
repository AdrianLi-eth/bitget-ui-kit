import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/cn";

export function Breadcrumb({
  items,
  className,
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-ink-secondary", className)}>
      <ol className="flex flex-wrap items-center gap-ds-2">
        {items.map((item, i) => (
          <Fragment key={`${item.label}-${i}`}>
            {i > 0 ? (
              <span className="text-ink-tertiary" aria-hidden>
                /
              </span>
            ) : null}
            <li className="min-w-0">
              {item.href ? (
                <Link
                  href={item.href}
                  className="truncate text-ink-secondary hover:text-ink hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate font-medium text-ink" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
