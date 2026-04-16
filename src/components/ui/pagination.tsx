import { cn } from "@/lib/cn";
import { Button } from "./button";

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  className?: string;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) =>
      p === 1 ||
      p === totalPages ||
      (p >= page - 1 && p <= page + 1),
  );

  const compact: number[] = [];
  for (let i = 0; i < pages.length; i++) {
    if (i > 0 && pages[i] - pages[i - 1] > 1) compact.push(-1);
    compact.push(pages[i]);
  }

  return (
    <nav
      className={cn("flex flex-wrap items-center gap-ds-2", className)}
      aria-label="Pagination"
    >
      <Button
        variant="secondary"
        size="sm"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </Button>
      <div className="flex items-center gap-ds-1">
        {compact.map((p, i) =>
          p === -1 ? (
            <span key={`e-${i}`} className="px-ds-1 text-ink-tertiary">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={cn(
                "min-w-9 rounded-ds-sm px-ds-2 py-ds-1 text-sm font-medium",
                p === page
                  ? "bg-brand text-ink-inverse"
                  : "text-ink-secondary hover:bg-ds-subtle hover:text-ink",
              )}
            >
              {p}
            </button>
          ),
        )}
      </div>
      <Button
        variant="secondary"
        size="sm"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
