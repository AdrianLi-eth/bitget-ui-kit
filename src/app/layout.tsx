import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { buildCssVariableBlocks, designTokens } from "@/lib/tokens";
import { ThemeInit } from "@/components/theme/ThemeInit";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { root, dark } = buildCssVariableBlocks(designTokens);

export const metadata: Metadata = {
  title: "Bitget UI Kit",
  description:
    "SaaS UI components powered by the Bitget design token file (bitget-design-system.tokens.json).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <style
          dangerouslySetInnerHTML={{
            __html: `:root {\n${root}\n}\n[data-theme="dark"] {\n${dark}\n}`,
          }}
        />
        <ThemeInit />
        {children}
      </body>
    </html>
  );
}
