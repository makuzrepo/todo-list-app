import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task List",
  description: "A clean, production-ready to-do list app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
