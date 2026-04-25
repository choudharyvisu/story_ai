import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import "@/app/globals.css";
import { StudioProvider } from "@/lib/studio-context";

export const metadata: Metadata = {
  title: "Text-to-Video Studio",
  description:
    "Premium SaaS for creators, marketers, educators, and faceless channels to turn text into polished videos in minutes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <StudioProvider>{children}</StudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
