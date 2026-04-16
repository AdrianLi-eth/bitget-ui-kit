import Link from "next/link";
import { cn } from "@/lib/cn";

export function Sidebar({
  items,
  className,
}: {
  items: { href: string; label: string; active?: boolean }[];
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "flex w-56 shrink-0 flex-col gap-ds-1 border-r border-line bg-ds-subtle/60 py-ds-4",
        className,
      )}
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "mx-ds-2 rounded-ds-md px-ds-3 py-ds-2 text-sm font-medium transition-colors",
            item.active
              ? "bg-ds-page text-ink shadow-ds"
              : "text-ink-secondary hover:bg-ds-page hover:text-ink",
          )}
        >
          {item.label}
        </Link>
      ))}
    </aside>
  );
}
