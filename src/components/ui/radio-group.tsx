"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const Ctx = createContext<{ name: string; value: string; onChange: (v: string) => void } | null>(
  null,
);

export function RadioGroup({
  value,
  onValueChange,
  children,
  className,
  label,
}: {
  value: string;
  onValueChange: (v: string) => void;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const name = useId();
  return (
    <Ctx.Provider value={{ name, value, onChange: onValueChange }}>
      <fieldset className={cn("space-y-ds-2", className)}>
        {label ? (
          <legend className="mb-ds-2 text-sm font-medium text-ink">{label}</legend>
        ) : null}
        {children}
      </fieldset>
    </Ctx.Provider>
  );
}

export function RadioItem({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("RadioItem must be inside RadioGroup");
  const selected = ctx.value === value;
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-ds-2 rounded-ds-md border px-ds-3 py-ds-2 text-sm transition-colors",
        selected ? "border-brand bg-brand-soft" : "border-line bg-ds-page hover:bg-ds-subtle",
        className,
      )}
    >
      <input
        type="radio"
        name={ctx.name}
        value={value}
        checked={selected}
        onChange={() => ctx.onChange(value)}
        className="h-4 w-4 border-line text-brand focus:ring-brand/30"
      />
      <span className="text-ink">{children}</span>
    </label>
  );
}
