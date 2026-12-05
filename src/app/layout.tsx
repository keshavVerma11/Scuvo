import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scuvo demo",
  description: "Every scoop, measured.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
