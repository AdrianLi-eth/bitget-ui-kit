import rawTokens from "@/design-system/bitget-design-system.tokens.json";

export type DesignTokens = typeof rawTokens;
export const designTokens = rawTokens;

function slugPart(s: string): string {
  return s
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");
}

function isColorValue(v: unknown): v is { hex: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "hex" in v &&
    typeof (v as { hex: unknown }).hex === "string"
  );
}

function walkColors(
  obj: Record<string, unknown>,
  path: string[],
  out: Record<string, string>
): void {
  for (const [k, val] of Object.entries(obj)) {
    if (k.startsWith("$")) continue;
    if (!val || typeof val !== "object" || Array.isArray(val)) continue;
    const node = val as Record<string, unknown>;
    if ("$value" in node && node.$type === "color") {
      const cv = node.$value;
      if (isColorValue(cv)) {
        const key = [...path, k].map(slugPart).filter(Boolean).join("-");
        out[`--ds-${key}`] = cv.hex;
      }
    } else {
      walkColors(node as Record<string, unknown>, [...path, k], out);
    }
  }
}

function walkNumbers(
  obj: Record<string, unknown>,
  path: string[],
  out: Record<string, string>
): void {
  for (const [k, val] of Object.entries(obj)) {
    if (k.startsWith("$")) continue;
    if (!val || typeof val !== "object" || Array.isArray(val)) continue;
    const node = val as Record<string, unknown>;
    if (
      "$value" in node &&
      node.$type === "number" &&
      typeof node.$value === "number"
    ) {
      const key = [...path, k].map(slugPart).filter(Boolean).join("-");
      out[`--ds-${key}`] = `${node.$value}px`;
    } else {
      walkNumbers(node as Record<string, unknown>, [...path, k], out);
    }
  }
}

export function buildCssVariableBlocks(tokens: DesignTokens): {
  root: string;
  dark: string;
} {
  const mode = tokens["Mode 1"] as Record<string, unknown>;
  const layout: Record<string, string> = {};
  walkNumbers(mode, ["layout"], layout);

  const aliasLight = tokens.Alias.Light as Record<string, unknown>;
  const aliasDark = tokens.Alias.Dark as Record<string, unknown>;
  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};
  walkColors(aliasLight, ["color"], light);
  walkColors(aliasDark, ["color"], dark);

  const toDecl = (rec: Record<string, string>) =>
    Object.entries(rec)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n");

  const root = `${toDecl(layout)}\n${toDecl(light)}`;
  const darkBlock = `${toDecl(layout)}\n${toDecl(dark)}`;

  return { root, dark: darkBlock };
}

/** Semantic shortcuts used by UI primitives (all map to --ds-* from tokens). */
export const ui = {
  bg: {
    page: "var(--ds-color-background-primary)",
    subtle: "var(--ds-color-background-secondary)",
    muted: "var(--ds-color-background-tertiary)",
    inverse: "var(--ds-color-background-inverse-primary)",
    input: "var(--ds-color-background-input)",
    popover: "var(--ds-color-background-popover)",
  },
  text: {
    primary: "var(--ds-color-text-primary)",
    secondary: "var(--ds-color-text-secondary)",
    tertiary: "var(--ds-color-text-tertiary)",
    disabled: "var(--ds-color-text-disabled)",
    inverse: "var(--ds-color-text-inverse-primary)",
  },
  border: {
    default: "var(--ds-color-borders-strong)",
    subtle: "var(--ds-color-borders-subtle)",
  },
  brand: {
    DEFAULT: "var(--ds-color-function-trade-buy-brand)",
    hover: "var(--ds-color-function-trade-buy-brand-active)",
    soft: "var(--ds-color-function-trade-buy-brand-soft)",
    disabled: "var(--ds-color-function-trade-buy-brand-disabled)",
  },
  danger: {
    DEFAULT: "var(--ds-color-function-trade-sell-brand)",
    hover: "var(--ds-color-function-trade-sell-brand-active)",
    soft: "var(--ds-color-function-trade-sell-brand-soft)",
  },
  success: "var(--ds-color-function-success)",
  warning: "var(--ds-color-function-warning)",
  error: "var(--ds-color-text-error)",
  radius: {
    sm: "var(--ds-layout-radius-2x)",
    md: "var(--ds-layout-radius-4x-40)",
    lg: "var(--ds-layout-radius-6x)",
    xl: "var(--ds-layout-radius-8x)",
  },
  space: {
    1: "var(--ds-layout-spacing-1x)",
    2: "var(--ds-layout-spacing-2x)",
    3: "var(--ds-layout-spacing-3x)",
    4: "var(--ds-layout-spacing-4x)",
    6: "var(--ds-layout-spacing-6x)",
    8: "var(--ds-layout-spacing-8x)",
  },
} as const;
