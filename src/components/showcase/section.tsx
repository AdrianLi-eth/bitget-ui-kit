import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ShowcaseSection({
  id,
  title,
  description,
  children,
  className,
}: {
  id?: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-24 border-b border-line py-ds-16 last:border-0", className)}
    >
      <div className="mx-auto max-w-5xl px-ds-6">
        <header className="mb-ds-8 max-w-2xl">
          <h2 className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
          <p className="mt-ds-2 text-sm leading-relaxed text-ink-secondary">
            {description}
          </p>
        </header>
        <div className="space-y-ds-6">{children}</div>
      </div>
    </section>
  );
}

export function DemoBox({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-ds-lg border border-line bg-ds-subtle/40 p-ds-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
