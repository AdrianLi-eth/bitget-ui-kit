import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Navbar({
  logo,
  links,
  trailing,
  className,
}: {
  logo: ReactNode;
  links: { href: string; label: string }[];
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-14 items-center justify-between gap-ds-4 border-b border-line bg-ds-page/90 px-ds-6 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center gap-ds-8">
        <div className="font-semibold text-ink">{logo}</div>
        <nav className="hidden items-center gap-ds-6 text-sm font-medium text-ink-secondary md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-ds-3">{trailing}</div>
    </header>
  );
}
