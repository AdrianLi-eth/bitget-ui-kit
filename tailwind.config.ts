import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        always: {
          white: "var(--ds-color-always-white)",
          black: "var(--ds-color-always-black)",
        },
        ds: {
          page: "var(--ds-color-background-primary)",
          subtle: "var(--ds-color-background-secondary)",
          muted: "var(--ds-color-background-tertiary)",
          inverse: "var(--ds-color-background-inverse-primary)",
          input: "var(--ds-color-background-input)",
          popover: "var(--ds-color-background-popover)",
        },
        ink: {
          DEFAULT: "var(--ds-color-text-primary)",
          secondary: "var(--ds-color-text-secondary)",
          tertiary: "var(--ds-color-text-tertiary)",
          disabled: "var(--ds-color-text-disabled)",
          inverse: "var(--ds-color-text-inverse-primary)",
        },
        line: {
          DEFAULT: "var(--ds-color-borders-strong)",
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
      },
      borderRadius: {
        "ds-sm": "var(--ds-layout-radius-2x)",
        "ds-md": "var(--ds-layout-radius-4x-40)",
        "ds-lg": "var(--ds-layout-radius-6x)",
        "ds-xl": "var(--ds-layout-radius-8x)",
        "ds-full": "var(--ds-layout-radius-16x)",
      },
      spacing: {
        "ds-0": "var(--ds-layout-spacing-0x)",
        "ds-1": "var(--ds-layout-spacing-1x)",
        "ds-2": "var(--ds-layout-spacing-2x)",
        "ds-3": "var(--ds-layout-spacing-3x)",
        "ds-4": "var(--ds-layout-spacing-4x)",
        "ds-5": "var(--ds-layout-spacing-5x)",
        "ds-6": "var(--ds-layout-spacing-6x)",
        "ds-7": "var(--ds-layout-spacing-7x)",
        "ds-8": "var(--ds-layout-spacing-8x)",
        "ds-16": "var(--ds-layout-spacing-16x)",
      },
      boxShadow: {
        ds: "0 1px 2px color-mix(in srgb, var(--ds-color-always-black) 6%, transparent), 0 1px 3px color-mix(in srgb, var(--ds-color-always-black) 10%, transparent)",
      },
    },
  },
  plugins: [],
} satisfies Config;
